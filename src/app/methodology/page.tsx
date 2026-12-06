import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, BookOpen, Columns2, Scale } from "lucide-react";
import { getServerLocale } from "@/lib/locale-server";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getServerLocale();
  return {
    title: locale === "uz" ? "Metodologiya" : "Methodology",
  };
}

export default async function MethodologyPage() {
  const locale = await getServerLocale();
  const isUz = locale === "uz";

  return (
    <div className="min-h-screen bg-white py-12">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold text-[#1E3A8A]">
          <Scale className="h-3.5 w-3.5" />
          {isUz ? "Ilmiy-Qiyosiy Yondashuv" : "Comparative Research Framework"}
        </span>

        <h1 className="mt-4 font-serif text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
          {isUz
            ? "IRAC va Qiyosiy Huquqiy Tahlil Metodologiyasi"
            : "IRAC & Comparative Legal Analysis Methodology"}
        </h1>

        <p className="mt-4 text-base leading-relaxed text-slate-600">
          {isUz
            ? "Platformadagi har bir keys umumiy huquq (Common Law — AQSH) va kontinentallashgan kodifikatsiya huquqi (Civil Law — O'zbekiston) tizimlarini tizimli taqqoslash uchun yagona akademik standart asosida yoziladi."
            : "Every case entry on this platform follows a unified scholarly methodology designed to bridge US Common Law precedents and Uzbekistan's codified Civil Law system."}
        </p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-6">
            <BookOpen className="h-6 w-6 text-[#1E3A8A]" />
            <h2 className="mt-3 text-lg font-bold text-[#0F172A]">
              {isUz ? "1. IRAC Tuzilmasi (AQSH qismi)" : "1. IRAC Framework (US Analysis)"}
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li>
                <strong>Issue:</strong>{" "}
                {isUz
                  ? "Sud oldida turgan asosiy huquqiy savol."
                  : "Core legal question presented before the court."}
              </li>
              <li>
                <strong>Rule:</strong>{" "}
                {isUz
                  ? "Pretsedent, statut yoki Konstitutsiya normasi."
                  : "Governing precedent, statute, or constitutional provision."}
              </li>
              <li>
                <strong>Application:</strong>{" "}
                {isUz
                  ? "Qoidaning aniq faktlarga tatbiq etilishi va sud argumentatsiyasi."
                  : "Judicial reasoning applying the rule to material facts."}
              </li>
              <li>
                <strong>Conclusion:</strong>{" "}
                {isUz
                  ? "Sudning yakuniy qarori (Holding) va uning ahamiyati."
                  : "Final holding and doctrinal impact."}
              </li>
            </ul>
          </div>

          <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-6">
            <Columns2 className="h-6 w-6 text-[#10B981]" />
            <h2 className="mt-3 text-lg font-bold text-[#0F172A]">
              {isUz
                ? "2. Funksional Qiyoslash (O'zR qismi)"
                : "2. Functional Comparison (Uzbekistan Law)"}
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li>
                {isUz
                  ? "O'zbekiston Konstitutsiyasi, kodekslari va Oliy sud Plenum qarorlari bilan bevosita bog'lash."
                  : "Direct mapping to Uzbekistan Constitution, codes, and Supreme Court Plenum resolutions."}
              </li>
              <li>
                {isUz
                  ? "O'xshashliklar (zumrad yashil) va tizimli farqlar (to'q sariq) matritsasi."
                  : "Side-by-side matrix highlighting doctrinal similarities and procedural divergences."}
              </li>
              <li>
                {isUz
                  ? "Isbotlash yuki, sud nazorati va huquqiy oqibatlardagi tafovutlarni ajratish."
                  : "Isolating burden of proof, judicial review, and remedial distinctions."}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10">
          <Link
            href="/cases"
            className="inline-flex items-center gap-2 rounded-lg bg-[#0F172A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1E3A8A]"
          >
            {isUz ? "Keyslar katalogiga o'tish" : "Explore Case Catalog"}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
