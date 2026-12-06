import type { CaseCategory, CaseStatus } from "@prisma/client";

export type Locale = "uz" | "en";

export const DEFAULT_LOCALE: Locale = "uz";
export const LOCALE_COOKIE_NAME = "sayt_locale";

export function normalizeLocale(value?: string | null): Locale {
  return value === "en" ? "en" : "uz";
}

export const CATEGORY_ORDER: CaseCategory[] = [
  "ECONOMIC",
  "CIVIL",
  "CRIMINAL",
  "ADMINISTRATIVE",
];

export const messages = {
  uz: {
    siteName: "US-UZ Qiyosiy Huquq",
    siteTagline: "AQSH va O'zbekiston Sud Amaliyoti Tahlili",
    nav: {
      home: "Bosh sahifa",
      catalog: "Keyslar katalogi",
      methodology: "Metodologiya",
      admin: "Admin panel",
    },
    home: {
      badge: "Akademik Qiyosiy Huquqiy Platforma",
      heroTitle: "AQSH sud pretsedentlari va O'zbekiston qonunchiligi qiyosiy tahlili",
      heroSubtitle:
        "Amerika Qo'shma Shtatlarining iqtisodiy, fuqarolik, jinoiy va ma'muriy sud keyslarini IRAC metodologiyasi asosida o'rganing hamda O'zbekiston Respublikasi kodekslari bilan solishtiring.",
      searchPlaceholder:
        "Keys nomi, sud iqtibosi, O'zR kodeks moddasi yoki kalit so'z bo'yicha qidiring...",
      searchButton: "Qidirish",
      categoriesTitle: "Huquq sohalari bo'yicha keyslar",
      categoriesSubtitle:
        "4 ta asosiy yurisdiksiya yo'nalishi bo'yicha tizimlashtirilgan qiyosiy tahlillar",
      latestTitle: "So'nggi qo'shilgan keyslar",
      latestSubtitle: "Eng yangi tahlillar va normativ solishtirmalar",
      viewAll: "Barchasini ko'rish",
      casesCount: "ta keys",
      readCase: "Tahlilni o'qish",
      demoBanner:
        "Namoyish rejimi: Ma'lumotlar bazasi (DATABASE_URL) ulanmaguncha namunaviy keyslar ko'rsatilmoqda.",
    },
    categories: {
      ECONOMIC: {
        label: "Iqtisodiy ishlar",
        short: "Iqtisodiy",
        description:
          "Korporativ boshqaruv, shartnoma nizolari, intellektual mulk va raqobat huquqi.",
      },
      CIVIL: {
        label: "Fuqarolik ishlari",
        short: "Fuqarolik",
        description:
          "Delikt javobgarlik, mulkiy huquqlar, majburiyatlar va zarar yetkazish nizolari.",
      },
      CRIMINAL: {
        label: "Jinoiy ishlar",
        short: "Jinoiy",
        description:
          "Konstitutsiyaviy kafolatlar, dalillar maqbulligi, protsessual huquqlar va jazo.",
      },
      ADMINISTRATIVE: {
        label: "Ma'muriy ishlar",
        short: "Ma'muriy",
        description:
          "Davlat organlari ustidan sud nazorati, diskretsion vakolat va konstitutsiyaviy huquq.",
      },
    },
    catalog: {
      title: "Keyslar Katalogi",
      subtitle:
        "Kategoriya, qaror yili, sud instansiyasi va kalit so'zlar bo'yicha qiyosiy keyslarni saralang.",
      searchLabel: "Qidiruv",
      searchPlaceholder: "Nom, iqtibos, modda yoki teg...",
      categoryLabel: "Kategoriya",
      allCategories: "Barcha kategoriyalar",
      yearLabel: "Qaror yili",
      allYears: "Barcha yillar",
      courtLabel: "Sud instansiyasi",
      allCourts: "Barcha sudlar",
      tagLabel: "Kalit so'z (Teg)",
      allTags: "Barcha teglar",
      applyFilters: "Filtrlash",
      resetFilters: "Tozalash",
      resultsFound: "ta natija topildi",
      noResultsTitle: "Mos keyslar topilmadi",
      noResultsDesc:
        "Qidiruv so'rovini o'zgartirib ko'ring yoki barcha filtrlarni tozalang.",
      previous: "Oldingi",
      next: "Keyingi",
      pageOf: "sahifa",
    },
    casePage: {
      backToCatalog: "Katalogga qaytish",
      readingTime: "daq. o'qish",
      views: "ko'rish",
      court: "Sud",
      year: "Yil",
      citation: "Sud iqtibosi",
      factsTitle: "Ishning qisqacha mazmuni (Faktlar)",
      usAnalysisTitle: "AQSH huquqi bo'yicha tahlil (IRAC metodologiyasi)",
      comparativeTitle: "Qiyosiy tahlil: O'xshashlik va Farqlar",
      splitView: "Yonma-yon ko'rinish",
      tabView: "Vkladka ko'rinishi",
      similaritiesTitle: "O'xshashliklar",
      similaritiesSubtitle: "Umumiy huquqiy tamoyillar va yondashuvlar",
      differencesTitle: "Farqlar",
      differencesSubtitle: "Protsessual va moddiy-huquqiy tafovutlar",
      uzComparisonTitle: "O'zbekiston qonunchiligi bilan qiyosiy tahlil",
      uzReferencesTitle: "O'zbekiston Respublikasi normativ-huquqiy havolalari",
      tagsTitle: "Kalit so'zlar",
      attachmentsTitle: "Ilova hujjatlar va sxemalar",
    },
    admin: {
      panelTitle: "Admin Boshqaruv Paneli",
      loginTitle: "Admin tizimiga kirish",
      loginSubtitle:
        "Qiyosiy huquqiy keyslarni yaratish va boshqarish uchun hisobingizga kiring.",
      emailLabel: "Elektron pochta",
      passwordLabel: "Parol",
      loginButton: "Kirish",
      loggingIn: "Tekshirilmoqda...",
      logout: "Chiqish",
      viewSite: "Saytga o'tish",
      dashboard: "Boshqaruv paneli",
      newCase: "Yangi keys qo'shish",
      editCase: "Keysni tahrirlash",
      statsTotal: "Jami keyslar",
      statsPublished: "Nashr etilgan",
      statsDrafts: "Qoralamalar",
      statsViews: "Jami o'qishlar",
      topViewedTitle: "Eng ko'p o'qilgan keyslar",
      tableTitle: "Barcha keyslar",
      searchTablePlaceholder: "Sarlavha, slug yoki sud bo'yicha qidirish...",
      allStatuses: "Barcha holatlar",
      statusPublished: "Nashr etilgan",
      statusDraft: "Qoralama",
      colTitle: "Keys",
      colCategory: "Kategoriya",
      colYear: "Yil",
      colStatus: "Holati",
      colViews: "Ko'rishlar",
      colActions: "Amallar",
      publish: "Nashr etish",
      unpublish: "Qoralamaga olish",
      edit: "Tahrirlash",
      delete: "O'chirish",
      confirmDelete: "Haqiqatan ham ushbu keysni o'chirmoqchimisiz?",
      saveDraft: "Qoralama sifatida saqlash",
      publishNow: "Nashr etish",
      livePreview: "Jonli ko'rish (Live Preview)",
      editorMode: "Tahrirlash rejimi",
      addPoint: "+ Punkt qo'shish",
      dbNotConnectedTitle: "PostgreSQL bazasi ulanmagan",
      dbNotConnectedDesc:
        ".env faylida haqiqiy DATABASE_URL ko'rsating va `npm run db:push && npm run db:seed` buyruqlarini bajaring.",
      rateLimited:
        "Juda ko'p urinish. Iltimos, birozdan so'ng qayta urinib ko'ring.",
      invalidCredentials: "Email yoki parol noto'g'ri.",
    },
    footer: {
      description:
        "AQSH sud amaliyoti va O'zbekiston Respublikasi qonunchiligini qiyosiy o'rganishga bag'ishlangan akademik huquqiy resurs.",
      disclaimer:
        "Platformadagi materiallar ilmiy-akademik va ta'lim maqsadlarida taqdim etilgan bo'lib, rasmiy yuridik maslahat hisoblanmaydi.",
      rights: "US-UZ Comparative Legal Case Platform",
    },
  },
  en: {
    siteName: "US-UZ Comparative Law",
    siteTagline: "US & Uzbekistan Judicial Case Analysis",
    nav: {
      home: "Home",
      catalog: "Case Catalog",
      methodology: "Methodology",
      admin: "Admin Panel",
    },
    home: {
      badge: "Academic Comparative Legal Platform",
      heroTitle:
        "Comparative Analysis of US Judicial Precedents and Uzbekistan Legislation",
      heroSubtitle:
        "Explore landmark United States economic, civil, criminal, and administrative cases structured with the IRAC method and benchmarked against the codes of the Republic of Uzbekistan.",
      searchPlaceholder:
        "Search by case name, US citation, Uzbekistan code article, or keyword...",
      searchButton: "Search",
      categoriesTitle: "Browse by Legal Domain",
      categoriesSubtitle:
        "Structured comparative analyses across four core practice areas",
      latestTitle: "Recently Published Cases",
      latestSubtitle: "Latest judicial analyses and statutory benchmarks",
      viewAll: "View all cases",
      casesCount: "cases",
      readCase: "Read analysis",
      demoBanner:
        "Preview mode: Displaying built-in sample cases until PostgreSQL (DATABASE_URL) is connected.",
    },
    categories: {
      ECONOMIC: {
        label: "Economic Cases",
        short: "Economic",
        description:
          "Corporate governance, commercial contracts, intellectual property, and antitrust law.",
      },
      CIVIL: {
        label: "Civil Cases",
        short: "Civil",
        description:
          "Tort liability, property rights, obligations, and damages jurisprudence.",
      },
      CRIMINAL: {
        label: "Criminal Cases",
        short: "Criminal",
        description:
          "Constitutional safeguards, admissibility of evidence, criminal procedure, and sentencing.",
      },
      ADMINISTRATIVE: {
        label: "Administrative Cases",
        short: "Administrative",
        description:
          "Judicial review of agencies, administrative discretion, and constitutional review.",
      },
    },
    catalog: {
      title: "Case Catalog",
      subtitle:
        "Filter comparative cases by legal category, decision year, court, and topic tags.",
      searchLabel: "Search",
      searchPlaceholder: "Title, citation, code article, or tag...",
      categoryLabel: "Category",
      allCategories: "All categories",
      yearLabel: "Decision Year",
      allYears: "All years",
      courtLabel: "Court",
      allCourts: "All courts",
      tagLabel: "Tag",
      allTags: "All tags",
      applyFilters: "Apply filters",
      resetFilters: "Reset",
      resultsFound: "results found",
      noResultsTitle: "No matching cases found",
      noResultsDesc: "Try adjusting your search query or clearing active filters.",
      previous: "Previous",
      next: "Next",
      pageOf: "Page",
    },
    casePage: {
      backToCatalog: "Back to catalog",
      readingTime: "min read",
      views: "views",
      court: "Court",
      year: "Year",
      citation: "Citation",
      factsTitle: "Case Summary (Facts)",
      usAnalysisTitle: "US Legal Analysis (IRAC Framework)",
      comparativeTitle: "Comparative Matrix: Similarities & Differences",
      splitView: "Split View",
      tabView: "Tabbed View",
      similaritiesTitle: "Similarities",
      similaritiesSubtitle: "Shared legal doctrines and principles",
      differencesTitle: "Differences",
      differencesSubtitle: "Substantive and procedural divergences",
      uzComparisonTitle: "Comparative Analysis with Uzbekistan Law",
      uzReferencesTitle: "Uzbekistan Statutory & Plenum References",
      tagsTitle: "Keywords",
      attachmentsTitle: "Supporting Documents & Diagrams",
    },
    admin: {
      panelTitle: "Admin Management Console",
      loginTitle: "Admin Sign In",
      loginSubtitle:
        "Sign in to author, edit, and publish comparative legal case analyses.",
      emailLabel: "Email address",
      passwordLabel: "Password",
      loginButton: "Sign In",
      loggingIn: "Signing in...",
      logout: "Sign Out",
      viewSite: "View Public Site",
      dashboard: "Dashboard",
      newCase: "New Case",
      editCase: "Edit Case",
      statsTotal: "Total Cases",
      statsPublished: "Published",
      statsDrafts: "Drafts",
      statsViews: "Total Views",
      topViewedTitle: "Most Read Cases",
      tableTitle: "All Cases",
      searchTablePlaceholder: "Search by title, slug, or court...",
      allStatuses: "All statuses",
      statusPublished: "Published",
      statusDraft: "Draft",
      colTitle: "Case",
      colCategory: "Category",
      colYear: "Year",
      colStatus: "Status",
      colViews: "Views",
      colActions: "Actions",
      publish: "Publish",
      unpublish: "Move to Draft",
      edit: "Edit",
      delete: "Delete",
      confirmDelete: "Are you sure you want to delete this case?",
      saveDraft: "Save as Draft",
      publishNow: "Publish Case",
      livePreview: "Live Preview",
      editorMode: "Editor Mode",
      addPoint: "+ Add item",
      dbNotConnectedTitle: "PostgreSQL Database Not Connected",
      dbNotConnectedDesc:
        "Configure a valid DATABASE_URL in .env and run `npm run db:push && npm run db:seed`.",
      rateLimited: "Too many login attempts. Please wait before trying again.",
      invalidCredentials: "Invalid email or password.",
    },
    footer: {
      description:
        "An academic comparative legal research platform bridging United States judicial precedents and Republic of Uzbekistan legislation.",
      disclaimer:
        "Materials published on this platform are for academic and educational purposes only and do not constitute formal legal advice.",
      rights: "US-UZ Comparative Legal Case Platform",
    },
  },
} as const;

export function getStatusLabel(status: CaseStatus, locale: Locale): string {
  return status === "PUBLISHED"
    ? messages[locale].admin.statusPublished
    : messages[locale].admin.statusDraft;
}
