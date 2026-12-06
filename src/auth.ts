import NextAuth, { CredentialsSignin } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { checkRateLimit, resetRateLimit } from "@/lib/rate-limit";
import { authConfig } from "@/auth.config";

class RateLimitedError extends CredentialsSignin {
  code = "rate_limited";
}

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,
  secret: process.env.AUTH_SECRET || "fallback-dev-secret-do-not-use-in-prod",
  providers: [
    Credentials({
      name: "Admin Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials, request) {
        const parsed = loginSchema.safeParse(credentials);
        if (!parsed.success) {
          return null;
        }

        const email = parsed.data.email.toLowerCase().trim();
        const forwardedFor = request.headers.get("x-forwarded-for") || "local";
        const rateLimitKey = `${forwardedFor.split(",")[0].trim()}:${email}`;

        const limit = checkRateLimit(rateLimitKey);
        if (!limit.allowed) {
          throw new RateLimitedError();
        }

        try {
          const user = await prisma.user.findUnique({
            where: { email },
          });

          if (!user || user.role !== "ADMIN") {
            return null;
          }

          const isValid = await bcrypt.compare(
            parsed.data.password,
            user.password
          );
          if (!isValid) {
            return null;
          }

          resetRateLimit(rateLimitKey);
          return {
            id: user.id,
            email: user.email,
            role: user.role,
          };
        } catch (error) {
          console.error("Auth database error:", error);
          return null;
        }
      },
    }),
  ],
});
