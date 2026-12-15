"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

type SectorKey =
  | "الكل"
  | "البرمجيات والـ AI"
  | "البنية التحتية والصيانة"
  | "التجزئة والجملة"
  | "الفنون والإنتاج";

type ActivityItem = {
  code: string;
  name: string;
  sector: Exclude<SectorKey, "الكل">;
};

type TaskItem = {
  id: string;
  title: string;
  leadExpert: string;
  department: string;
  impactSar: number;
  status: "بانتظار موافقة وسام النغم" | "معتمد" | "قيد التنفيذ";
};

type SectorPillar = {
  id: Exclude<SectorKey, "الكل">;
  title: string;
  subtitle: string;
  leads: string[];
  highlight: string;
  badgeClass: string;
  borderClass: string;
  quickPrompt: string;
};

const companyBrand = {
  displayName: "وسام النغم القابضة",
  legalName: "مؤسسة وسام النغم القابضة",
  ceoName: "وسام النغم",
  slogan: "فخامة الإدارة المؤسسية وقوة الذكاء الاصطناعي",
  phone: "0534999409",
  email: "info@wissam.sa",
  osLabel: "WissamNexusOS",
};

const sectorPillars: SectorPillar[] = [
  {
    id: "البرمجيات والـ AI",
    title: "الذكاء الاصطناعي والبرمجيات",
    subtitle:
      "تطوير التطبيقات، وكلاء الذكاء الاصطناعي، تكامل الأنظمة، الأمن السيبراني، والبيانات الضخمة.",
    leads: ["م. عبدالله المطيري", "م. تركي الحربي", "د. فهد الزهراني"],
    highlight: "16 نشاطاً متخصصاً",
    badgeClass: "bg-emerald-500/15 text-emerald-300 border-emerald-400/30",
    borderClass: "hover:border-emerald-400/40",
    quickPrompt:
      "إطلاق منصة ذكاء اصطناعي وتكامل أنظمة مع حوكمة أمن سيبراني لعملاء الشركات",
  },
  {
    id: "البنية التحتية والصيانة",
    title: "البنية التحتية والشبكات والصيانة",
    subtitle:
      "تركيب الحواسيب المركزية، تمديد الشبكات والاتصالات، الاستضافة السحابية، وصيانة الأجهزة.",
    leads: ["م. محمد الدوسري", "م. فيصل الرشيدي", "م. سلطان المطيري"],
    highlight: "15 نشاطاً متخصصاً",
    badgeClass: "bg-cyan-500/15 text-cyan-300 border-cyan-400/30",
    borderClass: "hover:border-cyan-400/40",
    quickPrompt:
      "تجهيز بنية تحتية وشبكات متكاملة مع عقود صيانة واستضافة سحابية عالية الجاهزية",
  },
  {
    id: "التجزئة والجملة",
    title: "التجارة والجملة والتجزئة",
    subtitle:
      "البيع بالجملة والتجزئة للحواسيب، الهواتف الذكية، الكاميرات، الإكسسوارات، وقطع الغيار.",
    leads: ["أ. عبدالعزيز السبيعي", "أ. منيرة الحربي", "أ. نواف القحطاني"],
    highlight: "8 أنشطة تجارية",
    badgeClass: "bg-amber-400/15 text-amber-300 border-amber-400/30",
    borderClass: "hover:border-amber-400/40",
    quickPrompt:
      "إطلاق خط توريد جملة وتجزئة للأجهزة التقنية والملحقات مع شراكات تجارية موسعة",
  },
  {
    id: "الفنون والإنتاج",
    title: "الإعلام والفنون والإنتاج",
    subtitle:
      "إدارة المواهب، الإنتاج المسرحي والفنون الأدائية، الفنون البصرية، والفرق الموسيقية.",
    leads: ["أ. لينا الشمري", "أ. راكان العتيبي", "د. نورة الشمري"],
    highlight: "6 أنشطة إبداعية",
    badgeClass: "bg-purple-500/15 text-purple-300 border-purple-400/30",
    borderClass: "hover:border-purple-400/40",
    quickPrompt:
      "إطلاق إنتاج فني وبصري متكامل وإدارة مواهب وحملات إبداعية لوسام النغم القابضة",
  },
];

