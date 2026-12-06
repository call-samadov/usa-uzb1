import type { CaseCategory, CaseStatus } from "@prisma/client";

export interface SampleCaseInput {
  id: string;
  slug: string;
  title: string;
  citation: string | null;
  courtName: string;
  decisionYear: number;
  category: CaseCategory;
  summary: string;
  usAnalysis: string;
  uzComparison: string;
  similarities: string[];
  differences: string[];
  uzLegalReferences: string[];
  tags: string[];
  attachments: string[];
  status: CaseStatus;
  views: number;
  createdAt: Date;
  updatedAt: Date;
}

export const SAMPLE_CASES: SampleCaseInput[] = [
  {
    id: "sample-palsgraf-1928",
    slug: "palsgraf-v-long-island-railroad-co-1928",
    title: "Palsgraf v. Long Island Railroad Co.",
    citation: "248 N.Y. 339, 162 N.E. 99 (1928)",
    courtName: "New York Court of Appeals",
    decisionYear: 1928,
    category: "CIVIL",
    summary:
      "Temir yo'l xodimlari harakatlanayotgan poyezdga sakrab chiqayotgan yo'lovchiga yordam berish chog'ida uning qo'lidagi paket tushib ketadi. Paket ichidagi pirotexnika portlashi natijasida platformaning narigi uchida turgan Helen Palsgrafning ustiga og'ir tarozi qulab tushadi va u jarohatlanadi.",
    usAnalysis: `<h3>Issue (Huquqiy masala)</h3>
<p>Javobgar (temir yo'l kompaniyasi) o'z xodimining ehtiyotsizligi oqibatida kutilmagan va oldindan ko'rib bo'lmaydigan (unforeseeable) masofadagi uchinchi shaxsga yetkazilgan zarar uchun delikt javobgarlikka tortiladimi?</p>
<h3>Rule (Huquqiy norma)</h3>
<p>Sudya Benjamin Cardozo boshchiligidagi ko'pchilik fikriga ko'ra, ehtiyotsizlik (negligence) faqat jabrlanuvchiga nisbatan "oldindan ko'rish mumkin bo'lgan xavf doirasida" (zone of foreseeable danger) bo'lgandagina javobgarlik keltirib chiqaradi. Sudya Andrews esa "proximate cause" (bevosita sababiy bog'lanish) nazariyasini ilgari surgan.</p>
<h3>Application &amp; Conclusion (Qo'llash va Xulosa)</h3>
<p>Xodimlar paketda portlovchi modda borligini bilmagan va Palsgraf xonimga nisbatan bevosita burch (duty of care) buzilmagan. Shu sababli sud da'voni rad etdi va zararni oldindan ko'rish (foreseeability) delikt huquqining asosiy chegarasi sifatida mustahkamlandi.</p>`,
    uzComparison: `<p>O'zbekiston Respublikasi Fuqarolik kodeksining 57-bobi (Zarar yetkazishdan kelib chiqadigan majburiyatlar) umumiy delikt tamoyiliga asoslanadi. O'zR FK <strong>985-moddasiga</strong> binoan, g'ayriqonuniy harakat (harakatsizlik) tufayli shaxsga yetkazilgan zarar to'liq hajmda qo'planishi lozim.</p>
<blockquote>O'zbekiston huquqida zarar yetkazuvchining aybi prezumpsiyasi (FK 985-modda 2-qismi) amal qiladi, AQSH umumiy huquqida esa da'vogar javobgarning burchini (duty) va sababiy bog'lanishni isbotlashi talab etiladi.</blockquote>
<p>Bundan tashqari, temir yo'l transporti <strong>O'zR FK 999-moddasi</strong> bo'yicha "tevarak-atrofdagilar uchun oshiqcha xavf manbai" (source of increased danger) hisoblanib, bunday faoliyatdan yetkazilgan zarar aybdan qat'i nazar (strict liability tamoyiliga yaqin) qoplanishi mumkin.</p>`,
    similarities: [
      "Har ikki huquqiy tizimda ham zarar, g'ayriqonuniy xatti-harakat va sababiy bog'lanish delikt javobgarligining zaruriy sharti sifatida baholanadi.",
      "Tasodifiy va mutlaqo oldindan ko'rib bo'lmaydigan holatlar (force majeure / unforeseeable events) javobgarlikni istisno qiluvchi omil bo'lib xizmat qilishi mumkin.",
      "Ommaviy transport korxonalarining yo'lovchilar xavfsizligini ta'minlash majburiyati alohida himoyalanadi.",
    ],
    differences: [
      "AQSHda (Cardozo doktrinasi) 'Duty of Care' faqat oldindan ko'rish mumkin bo'lgan jabrlanuvchiga nisbatan mavjud bo'lsa, O'zR FKda umumiy zarar yetkazmaslik majburiyati (general duty) amal qiladi.",
      "O'zR FK 999-moddasiga ko'ra temir yo'l oshiqcha xavf manbai sifatida aybsiz javobgarlikka tortilishi mumkin; AQSHda esa Palsgraf ishi oddiy negligence standarti bilan ko'rilgan.",
      "Isbotlash yuki: O'zR FK 985-moddasida zarar yetkazuvchining aybi prezumpsiyasi mavjud, AQSHda esa da'vogar barcha 4 elementni (Duty, Breach, Causation, Damages) isbotlaydi.",
    ],
    uzLegalReferences: [
      "O'zR FK 985-modda (Zarar yetkazganlik uchun javobgarlikning umumiy asoslari)",
      "O'zR FK 999-modda (Oshiqcha xavf manbai tomonidan yetkazilgan zarar)",
      "O'zR Oliy sudi Plenumining 2000-yil 28-apreldagi qarori (Ma'naviy va moddiy zarar)",
    ],
    tags: ["Delikt", "Negligence", "Sababiy bog'lanish", "Foreseeability"],
    attachments: [],
    status: "PUBLISHED",
    views: 342,
    createdAt: new Date("2026-11-12T10:00:00Z"),
    updatedAt: new Date("2026-11-15T12:00:00Z"),
  },
  {
    id: "sample-dodge-v-ford-1919",
    slug: "dodge-v-ford-motor-co-1919",
    title: "Dodge v. Ford Motor Co.",
    citation: "204 Mich. 459, 170 N.W. 668 (1919)",
    courtName: "Michigan Supreme Court",
    decisionYear: 1919,
    category: "ECONOMIC",
    summary:
      "Ford Motor Co. katta foyda ko'rayotganiga qaramay, Henry Ford maxsus dividendlarni to'lashni to'xtatib, mablag'larni avtomobil narxini pasaytirish va ishchilar maoshini oshirishga yo'naltirishga qaror qiladi. Minoritar aksiyadorlar (aka-uka Dodge) sudga murojaat qiladi.",
    usAnalysis: `<h3>Issue (Huquqiy masala)</h3>
<p>Korporatsiya direktorlar kengashi aksiyadorlar foydasini maksimallashtirish o'rniga jamoatchilik va xodimlar manfaatini ustun qo'yib, dividendlarni cheklashi qonuniymi?</p>
<h3>Rule (Huquqiy norma)</h3>
<p>Tijorat korporatsiyasi birinchi navbatda aksiyadorlar foydasi (shareholder primacy) uchun tashkil etiladi va boshqariladi. Biroq sudlar Business Judgment Rule doirasida direktorlarning biznes qarorlariga faqat oshkora suiste'mollik bo'lgandagina aralashadi.</p>
<h3>Application &amp; Conclusion (Qo'llash va Xulosa)</h3>
<p>Michigan Oliy sudi zavodni kengaytirish qarorini Business Judgment Rule bilan himoyaladi, lekin dividendlarni ataylab bermaslikni aksiyadorlar huquqini buzish deb topib, maxsus dividend to'lashni majburladi.</p>`,
    uzComparison: `<p>O'zbekiston Respublikasining <strong>"Aksiyadorlik jamiyatlari va aksiyadorlarning huquqlarini himoya qilish to'g'risida"gi Qonuni</strong> hamda O'zR Fuqarolik kodeksi tijorat tashkilotlarining asosiy maqsadini foyda olish deb belgilaydi (O'zR FK 40-modda).</p>
<blockquote>O'zbekiston korporativ huquqida dividend to'lash to'g'risidagi qarorni direktorlar kengashi emas, balki kuzatuv kengashining tavsiyasiga binoan Aksiyadorlarning umumiy yig'ilishi qabul qiladi.</blockquote>
<p>Shuningdek, O'zR FK va AJ to'g'risidagi qonunning 81-moddasida jamiyat rahbarlarining halol va oqilona harakat qilish (fiduciary duty analogi) majburiyati mustahkamlangan.</p>`,
    similarities: [
      "Tijorat korporatsiyasi (AJ) ning asosiy maqsadi foyda olish va aksiyadorlar manfaatini ko'zlash ekanligi tan olinadi.",
      "Minoritar aksiyadorlarning mulkiy huquqlari boshqaruv organlari suiste'molidan sud orqali himoyalanadi.",
      "Boshqaruv organlarining oqilona tadbirkorlik tavakkalchiligi doirasidagi qarorlariga sud aralashuvi cheklangan.",
    ],
    differences: [
      "AQSHda dividend e'lon qilish vakolati Direktorlar kengashida (Board of Directors) bo'lsa, O'zbekistonda bu Aksiyadorlar umumiy yig'ilishining mutlaq vakolatiga kiradi.",
      "AQSH korporativ huquqida 'Shareholder Primacy' va 'Business Judgment Rule' sud pretsedentlari orqali shakllangan; O'zbekistonda esa vakolatlar qonun moddalarida qat'iy taqsimlangan.",
      "O'zR AJ Qonuni 51-moddasida dividend to'lash cheklovlari (masalan, ustav kapitali kamayishi xavfi) aniq normativ ro'yxat sifatida belgilangan.",
    ],
    uzLegalReferences: [
      "O'zR FK 40-modda (Tijorat va notijorat tashkilotlar)",
      "O'zR 'Aksiyadorlik jamiyatlari va aksiyadorlarning huquqlarini himoya qilish to'g'risida'gi Qonuni 48, 51, 81-moddalari",
      "O'zR Iqtisodiy protsessual kodeksi 30-modda (Korporativ nizolar)",
    ],
    tags: ["Korporativ huquq", "Dividend", "Business Judgment Rule", "Aksiyadorlar"],
    attachments: [],
    status: "PUBLISHED",
    views: 289,
    createdAt: new Date("2026-11-18T09:30:00Z"),
    updatedAt: new Date("2026-11-20T14:10:00Z"),
  },
  {
    id: "sample-miranda-v-arizona-1966",
    slug: "miranda-v-arizona-1966",
    title: "Miranda v. Arizona",
    citation: "384 U.S. 436 (1966)",
    courtName: "US Supreme Court",
    decisionYear: 1966,
    category: "CRIMINAL",
    summary:
      "Ernesto Miranda politsiya bo'limida ikki soatlik so'roq davomida o'zining sukut saqlash va advokat olish huquqi haqida ogohlantirilmasdan aybini tan olish bayonnomasini imzolaydi. Ushbu iqrorlik sudda asosiy dalil sifatida ishlatiladi.",
    usAnalysis: `<h3>Issue (Huquqiy masala)</h3>
<p>Gumonlanuvchi hibsga olingan holatda (custodial interrogation) o'z konstitutsiyaviy huquqlari haqida oldindan ogohlantirilmasdan olingan ko'rsatmalar AQSH Konstitutsiyasining 5-tuzatishiga zidmi?</p>
<h3>Rule (Huquqiy norma)</h3>
<p>AQSH Oliy sudi 5-tuzatish (o'ziga qarshi guvohlik bermaslik huquqi) politsiya hibsidagi so'roqlarga ham tatbiq etilishini belgiladi. Shaxsga sukut saqlash, aytilgan so'zlar sudda unga qarshi ishlatilishi mumkinligi va advokat huquqi ("Miranda Rights") aniq tushuntirilishi shart.</p>
<h3>Application &amp; Conclusion (Qo'llash va Xulosa)</h3>
<p>Miranda huquqlari tushuntirilmaganligi sababli olingan iqrorlik nomaqbul dalil (inadmissible evidence) deb topildi va hukm bekor qilindi.</p>`,
    uzComparison: `<p>O'zbekiston Respublikasi Konstitutsiyasining yangi tahrirdagi <strong>27 va 28-moddalari</strong> hamda JPKning 46, 48, 49 va 112-moddalarida "Miranda qoidasi"ning konstitutsiyaviy-huquqiy kafolatlari to'g'ridan-to'g'ri mustahkamlangan.</p>
<blockquote>O'zR Konstitutsiyasining 27-moddasiga ko'ra, shaxsni ushlash chog'ida unga tushunarli tilda uning huquqlari va ushlab turish asoslari tushuntirilishi shart; shaxs o'ziga va yaqin qarindoshlariga qarshi guvohlik berishga majbur emas.</blockquote>
<p>O'zR JPK 95<sup>1</sup>-moddasi (Dalillarning maqbul emasligi) huquqlar tushuntirilmasdan yoki himoyachisiz olingan ko'rsatmalarni yuridik kuchga ega emas deb hisoblaydi.</p>`,
    similarities: [
      "Har ikki davlatda ushlash va so'roq qilish paytida shaxsga sukut saqlash va himoyachi olish huquqi darhol tushuntirilishi majburiy.",
      "Protsessual kafolatlar buzilgan holda olingan aybga iqrorlik ko'rsatmalari sudda nomaqbul dalil deb topiladi (Exclusionary Rule / JPK 95¹-modda).",
      "Himoyachiga haq to'lashga qurbi yetmagan shaxslar davlat hisobidan advokat bilan ta'minlanadi.",
    ],
    differences: [
      "AQSHda Miranda ogohlantirishi asosan 'custodial interrogation' (hibsdagi so'roq) boshlanishidan oldin shart; O'zbekistonda esa shaxs amalda ushlangan paytdan boshlab (JPK 224-modda) va har bir protsessual harakat oldidan huquqlar tushuntiriladi.",
      "AQSHda ayblanuvchi o'z ixtiyori bilan huquqlaridan voz kechib (waiver) himoyachisiz ko'rsatma berishi keng qo'llaniladi; O'zbekistonda esa ayrim toifadagi ishlarda (JPK 51-modda) himoyachi ishtiroki majburiy bo'lib, undan voz kechishga yo'l qo'yilmaydi.",
      "AQSHda qoida pretsedent asosida ('Miranda v. Arizona') yaratilgan bo'lsa, O'zbekistonda to'g'ridan-to'g'ri Konstitutsiya matnida aks ettirilgan.",
    ],
    uzLegalReferences: [
      "O'zR Konstitutsiyasi 27 va 28-moddalar",
      "O'zR Jinoyat-protsessual kodeksi 46, 48, 51, 95¹ va 224-moddalari",
      "O'zR Oliy sudi Plenumining 2018-yil 24-avgustdagi 'Dalillar maqbulligi to'g'risida'gi 24-sonli qarori",
    ],
    tags: ["Miranda qoidasi", "Konstitutsiya", "Jinoyat protsessi", "Dalillar maqbulligi"],
    attachments: [],
    status: "PUBLISHED",
    views: 518,
    createdAt: new Date("2026-11-22T14:20:00Z"),
    updatedAt: new Date("2026-11-25T11:00:00Z"),
  },
  {
    id: "sample-chevron-v-nrdc-1984",
    slug: "chevron-usa-v-natural-resources-defense-council-1984",
    title: "Chevron U.S.A. Inc. v. Natural Resources Defense Council",
    citation: "467 U.S. 837 (1984)",
    courtName: "US Supreme Court",
    decisionYear: 1984,
    category: "ADMINISTRATIVE",
    summary:
      "Atrof-muhitni muhofaza qilish agentligi (EPA) 'Toza havo to'g'risida'gi qonundagi 'stationary source' atamasini keng talqin qilib, korxonalarga 'bubble concept' qoidasini qo'llaydi. Ekologik tashkilot bu talqin ustidan sudga shikoyat qiladi.",
    usAnalysis: `<h3>Issue (Huquqiy masala)</h3>
<p>Kongress tomonidan qabul qilingan qonun matni noaniq bo'lganda, sudlar ijroiya hokimiyati agentligining (EPA) qonunni talqin qilishiga bo'ysunishi (deference) kerakmi?</p>
<h3>Rule (Huquqiy norma)</h3>
<p>Sud ikki bosqichli 'Chevron Deference' testini yaratdi: (1) Kongress masalani aniq hal qilganmi? (2) Agar qonun noaniq bo'lsa, agentlikning talqini 'oqilona' (reasonable/permissible) bo'lsa, sud uni qabul qilishi lozim. (Eslatma: 2024-yilda <em>Loper Bright</em> qarori bilan ushbu doktrina qayta ko'rib chiqilgan.)</p>
<h3>Application &amp; Conclusion (Qo'llash va Xulosa)</h3>
<p>Qonundagi atama aniq belgilab berilmagani va EPA talqini oqilona ekanligi sababli Oliy sud agentlik qarorini o'z kuchida qoldirdi.</p>`,
    uzComparison: `<p>O'zbekistonda ma'muriy organlarning qarorlari va harakatlari ustidan shikoyatlar <strong>Ma'muriy sud ishlarini yuritish to'g'risidagi kodeks (MSIYuK)</strong> hamda <strong>"Ma'muriy tartib-taomillar to'g'risida"gi Qonun</strong> asosida ko'rib chiqiladi.</p>
<blockquote>O'zbekiston ma'muriy huquqida sudlar ijroiya organining qonun talqiniga avtomatik bo'ysunmaydi (Chevron deference mavjud emas); aksincha, ma'muriy sud ma'muriy organ harakatining qonuniyligini mustaqil tekshiradi (MSIYuK 186-modda).</blockquote>
<p>Biroq "Ma'muriy tartib-taomillar to'g'risida"gi Qonunning 14-moddasida ma'muriy ixtiyoriylik (diskretsion vakolat) chegaralari belgilangan bo'lib, sud organning maqsadga muvofiqlik doirasidagi diskretsion qarorini faqat vakolat chegarasidan chiqqanda bekor qiladi.</p>`,
    similarities: [
      "Har ikki tizimda ijroiya organlari texnik va ixtisoslashgan sohalarda qonunosti hujjatlar va qoidalar ishlab chiqish vakolatiga ega.",
      "Ma'muriy organning vakolat doirasidan chetga chiqishi (ultra vires / o'zboshimchalik) sud nazorati orqali bekor qilinadi.",
      "Qonun matni aniq va bir ma'noli bo'lsa, ijroiya organi uni o'zgacha talqin qilishga haqli emas.",
    ],
    differences: [
      "AQSHda uzoq yillar 'Chevron Deference' (agentlik talqiniga ustuvorlik berish) amal qilgan; O'zbekistonda esa qonun hujjatlarini rasmiy sharhlash Konstitutsiyaviy sud (qonunlar) yoki tegishli vakolatli organlar zimmasida bo'lib, ma'muriy sud organ talqiniga bog'lanib qolmaydi.",
      "O'zbekistonda 'Ma'muriy tartib-taomillar to'g'risida'gi Qonun ma'muriy organlarning diskretsion vakolatini kodifikatsiyalangan tartibda cheklaydi; AQSHda esa Administrative Procedure Act (APA) va pretsedentlar uyg'unligi ishlaydi.",
      "O'zbekistonda ma'muriy organ harakatining qonuniyligini isbotlash majburiyati ma'muriy organning o'ziga yuklatiladi (MSIYuK 68-modda).",
    ],
    uzLegalReferences: [
      "O'zR Ma'muriy sud ishlarini yuritish to'g'risidagi kodeksi (MSIYuK) 68, 186-moddalari",
      "O'zR 'Ma'muriy tartib-taomillar to'g'risida'gi Qonuni 14-modda (Ma'muriy ixtiyoriylik)",
      "O'zR Konstitutsiyasi 133-modda",
    ],
    tags: ["Ma'muriy huquq", "Chevron Deference", "Diskretsion vakolat", "Sud nazorati"],
    attachments: [],
    status: "PUBLISHED",
    views: 194,
    createdAt: new Date("2026-11-28T08:15:00Z"),
    updatedAt: new Date("2026-12-01T16:40:00Z"),
  },
  {
    id: "sample-marbury-v-madison-1803",
    slug: "marbury-v-madison-1803",
    title: "Marbury v. Madison",
    citation: "5 U.S. (1 Cranch) 137 (1803)",
    courtName: "US Supreme Court",
    decisionYear: 1803,
    category: "ADMINISTRATIVE",
    summary:
      "Prezident John Adams vakolati tugashidan oldin tayinlagan sudya William Marburyga tayinlov hujjati topshirilmaydi. Yangi Davlat kotibi James Madison ustidan Oliy sudga to'g'ridan-to'g'ri mandamus buyrug'i so'rab murojaat qilinadi.",
    usAnalysis: `<h3>Issue (Huquqiy masala)</h3>
<p>Kongress qabul qilgan qonun AQSH Konstitutsiyasiga zid bo'lsa, Oliy sud uni haqiqiy emas deb topish (judicial review) vakolatiga egami?</p>
<h3>Rule (Huquqiy norma)</h3>
<p>Bosh sudya John Marshall Konstitutsiya oliy yuridik kuchga ega ekanligini va "nima qonun ekanligini aytish sud hokimiyatining bevosita vazifasi" ekanligini e'lon qildi.</p>
<h3>Application &amp; Conclusion (Qo'llash va Xulosa)</h3>
<p>Sud Marburyning huquqi buzilganini tan oldi, biroq 1789-yilgi Sud tizimi to'g'risidagi qonunning Oliy sudga dastlabki yurisdiksiya beruvchi qismi Konstitutsiyaga zid deb topildi.</p>`,
    uzComparison: `<p>O'zbekistonda konstitutsiyaviy nazorat markazlashgan modelda (Kelsen modeli) amalga oshiriladi va <strong>O'zbekiston Respublikasi Konstitutsiyaviy sudi</strong> tomonidan yuritiladi (O'zR Konstitutsiyasi 133-modda).</p>`,
    similarities: [
      "Konstitutsiyaning oliy yuridik kuchi va barcha qonunlarning unga muvofiq bo'lishi shartligi tan olinadi.",
    ],
    differences: [
      "AQSHda har qanday sud konstitutsiyaviy nazoratni (diffuz model) amalga oshirishi mumkin; O'zbekistonda esa qonunni Konstitutsiyaga zid deb topish faqat Konstitutsiyaviy sud vakolatiga kiradi.",
    ],
    uzLegalReferences: [
      "O'zR Konstitutsiyasi 15 va 133-moddalari",
      "O'zR 'Konstitutsiyaviy sudi to'g'risida'gi Konstitutsiyaviy Qonuni",
    ],
    tags: ["Konstitutsiyaviy nazorat", "Judicial Review", "Hokimiyatlar bo'linishi"],
    attachments: [],
    status: "DRAFT",
    views: 12,
    createdAt: new Date("2026-12-03T11:00:00Z"),
    updatedAt: new Date("2026-12-04T15:00:00Z"),
  },
];