const activities: ActivityItem[] = [
  { code: "332022", name: "تركيب الحواسيب المركزية", sector: "البنية التحتية والصيانة" },
  { code: "432111", name: "تمديد الأسلاك الكهربائية", sector: "البنية التحتية والصيانة" },
  { code: "432112", name: "تمديد أسلاك الاتصالات", sector: "البنية التحتية والصيانة" },
  { code: "432113", name: "تمديدات الشبكات", sector: "البنية التحتية والصيانة" },
  { code: "432122", name: "تركيب وتمديد شبكات الكمبيوتر والاتصالات", sector: "البنية التحتية والصيانة" },
  { code: "465101", name: "البيع بالجملة للحواسيب ومستلزماتها يشمل الطابعات وأحبارها", sector: "التجزئة والجملة" },
  { code: "465203", name: "البيع بالجملة لأجهزة الهواتف ومعدات الاتصال", sector: "البنية التحتية والصيانة" },
  { code: "465207", name: "البيع بالجملة لكاميرات التصوير ومستلزماتها", sector: "التجزئة والجملة" },
  { code: "465208", name: "البيع بالجملة لأجهزة الخرائط الرقمية", sector: "البنية التحتية والصيانة" },
  { code: "465211", name: "البيع بالجملة في إكسسوارات الهواتف النقالة", sector: "التجزئة والجملة" },
  { code: "465971", name: "البيع بالجملة للمعدات وأدوات التحكم بالحواسيب", sector: "البنية التحتية والصيانة" },
  { code: "474110", name: "البيع بالتجزئة للحواسيب وملحقاتها يشمل الطابعات وأحبارها", sector: "التجزئة والجملة" },
  { code: "474120", name: "البيع بالتجزئة لألعاب الفيديو وبرامجها وملحقاتها", sector: "التجزئة والجملة" },
  { code: "474130", name: "البيع بالتجزئة لأجهزة الهواتف النقالة", sector: "التجزئة والجملة" },
  { code: "474140", name: "البيع بالتجزئة في إكسسوارات الهواتف النقالة", sector: "التجزئة والجملة" },
  { code: "474152", name: "بيع البرمجيات غير المعدة بناء على الطلب", sector: "البرمجيات والـ AI" },
  { code: "474153", name: "البيع بالتجزئة لقطع غيار الهواتف النقالة", sector: "التجزئة والجملة" },
  { code: "582002", name: "أنظمة التشغيل", sector: "البرمجيات والـ AI" },
  { code: "591202", name: "إنتاج الرسومات والصور المتحركة بالحاسوب", sector: "البرمجيات والـ AI" },
  { code: "620101", name: "تكامل الأنظمة", sector: "البرمجيات والـ AI" },
  { code: "620104", name: "تصميم واجهة وتجربة المستخدم", sector: "البرمجيات والـ AI" },
  { code: "620106", name: "تقنيات الروبوت", sector: "البرمجيات والـ AI" },
  { code: "620107", name: "تقنية الطباعة ثلاثية الأبعاد", sector: "البرمجيات والـ AI" },
  { code: "620108", name: "تقنيات الواقع الاندماجي (الواقع الافتراضي والمعزز)", sector: "البرمجيات والـ AI" },
  { code: "620111", name: "تطوير التطبيقات", sector: "البرمجيات والـ AI" },
  { code: "620112", name: "تطوير تطبيقات الألعاب", sector: "البرمجيات والـ AI" },
  { code: "620113", name: "تقنيات الذكاء الاصطناعي", sector: "البرمجيات والـ AI" },
  { code: "620214", name: "الاستشارات في مجال الأمن السيبراني", sector: "البرمجيات والـ AI" },
  { code: "631111", name: "تقديم خدمات التصديق الرقمي", sector: "البرمجيات والـ AI" },
  { code: "631112", name: "تقنيات السجل الموزّع", sector: "البرمجيات والـ AI" },
  { code: "631113", name: "تقنيات البيانات الضخمة وعلم وتحليل البيانات", sector: "البرمجيات والـ AI" },
  { code: "631121", name: "خدمات الاستضافة للمواقع والتطبيقات", sector: "البرمجيات والـ AI" },
  { code: "900011", name: "إدارة وتطوير المواهب الفنية والترفيهية", sector: "الفنون والإنتاج" },
  { code: "900012", name: "الفنانين الجماعية كالسيرك والأوركسترا والفرق الموسيقية", sector: "الفنون والإنتاج" },
  { code: "900013", name: "أنشطة الفنانين الثقافيين", sector: "الفنون والإنتاج" },
  { code: "900014", name: "نشاط الإنتاج في قطاع المسرح والفنون الأدائية", sector: "الفنون والإنتاج" },
  { code: "900031", name: "أنشطة الفنون البصرية", sector: "الفنون والإنتاج" },
  { code: "900040", name: "أنشطة المسرح والفنون الأدائية", sector: "الفنون والإنتاج" },
  { code: "951110", name: "إصلاح وصيانة الحواسيب الشخصية والمحمولة (بجميع أنواعها)", sector: "البنية التحتية والصيانة" },
  { code: "951120", name: "إصلاح وصيانة الطابعات والماسحات الضوئية", sector: "البنية التحتية والصيانة" },
  { code: "951130", name: "إصلاح وصيانة الشاشات لوحة المفاتيح الفأرة وغيرها من ملحقات مشابهة", sector: "البنية التحتية والصيانة" },
  { code: "951140", name: "إصلاح وصيانة المحركات والأنظمة وأجهزة تخزين المعلومات الثابتة والمحمولة", sector: "البنية التحتية والصيانة" },
  { code: "951210", name: "إصلاح وصيانة أجهزة الهواتف اللاسلكية", sector: "البنية التحتية والصيانة" },
  { code: "951220", name: "إصلاح وصيانة أجهزة الهواتف المحمولة الجوال", sector: "البنية التحتية والصيانة" },
  { code: "951230", name: "إصلاح وصيانة أجهزة الهاتف الثابت وأجهزة الفاكس", sector: "البنية التحتية والصيانة" },
];

const sectorFilters: SectorKey[] = [
  "الكل",
  "البرمجيات والـ AI",
  "البنية التحتية والصيانة",
  "التجزئة والجملة",
  "الفنون والإنتاج",
];

export default function LuxuryHomePage() {
  const [selectedSector, setSelectedSector] = useState<SectorKey>("الكل");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [directiveInput, setDirectiveInput] = useState<string>("");
  const [activePillarId, setActivePillarId] =
    useState<Exclude<SectorKey, "الكل">>("البرمجيات والـ AI");
  const [copiedContact, setCopiedContact] = useState<string | null>(null);

  const [tasks, setTasks] = useState<TaskItem[]>([
    {
      id: "t-init-1",
      title: `اعتماد المقر الرقمي والهوية المؤسسية لـ ${companyBrand.displayName}`,
      leadExpert: "د. خالد العتيبي",
      department: "الإدارة التنفيذية",
      impactSar: 250000,
      status: "بانتظار موافقة وسام النغم",
    },
    {
      id: "t-init-2",
      title: "دراسة الفرص الاستراتيجية وتوسيع العقود المؤسسية",
      leadExpert: "د. نورة الشمري",
      department: "الإدارة التنفيذية",
      impactSar: 180000,
      status: "قيد التنفيذ",
    },
  ]);

  const activePillar =
    sectorPillars.find((p) => p.id === activePillarId) || sectorPillars[0];

  const filteredActivities = useMemo(() => {
    return activities.filter((item) => {
      const matchesSector =
        selectedSector === "الكل" || item.sector === selectedSector;
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.code.toLowerCase().includes(q) ||
        item.sector.toLowerCase().includes(q);
      return matchesSector && matchesQuery;
    });
  }, [selectedSector, searchQuery]);

  const approvedVolumeSar = useMemo(() => {
    return tasks
      .filter((t) => t.status === "معتمد")
      .reduce((acc, t) => acc + t.impactSar, 420000);
  }, [tasks]);

  const submitDirective = (textToSend?: string) => {
    const finalText = (textToSend ?? directiveInput).trim();
    if (!finalText) return;

    const newTask: TaskItem = {
      id: `task-${Date.now()}`,
      title: finalText,
      leadExpert: activePillar.leads[0],
      department: activePillar.title,
      impactSar: 165000,
      status: "بانتظار موافقة وسام النغم",
    };

    setTasks((prev) => [newTask, ...prev]);
    if (!textToSend) setDirectiveInput("");
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitDirective();
  };

  const handleApprove = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, status: "معتمد" } : t))
    );
  };

  const copyValue = async (label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedContact(label);
      setTimeout(() => setCopiedContact(null), 2000);
    } catch {
      setCopiedContact(null);
    }
  };

  return (
    <div
      dir="rtl"
      className="min-h-screen bg-[#06080c] text-zinc-100 selection:bg-amber-400 selection:text-zinc-950"
    >
      {/* الشريط العلوي التنفيذي */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#06080c]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-4">
          <a href="#top" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-amber-400/40 bg-gradient-to-br from-amber-400/20 via-amber-500/10 to-emerald-500/10 font-mono text-xs font-black text-amber-300 shadow-inner">
              WN
            </div>
            <div>
              <span className="block text-sm font-extrabold text-white">
                {companyBrand.displayName}
              </span>
              <span className="block font-mono text-[10px] text-amber-300/80">
                {companyBrand.osLabel} • EXECUTIVE SUITE
              </span>
            </div>
          </a>

          <nav className="flex flex-wrap items-center gap-2">
            <a
              href="#pillars"
              className="rounded-xl px-3.5 py-2 text-xs font-semibold text-zinc-300 transition hover:bg-white/5 hover:text-white"
            >
              القطاعات والخبراء
            </a>
            <a
              href="#executive-desk"
              className="rounded-xl px-3.5 py-2 text-xs font-semibold text-zinc-300 transition hover:bg-white/5 hover:text-white"
            >
              غرفة القرار
            </a>
            <a
              href="#registry"
              className="rounded-xl px-3.5 py-2 text-xs font-semibold text-zinc-300 transition hover:bg-white/5 hover:text-white"
            >
              الأنشطة ({activities.length})
            </a>
            <Link
              href="/office"
              className="mr-1 inline-flex items-center gap-2 rounded-xl bg-gradient-to-l from-amber-400 via-amber-300 to-yellow-200 px-4 py-2.5 text-xs font-black text-zinc-950 shadow-lg shadow-amber-500/20 transition hover:scale-[1.02]"
            >
              <span className="h-2 w-2 animate-ping rounded-full bg-zinc-950" />
              دخول المكتب التفاعلي الحي
            </Link>
          </nav>
        </div>
      </header>

      {/* الواجهة الرئيسية الفخمة */}
      <section
        id="top"
        className="relative overflow-hidden border-b border-white/10"
      >
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-1/2 top-6 h-[440px] w-[860px] -translate-x-1/2 rounded-full bg-gradient-to-r from-amber-500/15 via-amber-300/10 to-emerald-500/15 blur-[140px]" />
          <div
            className="absolute inset-0 opacity-[0.14]"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)",
              backgroundSize: "48px 48px",
            }}
          />
        </div>

        <div className="relative mx-auto flex max-w-6xl flex-col items-center px-6 py-20 text-center sm:py-28">
          <div className="mb-6 inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-1.5 text-xs font-semibold text-amber-200">
            <span className="h-2 w-2 rounded-full bg-amber-400" />
            الرئيس التنفيذي: {companyBrand.ceoName} • منظومة أعمال ذكية متكاملة
          </div>

          {/* اسم الشركة البارز في المنتصف */}
          <h1 className="bg-gradient-to-b from-white via-amber-50 to-amber-200/75 bg-clip-text text-4xl font-black tracking-tight text-transparent sm:text-6xl lg:text-7xl">
            {companyBrand.displayName}
          </h1>

          <p className="mt-4 text-base font-bold text-amber-300 sm:text-xl">
            {companyBrand.slogan}
          </p>

          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
            منصة قيادة وتشغيل رقمية تجمع بين الذكاء الاصطناعي والبرمجيات، البنية التحتية والشبكات، التوريد التجاري، والإنتاج الفني ضمن تجربة تفاعلية حية.
          </p>

          {/* أزرار الإجراءات التفاعلية الرئيسية */}
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/office"
              className="inline-flex items-center gap-2.5 rounded-2xl bg-gradient-to-l from-amber-400 via-amber-300 to-yellow-200 px-7 py-4 text-sm font-black text-zinc-950 shadow-xl shadow-amber-500/20 transition hover:scale-[1.03]"
            >
              المكتب التفاعلي وحركة الوكلاء
              <span aria-hidden="true">←</span>
            </Link>

            <a
              href="#executive-desk"
              className="rounded-2xl border border-amber-400/30 bg-amber-400/10 px-7 py-4 text-sm font-bold text-amber-200 transition hover:bg-amber-400/20"
            >
              إصدار توجيه تنفيذي
            </a>

            <a
              href="#registry"
              className="rounded-2xl border border-white/15 bg-white/5 px-6 py-4 text-sm font-semibold text-zinc-200 backdrop-blur transition hover:border-white/30 hover:bg-white/10"
            >
              دليل الأنشطة التجارية
            </a>
          </div>

          {/* شريط البيانات التفاعلي (مع نسخ سريع لرقم التواصل والبريد) */}
          <div className="mt-14 grid w-full max-w-5xl grid-cols-2 gap-3 rounded-3xl border border-white/10 bg-zinc-900/65 p-4 backdrop-blur-xl lg:grid-cols-4">
            <div className="rounded-2xl border border-white/5 bg-black/40 p-4 text-right">
              <p className="text-[11px] text-zinc-500">حجم المشاريع المعتمدة</p>
              <p className="mt-1 font-mono text-lg font-extrabold text-emerald-400">
                {approvedVolumeSar.toLocaleString("ar-SA")} ر.س
              </p>
            </div>

            <div className="rounded-2xl border border-white/5 bg-black/40 p-4 text-right">
              <p className="text-[11px] text-zinc-500">السجل التجاري المعتمد</p>
              <p className="mt-1 text-lg font-extrabold text-white">
                {activities.length} نشاطاً • 4 قطاعات
              </p>
            </div>

            <button
              type="button"
              onClick={() => copyValue("phone", companyBrand.phone)}
              className="group rounded-2xl border border-white/5 bg-black/40 p-4 text-right transition hover:border-amber-400/40"
            >
              <div className="flex items-center justify-between text-[11px] text-zinc-500">
                <span>رقم التواصل الرسمي</span>
                <span className="text-amber-300 opacity-80 group-hover:opacity-100">
                  {copiedContact === "phone" ? "تم النسخ ✓" : "نسخ"}
                </span>
              </div>
              <p
                dir="ltr"
                className="mt-1 font-mono text-base font-extrabold text-amber-300"
              >
                {companyBrand.phone}
              </p>
            </button>

            <button
              type="button"
              onClick={() => copyValue("email", companyBrand.email)}
              className="group rounded-2xl border border-white/5 bg-black/40 p-4 text-right transition hover:border-amber-400/40"
            >
              <div className="flex items-center justify-between text-[11px] text-zinc-500">
                <span>البريد الإلكتروني</span>
                <span className="text-amber-300 opacity-80 group-hover:opacity-100">
                  {copiedContact === "email" ? "تم النسخ ✓" : "نسخ"}
                </span>
              </div>
              <p className="mt-1 truncate font-mono text-sm font-extrabold text-zinc-100">
                {companyBrand.email}
              </p>
            </button>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-7xl space-y-16 px-6 py-16">
        {/* مستعرض تفاعلي للقطاعات والخبراء */}
        <section id="pillars" className="space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="font-mono text-xs text-amber-300">
                INTERACTIVE SECTORS & ADVISORY
              </span>
              <h2 className="mt-1 text-2xl font-black text-white sm:text-3xl">
                قطاعات {companyBrand.displayName} والفرق الاستشارية
              </h2>
            </div>
            <p className="text-xs text-zinc-400">
              انقر على أي قطاع لتحديد مساره وتجهيز توجيه فوري له
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {sectorPillars.map((pillar) => {
              const isSelected = activePillar.id === pillar.id;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => setActivePillarId(pillar.id)}
                  className={`flex flex-col justify-between rounded-3xl border p-6 text-right transition ${
                    pillar.borderClass
                  } ${
                    isSelected
                      ? "border-amber-400/60 bg-gradient-to-b from-amber-400/10 to-zinc-900/90 shadow-lg shadow-amber-500/10"
                      : "border-white/10 bg-zinc-900/50 hover:bg-zinc-900/80"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`rounded-lg border px-2.5 py-1 text-[11px] font-bold ${pillar.badgeClass}`}
                      >
                        {pillar.highlight}
                      </span>
                      {isSelected && (
                        <span className="text-[11px] font-bold text-amber-300">
                          ● محدد
                        </span>
                      )}
                    </div>

                    <h3 className="mt-4 text-lg font-extrabold text-white">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                      {pillar.subtitle}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-white/10 pt-3">
                    <p className="text-[11px] text-zinc-500">أبرز الخبراء:</p>
                    <p className="mt-1 text-xs font-semibold text-zinc-200">
                      {pillar.leads.join(" • ")}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* شريط تفاعلي للقطاع المحدد */}
          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-amber-400/25 bg-zinc-900/70 p-5 sm:flex-row sm:items-center">
            <div className="space-y-1">
              <p className="text-xs font-bold text-amber-300">
                المسار النشط: {activePillar.title}
              </p>
              <p className="text-xs text-zinc-300">{activePillar.quickPrompt}</p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => submitDirective(activePillar.quickPrompt)}
                className="rounded-xl bg-amber-400 px-4 py-2.5 text-xs font-extrabold text-zinc-950 transition hover:bg-amber-300"
              >
