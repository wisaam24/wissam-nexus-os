"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";

type PageTab = "home" | "about" | "services" | "contact";
type TrackFilter =
  | "الكل"
  | "إدارة وتطوير المواهب"
  | "تعهيد المواهب والفرق"
  | "العازفون وهندسة الصوت";

type VisualScene = {
  id: Exclude<TrackFilter, "الكل">;
  title: string;
  subtitle: string;
  caption: string;
  metricLabel: string;
  metricValue: string;
  accentBg: string;
};

type TeamMember = {
  id: string;
  name: string;
  role: string;
  track: Exclude<TrackFilter, "الكل">;
  focus: string;
  sampleOutput: string;
  quickAsk: string;
  badge: string;
};

type ServiceItem = {
  code: string;
  title: string;
  track: Exclude<TrackFilter, "الكل">;
  description: string;
};

type WorkOrder = {
  id: string;
  title: string;
  owner: string;
  track: string;
  output: string;
  valueSar: number;
  approved: boolean;
};

const LICENSE_INFO = {
  entityName: "مؤسسة وسام النغم القابضة",
  brandEnglish: "WISSAM",
  authority: "الهيئة العامة للترفيه - الإدارة العامة للتراخيص",
  licenseTitle: "ترخيص إدارة أعمال المواهب الفنية والترفيهية",
  licenseNumber: "2411210206",
  crNumber: "1128194627",
  unifiedNumber: "7039471417",
  issueDate: "2024/11/21",
  expiryDate: "2028/11/21",
  address: "الشيخ علي حمد الصالحي - حي الصالحية - عنيزة - القصيم - 3230",
  scopeSummary:
    "إدارة وتعهدات وتطوير المواهب الفنية والترفيهية والتنسيق مع الفنانين والموهوبين والفرق الموسيقية والأوركسترا والعازفين ومهندسي الصوت لتقديم عروضهم في المناسبات والفعاليات الخاصة والمرخصة وفق أنظمة الهيئة العامة للترفيه.",
  disclaimer:
    "هذا الترخيص خاضع لجميع أنظمة الهيئة العامة للترفيه، ولا يخول حامله تنظيم الفعاليات والعروض الترفيهية.",
  phone: "0534999409",
  email: "info@wissam.sa",
  geaSite: "gea.gov.sa",
  geaHotline: "+966 800 128 2222",
};

const VISUAL_SCENES: VisualScene[] = [
  {
    id: "تعهيد المواهب والفرق",
    title: "تعهيد الكوادر الفنية والفرق للمناسبات وحفلات الزواج",
    subtitle: "تعاقد واضح ومنظم مع أهل الحفل والعملاء",
    caption:
      "تنسيق الكوادر الفنية والفرق الموسيقية والعازفين ومهندسي الصوت ضمن عقود واضحة ومحددة المواعيد والالتزامات.",
    metricLabel: "نطاق التعاقد",
    metricValue: "مناسبات خاصة ومرخصة",
    accentBg: "from-[#0D151E] via-[#172536] to-[#261224]",
  },
  {
    id: "إدارة وتطوير المواهب",
    title: "إدارة وتطوير المواهب الفنية والترفيهية",
    subtitle: "صقل الأداء وتجهيز البروفات والمشاركات",
    caption:
      "برامج متابعة وتطوير للمواهب الفنية تشمل تقييم الأداء، التدريب، والبروفات التنسيقية استعداداً للمشاركات.",
    metricLabel: "مسار التطوير",
    metricValue: "تقييم وبروفات وتأهيل",
    accentBg: "from-[#0D151E] via-[#1B2230] to-[#0E2926]",
  },
  {
    id: "العازفون وهندسة الصوت",
    title: "العازفون وتجهيز هندسة الصوت وموازنة القاعة",
    subtitle: "وضوح الصوت ودقة توزيع العازفين والمعدات",
    caption:
      "فحص المعدات الصوتية، توزيع السماعات، وموازنة مستويات العازفين والمؤدين قبل انطلاق الحفل بوقت كافٍ.",
    metricLabel: "جاهزية الصوت",
    metricValue: "فحص وموازنة ومراقبة",
    accentBg: "from-[#0D151E] via-[#142333] to-[#2B1326]",
  },
];

const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "lena",
    name: "لينا",
    role: "صانعة أفكار تسويق المواهب والحفلات",
    track: "تعهيد المواهب والفرق",
    focus: "إعداد أفكار تسويقية ونصوص تعريفية لخدمات التعاقد وتطوير المواهب",
    sampleOutput:
      "فكرة تسويقية: إبراز وضوح التعاقد وتوفير الكوادر الفنية والعازفين ومهندسي الصوت للمناسبات وحفلات الزواج، مع عرض مسارات تطوير المواهب.",
    quickAsk:
      "أفكار تسويقية لتعريف أهل الحفل بخدمات توفير الكوادر الفنية والعازفين ومهندسي الصوت",
    badge: "ل",
  },
  {
    id: "abdullah",
    name: "عبدالله",
    role: "مسؤول إدارة وتطوير المواهب الفنية",
    track: "إدارة وتطوير المواهب",
    focus: "تقييم المواهب الفنية وصقل الأداء وتجهيز البروفات والمشاركات",
    sampleOutput:
      "خطة تطوير موهبة: تقييم الأداء الفردي والجماعي، صقل المهارات، إجراء بروفات تنسيقية، وتجهيز الموهبة للظهور في المناسبات.",
    quickAsk: "خطة إدارة وتطوير المواهب الفنية وتجهيزها للبروفات والمشاركات",
    badge: "ع",
  },
  {
    id: "abdulaziz",
    name: "عبدالعزيز",
    role: "مسؤول التعاقد وتعهيد المواهب",
    track: "تعهيد المواهب والفرق",
    focus: "صياغة عروض التعاقد مع أهل الحفل والعملاء وتوضيح نطاق التعهيد",
    sampleOutput:
      "عرض تعاقد: تحديد الكوادر الفنية، العازفين، مهندسي الصوت، مدة المشاركة، المقابل المالي، وآلية تثبيت الموعد ضمن ضوابط الترخيص.",
    quickAsk:
      "مسودة عرض تعاقد مع أهل الحفل لتوفير الكوادر الفنية والعازفين ومهندسي الصوت",
    badge: "ز",
  },
  {
    id: "mohammed",
    name: "محمد",
    role: "كبير مهندسي الصوت",
    track: "العازفون وهندسة الصوت",
    focus: "تجهيز التوزيع الصوتي وموازنة الفنانين والعازفين وفحص المعدات",
    sampleOutput:
      "خطة الصوت: معاينة الموقع، توزيع السماعات، موازنة صوت المؤدين مع العازفين، واختبار الأجهزة قبل بدء المشاركة.",
    quickAsk: "خطة هندسة الصوت وموازنة المؤدين والعازفين في حفل زواج",
    badge: "م",
  },
  {
    id: "khaled",
    name: "خالد",
    role: "منسق التشغيل والمواعيد الفنية",
    track: "العازفون وهندسة الصوت",
    focus: "تنسيق مواعيد وصول العازفين والفرق ومهندسي الصوت والالتزام بالجدول",
    sampleOutput:
      "جدول تشغيل: وصول مهندسي الصوت والتركيب، وصول العازفين والفنانين، وتسلسل الفقرات الفنية بدقة وانضباط.",
    quickAsk:
      "جدول تشغيل كامل لمشاركة الفرقة والعازفين ومهندسي الصوت في مناسبة زواج",
    badge: "خ",
  },
  {
    id: "noura",
    name: "نورة",
    role: "مسؤولة العقود والالتزامات النظامية",
    track: "تعهيد المواهب والفرق",
    focus: "ضبط بنود العقود وحقوق الأطراف والالتزام بأنظمة الترخيص",
    sampleOutput:
      "ضوابط التعاقد: توضيح المخرجات، التوقيت، متطلبات الموقع، وحفظ حقوق المؤسسة والعملاء والمواهب بوضوح.",
    quickAsk: "أهم بنود التعاقد مع العملاء لضمان وضوح الالتزامات والمواعيد",
    badge: "ن",
  },
];

const SERVICES_LIST: ServiceItem[] = [
  {
    code: "ART-01",
    title: "إدارة وتطوير المواهب الفنية",
    track: "إدارة وتطوير المواهب",
    description:
      "رعاية وتطوير المواهب الفنية والترفيهية، صقل الأداء، وتنسيق البروفات والمشاركات وفق أنظمة الهيئة العامة للترفيه.",
  },
  {
    code: "ART-02",
    title: "تعهيد المواهب والفرق الفنية لأهل الحفل والعملاء",
    track: "تعهيد المواهب والفرق",
    description:
      "التعاقد المباشر مع أهل الحفل والجهات لتوفير الكوادر الفنية والفرق الموسيقية والأوركسترا والمؤدين في المناسبات الخاصة والمرخصة.",
  },
  {
    code: "ART-03",
    title: "توفير العازفين وتنسيق الفقرات الفنية",
    track: "العازفون وهندسة الصوت",
    description:
      "توفير العازفين والفرق الجماعية وتنسيق الوصلات الموسيقية والفنية بما يلائم طبيعة المناسبة وحفلات الزواج.",
  },
  {
    code: "ART-04",
    title: "هندسة الصوت وتجهيز وموازنة المعدات",
    track: "العازفون وهندسة الصوت",
    description:
      "توفير مهندسي الصوت لضبط التوزيع الصوتي، موازنة المستويات الصوتية، وفحص جاهزية المعدات الصوتية.",
  },
];

const FILTERS: TrackFilter[] = [
  "الكل",
  "إدارة وتطوير المواهب",
  "تعهيد المواهب والفرق",
  "العازفون وهندسة الصوت",
];

function BrandLogo({ lightText = false }: { lightText?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <svg
        width="44"
        height="40"
        viewBox="0 0 88 76"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="شعار وسام"
        className="shrink-0"
      >
        <path
          d="M8 10L27 64L44 16L61 64L80 10"
          stroke={lightText ? "#FFFFFF" : "#0D151E"}
          strokeWidth="6.5"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        <path
          d="M21 10L34 46"
          stroke={lightText ? "#FFFFFF" : "#0D151E"}
          strokeWidth="5"
        />
        <path
          d="M54 10L44 38"
          stroke="#E91E63"
          strokeWidth="5.5"
          strokeLinecap="square"
        />
        <path
          d="M67 10L56 41"
          stroke={lightText ? "#FFFFFF" : "#0D151E"}
          strokeWidth="5"
        />
        <path
          d="M46 28H79"
          stroke="#E91E63"
          strokeWidth="5.5"
          strokeLinecap="square"
        />
      </svg>
      <div className="leading-tight">
        <span
          className={`block text-sm font-black ${
            lightText ? "text-white" : "text-[#0D151E]"
          }`}
        >
          {LICENSE_INFO.entityName}
        </span>
        <span className="block font-mono text-[10px] font-bold tracking-[0.2em] text-[#E91E63]">
          {LICENSE_INFO.brandEnglish}
        </span>
      </div>
    </div>
  );
}

function TrackIcon({ track }: { track: Exclude<TrackFilter, "الكل"> }) {
  if (track === "إدارة وتطوير المواهب") {
    return (
      <svg
        className="h-5 w-5 text-[#E91E63]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        aria-hidden="true"
      >
        <path d="M12 3l2.4 4.8L20 8.6l-4 3.9.9 5.5L12 15.4 7.1 18l.9-5.5-4-3.9 5.6-.8L12 3z" />
      </svg>
    );
  }
  if (track === "تعهيد المواهب والفرق") {
    return (
      <svg
        className="h-5 w-5 text-[#0D151E]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        aria-hidden="true"
      >
        <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    );
  }
  return (
    <svg
      className="h-5 w-5 text-[#E91E63]"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
    >
      <path d="M9 18V5l12-2v13M9 18a3 3 0 11-6 0 3 3 0 016 0zm12-2a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  );
}

export default function CorporateHomePage() {
  const [activeTab, setActiveTab] = useState<PageTab>("home");
  const [selectedFilter, setSelectedFilter] = useState<TrackFilter>("الكل");
  const [activeSceneId, setActiveSceneId] =
    useState<Exclude<TrackFilter, "الكل">>("تعهيد المواهب والفرق");
  const [selectedMember, setSelectedMember] = useState<string>("لينا");
  const [searchText, setSearchText] = useState<string>("");
  const [requestText, setRequestText] = useState<string>("");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const [contactForm, setContactForm] = useState({
    fullName: "",
    phone: "",
    serviceType: "تعهيد كوادر فنية وعازفين ومهندسي صوت لحفل زواج",
    notes: "",
  });
  const [contactSent, setContactSent] = useState<boolean>(false);

  const [orders, setOrders] = useState<WorkOrder[]>([
    {
      id: "ord-1",
      title:
        "أفكار تسويقية لتعريف العملاء بتوفير الكوادر الفنية والعازفين ومهندسي الصوت",
      owner: "لينا",
      track: "تعهيد المواهب والفرق",
      output:
        "رسائل تعريفية واضحة تبرز التعاقد النظامي وتوفير العازفين ومهندسي الصوت وتطوير المواهب.",
      valueSar: 95000,
      approved: false,
    },
    {
      id: "ord-2",
      title: "خطة إدارة وتطوير المواهب الفنية وتنسيق البروفات",
      owner: "عبدالله",
      track: "إدارة وتطوير المواهب",
      output:
        "تقييم المواهب، صقل الأداء، إجراء بروفات مشتركة، وتجهيز المشاركات وفق الضوابط.",
      valueSar: 110000,
      approved: true,
    },
  ]);

  const currentScene =
    VISUAL_SCENES.find((s) => s.id === activeSceneId) || VISUAL_SCENES[0];

  const filteredServices = useMemo(() => {
    const q = searchText.trim().toLowerCase();
    return SERVICES_LIST.filter((item) => {
      const okFilter =
        selectedFilter === "الكل" || item.track === selectedFilter;
      const okQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.track.toLowerCase().includes(q);
      return okFilter && okQuery;
    });
  }, [selectedFilter, searchText]);

  const approvedTotalSar = useMemo(() => {
    return orders
      .filter((o) => o.approved)
      .reduce((sum, o) => sum + o.valueSar, 250000);
  }, [orders]);

  const pushOrder = (promptValue: string, ownerName: string) => {
    const clean = promptValue.trim();
    if (!clean) return;
    const chosen =
      TEAM_MEMBERS.find((m) => m.name === ownerName) || TEAM_MEMBERS[0];

    const nextOrder: WorkOrder = {
      id: `ord-${Date.now()}`,
      title: clean,
      owner: chosen.name,
      track: chosen.track,
      output: `مخرج عملي من ${chosen.name} بخصوص (${clean}): إعداد خطة واضحة للتنفيذ ضمن نطاق الترخيص وجاهزة للاعتماد.`,
      valueSar: 120000,
      approved: false,
    };
    setOrders((prev) => [nextOrder, ...prev]);
  };

  const handleOrderSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!requestText.trim()) return;
    pushOrder(requestText, selectedMember);
    setRequestText("");
  };

  const handleApprove = (id: string) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === id ? { ...o, approved: true } : o))
    );
  };

  const handleCopy = (label: string, val: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(val).catch(() => {});
    }
    setCopiedKey(label);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleContactSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!contactForm.fullName.trim() || !contactForm.phone.trim()) return;
    setContactSent(true);
    pushOrder(
      `طلب تواصل من ${contactForm.fullName} (${contactForm.phone}) بخصوص: ${contactForm.serviceType}`,
      "عبدالعزيز"
    );
    setContactForm({
      fullName: "",
      phone: "",
      serviceType: "تعهيد كوادر فنية وعازفين ومهندسي صوت لحفل زواج",
      notes: "",
    });
  };

  return (
    <div dir="rtl" className="min-h-screen bg-[#F6F7F9] text-[#0D151E]">
      <header className="sticky top-0 z-30 border-b border-slate-200/90 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-3.5">
          <button
            type="button"
            onClick={() => setActiveTab("home")}
            className="text-right"
          >
            <BrandLogo />
          </button>

          <nav className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setActiveTab("home")}
              className={`rounded-xl px-3.5 py-2 text-xs font-extrabold transition ${
                activeTab === "home"
                  ? "bg-[#0D151E] text-white"
                  : "text-slate-700 hover:bg-slate-100"
              }`}
            >
              الرئيسية
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("about")}
              className={`rounded-xl px-3.5 py-2 text-xs font-extrabold transition ${
                activeTab === "about"
                  ? "bg-[#0D151E] text-white"
                  : "text-slate-700 hover:bg-slate-100"
              }`}
            >
              عن المؤسسة والترخيص
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("services")}
              className={`rounded-xl px-3.5 py-2 text-xs font-extrabold transition ${
                activeTab === "services"
                  ? "bg-[#0D151E] text-white"
                  : "text-slate-700 hover:bg-slate-100"
              }`}
            >
              الأنشطة والفريق
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("contact")}
              className={`rounded-xl px-3.5 py-2 text-xs font-extrabold transition ${
                activeTab === "contact"
                  ? "bg-[#0D151E] text-white"
                  : "text-slate-700 hover:bg-slate-100"
              }`}
            >
              اتصل بنا
            </button>
            <Link
              href="/office"
              className="mr-1 inline-flex items-center gap-1.5 rounded-xl bg-[#E91E63] px-4 py-2 text-xs font-black text-white shadow-sm transition hover:opacity-95"
            >
              <span>المكتب التفاعلي</span>
              <span aria-hidden="true">←</span>
            </Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-12 px-6 py-10">
        {activeTab === "home" && (
          <>
            <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
              <div className="grid gap-8 p-8 lg:grid-cols-12 lg:items-center lg:p-10">
                <div className="space-y-5 lg:col-span-7">
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#E91E63]/25 bg-[#E91E63]/10 px-3.5 py-1 text-xs font-extrabold text-[#E91E63]">
                    <span>
                      ترخيص الهيئة العامة للترفيه رقم {LICENSE_INFO.licenseNumber}
                    </span>
                  </div>

                  <h1 className="text-3xl font-black leading-tight text-[#0D151E] sm:text-5xl">
                    {LICENSE_INFO.entityName}
                  </h1>

                  <p className="text-base font-bold text-[#0D151E]/85">
                    إدارة وتطوير المواهب الفنية والترفيهية وتعهيد الكوادر
                    الفنية والعازفين ومهندسي الصوت للمناسبات وحفلات الزواج
                  </p>

                  <p className="text-sm leading-relaxed text-slate-600">
                    {LICENSE_INFO.scopeSummary}
                  </p>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => setActiveTab("about")}
                      className="rounded-xl bg-[#0D151E] px-5 py-3 text-xs font-black text-white hover:bg-[#192636]"
                    >
                      الاطلاع على بيانات الترخيص
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab("contact")}
                      className="rounded-xl bg-[#E91E63] px-5 py-3 text-xs font-black text-white hover:opacity-95"
                    >
                      اتصل بنا وطلب عرض
                    </button>
                    <Link
                      href="/office"
                      className="rounded-xl border border-slate-300 bg-slate-50 px-5 py-3 text-xs font-extrabold text-[#0D151E] hover:bg-slate-100"
                    >
                      دخول المكتب التفاعلي
                    </Link>
                  </div>
                </div>

                <div className="rounded-3xl border border-slate-200 bg-[#0D151E] p-6 text-white lg:col-span-5">
                  <div className="flex items-center justify-between border-b border-white/10 pb-4">
                    <span className="text-xs font-bold text-[#E91E63]">
                      بطاقة الاعتماد والترخيص
                    </span>
                    <span className="rounded-md bg-white/10 px-2.5 py-0.5 font-mono text-[11px] text-white">
                      GEA • {LICENSE_INFO.licenseNumber}
                    </span>
                  </div>

                  <dl className="mt-4 space-y-2.5 text-xs">
                    <div className="flex justify-between gap-2">
                      <dt className="text-slate-400">الكيان المرخص:</dt>
                      <dd className="font-bold text-white">
                        {LICENSE_INFO.entityName}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-slate-400">السجل التجاري:</dt>
                      <dd className="font-mono font-bold text-white">
                        {LICENSE_INFO.crNumber}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-slate-400">الرقم الموحد:</dt>
                      <dd className="font-mono font-bold text-white">
                        {LICENSE_INFO.unifiedNumber}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-slate-400">الصلاحية:</dt>
                      <dd className="font-mono font-bold text-emerald-400">
                        {LICENSE_INFO.issueDate} - {LICENSE_INFO.expiryDate}
                      </dd>
                    </div>
                    <div className="pt-1">
                      <dt className="text-slate-400">العنوان:</dt>
                      <dd className="mt-0.5 font-semibold text-slate-100">
                        {LICENSE_INFO.address}
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>
            </section>

            <section className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="text-xs font-extrabold text-[#E91E63]">
                    معرض المشاهد والصور التفاعلية
                  </span>
                  <h2 className="mt-1 text-xl font-black text-[#0D151E]">
                    استعراض المسارات الفنية والتشغيلية
                  </h2>
                </div>

                <div className="flex flex-wrap gap-2">
                  {VISUAL_SCENES.map((scene) => {
                    const active = scene.id === currentScene.id;
                    return (
                      <button
                        key={scene.id}
                        type="button"
                        onClick={() => setActiveSceneId(scene.id)}
                        className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-extrabold transition ${
                          active
                            ? "bg-[#0D151E] text-white"
                            : "border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                        }`}
                      >
                        <TrackIcon track={scene.id} />
                        <span>{scene.id}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-center">
                <div
                  className={`relative flex min-h-[250px] flex-col justify-between overflow-hidden rounded-3xl bg-gradient-to-br ${currentScene.accentBg} p-6 text-white lg:col-span-7`}
                >
                  <div className="flex items-center justify-between">
                    <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-bold text-white">
                      {currentScene.id}
                    </span>
                    <span className="rounded-full bg-[#E91E63] px-3 py-1 font-mono text-[11px] font-extrabold text-white">
                      WISSAM VISUAL
                    </span>
                  </div>

                  <div className="my-6">
                    <h3 className="text-2xl font-black leading-snug text-white">
                      {currentScene.title}
                    </h3>
                    <p className="mt-1 text-xs font-semibold text-pink-200">
                      {currentScene.subtitle}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/15 pt-3 text-xs">
                    <span className="text-slate-300">
                      {currentScene.metricLabel}:
                    </span>
                    <span className="font-bold text-white">
                      {currentScene.metricValue}
                    </span>
                  </div>
                </div>

                <div className="space-y-4 rounded-3xl border border-slate-200 bg-slate-50 p-6 lg:col-span-5">
                  <div className="flex items-center gap-2.5">
                    <TrackIcon track={currentScene.id} />
                    <h3 className="text-base font-black text-[#0D151E]">
                      تفاصيل المشهد المختار
                    </h3>
                  </div>

                  <p className="text-xs leading-relaxed text-slate-600">
                    {currentScene.caption}
                  </p>

                  <div className="flex flex-wrap gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedFilter(currentScene.id);
                        setActiveTab("services");
                      }}
                      className="rounded-xl bg-[#0D151E] px-4 py-2 text-xs font-bold text-white hover:bg-[#192636]"
                    >
                      عرض الأنشطة المرتبطة
                    </button>
                    <Link
                      href="/office"
                      className="rounded-xl bg-[#E91E63] px-4 py-2 text-xs font-bold text-white hover:opacity-95"
                    >
                      مشاهدة الفريق في المقر
                    </Link>
                  </div>
                </div>
              </div>
            </section>

            <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-2xl border border-slate-200 bg-white p-5">
                <p className="text-xs text-slate-500">قيمة الأعمال المعتمدة</p>
                <p className="mt-1 font-mono text-xl font-black text-[#0D151E]">
                  {approvedTotalSar.toLocaleString("ar-SA")} ر.س
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-5">
                <p className="text-xs text-slate-500">رقم الترخيص (GEA)</p>
                <p className="mt-1 font-mono text-xl font-black text-[#E91E63]">
                  {LICENSE_INFO.licenseNumber}
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleCopy("phone", LICENSE_INFO.phone)}
                className="rounded-2xl border border-slate-200 bg-white p-5 text-right hover:border-[#E91E63]"
              >
                <p className="text-xs text-slate-500">
                  رقم التواصل ({copiedKey === "phone" ? "تم النسخ" : "نسخ"})
                </p>
                <p
                  dir="ltr"
                  className="mt-1 font-mono text-base font-black text-[#0D151E]"
                >
                  {LICENSE_INFO.phone}
                </p>
              </button>
              <button
                type="button"
                onClick={() => handleCopy("email", LICENSE_INFO.email)}
                className="rounded-2xl border border-slate-200 bg-white p-5 text-right hover:border-[#E91E63]"
              >
                <p className="text-xs text-slate-500">
                  البريد الإلكتروني ({copiedKey === "email" ? "تم النسخ" : "نسخ"})
                </p>
                <p className="mt-1 truncate font-mono text-sm font-black text-[#0D151E]">
                  {LICENSE_INFO.email}
                </p>
              </button>
            </section>
          </>
        )}

        {activeTab === "about" && (
          <section className="space-y-6 rounded-3xl border border-slate-200 bg-white p-8">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-5">
              <div>
                <span className="text-xs font-extrabold text-[#E91E63]">
                  صفحة تعريفية بالمؤسسة والترخيص
                </span>
                <h1 className="mt-1 text-2xl font-black text-[#0D151E] sm:text-3xl">
                  عن {LICENSE_INFO.entityName}
                </h1>
              </div>
              <span className="rounded-xl bg-[#0D151E] px-4 py-2 font-mono text-xs font-bold text-white">
                ترخيص #{LICENSE_INFO.licenseNumber}
              </span>
            </div>

            <p className="text-sm leading-relaxed text-slate-700">
              {LICENSE_INFO.scopeSummary}
            </p>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs text-slate-500">الاسم التجاري</p>
                <p className="mt-1 text-sm font-black text-[#0D151E]">
                  {LICENSE_INFO.entityName}
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs text-slate-500">الجهة المرخصة</p>
                <p className="mt-1 text-sm font-black text-[#0D151E]">
                  {LICENSE_INFO.authority}
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs text-slate-500">نوع الترخيص</p>
                <p className="mt-1 text-sm font-black text-[#0D151E]">
                  {LICENSE_INFO.licenseTitle}
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs text-slate-500">رقم السجل التجاري</p>
                <p className="mt-1 font-mono text-sm font-black text-[#0D151E]">
                  {LICENSE_INFO.crNumber}
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs text-slate-500">الرقم الموحد</p>
                <p className="mt-1 font-mono text-sm font-black text-[#0D151E]">
                  {LICENSE_INFO.unifiedNumber}
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs text-slate-500">تاريخ الإصدار والانتهاء</p>
                <p className="mt-1 font-mono text-sm font-black text-[#0D151E]">
                  {LICENSE_INFO.issueDate} - {LICENSE_INFO.expiryDate}
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-xs">
              <span className="font-bold text-[#0D151E]">عنوان النشاط: </span>
              <span className="text-slate-700">{LICENSE_INFO.address}</span>
            </div>

            <div className="rounded-2xl border border-[#E91E63]/30 bg-[#E91E63]/5 p-4 text-xs font-bold text-[#0D151E]">
              {LICENSE_INFO.disclaimer}
            </div>
          </section>
        )}

        {activeTab === "services" && (
          <section className="space-y-8 rounded-3xl border border-slate-200 bg-white p-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="text-xs font-extrabold text-[#E91E63]">
                  الأنشطة المرخصة وفريق التنفيذ
                </span>
                <h1 className="mt-1 text-2xl font-black text-[#0D151E] sm:text-3xl">
                  الأنشطة الفنية وفريق العمل
                </h1>
              </div>

              <input
                type="text"
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                placeholder="ابحث في الأنشطة..."
                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-2 text-xs text-[#0D151E] focus:border-[#0D151E] focus:outline-none sm:w-64"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {FILTERS.map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setSelectedFilter(f)}
                  className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-bold ${
                    selectedFilter === f
                      ? "bg-[#0D151E] text-white"
                      : "border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  {f !== "الكل" && <TrackIcon track={f} />}
                  <span>{f}</span>
                </button>
              ))}
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {filteredServices.map((srv) => (
                <div
                  key={srv.code}
                  className="rounded-2xl border border-slate-200 bg-slate-50 p-5"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="rounded-md bg-[#0D151E] px-2.5 py-0.5 font-mono font-bold text-white">
                      {srv.code}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-semibold text-[#E91E63]">
                      <TrackIcon track={srv.track} />
                      <span>{srv.track}</span>
                    </span>
                  </div>
                  <h2 className="mt-3 text-base font-black text-[#0D151E]">
                    {srv.title}
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    {srv.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="border-t border-slate-200 pt-6">
              <h2 className="text-xl font-black text-[#0D151E]">
                فريق العمل والأفكار العملية
              </h2>
              <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {TEAM_MEMBERS.map((member) => (
                  <div
                    key={member.id}
                    className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50 p-5"
                  >
                    <div>
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0D151E] text-sm font-black text-white">
                          {member.badge}
                        </div>
                        <div>
                          <h3 className="text-sm font-black text-[#0D151E]">
                            {member.name}
                          </h3>
                          <p className="text-xs font-semibold text-[#E91E63]">
                            {member.role}
                          </p>
                        </div>
                      </div>
                      <p className="mt-3 text-xs text-slate-600">
                        {member.focus}
                      </p>
                      <div className="mt-3 rounded-xl border border-slate-200 bg-white p-3 text-xs text-slate-700">
                        {member.sampleOutput}
                      </div>
                    </div>

                    <div className="mt-4 flex items-center justify-between gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedMember(member.name);
                          pushOrder(member.quickAsk, member.name);
                        }}
                        className="rounded-xl bg-[#0D151E] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#192636]"
                      >
                        اطلب فكرة منه
                      </button>
                      <Link
                        href="/office"
                        className="rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-[#0D151E] hover:bg-slate-100"
                      >
                        في المقر
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {activeTab === "contact" && (
          <section className="grid gap-6 rounded-3xl border border-slate-200 bg-white p-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <span className="text-xs font-extrabold text-[#E91E63]">
                تواصل مباشر مع المؤسسة
              </span>
              <h1 className="text-2xl font-black text-[#0D151E]">اتصل بنا</h1>
              <p className="text-xs leading-relaxed text-slate-600">
                للتواصل مع {LICENSE_INFO.entityName} بخصوص تعهيد الكوادر
                الفنية والعازفين ومهندسي الصوت أو تطوير المواهب الفنية وفق
                أنظمة الترخيص.
              </p>

              <div className="space-y-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-xs">
                <div>
                  <span className="block text-slate-500">العنوان</span>
                  <span className="font-bold text-[#0D151E]">
                    {LICENSE_INFO.address}
                  </span>
                </div>
                <div>
                  <span className="block text-slate-500">الجوال</span>
                  <span
                    dir="ltr"
                    className="font-mono font-bold text-[#0D151E]"
                  >
                    {LICENSE_INFO.phone}
                  </span>
                </div>
                <div>
                  <span className="block text-slate-500">البريد الإلكتروني</span>
                  <span className="font-mono font-bold text-[#0D151E]">
                    {LICENSE_INFO.email}
                  </span>
                </div>
                <div>
                  <span className="block text-slate-500">
                    الهيئة العامة للترفيه
                  </span>
                  <span className="font-mono font-bold text-[#0D151E]">
                    {LICENSE_INFO.geaSite} • {LICENSE_INFO.geaHotline}
                  </span>
                </div>
              </div>
            </div>

            <form
              onSubmit={handleContactSubmit}
              className="space-y-4 rounded-2xl border border-slate-200 bg-slate-50 p-6 lg:col-span-7"
            >
              <h2 className="text-base font-black text-[#0D151E]">
                نموذج طلب خدمة أو استفسار
              </h2>

              {contactSent && (
                <div className="rounded-xl border border-emerald-300 bg-emerald-50 p-3 text-xs font-bold text-emerald-800">
                  تم استلام طلبك وتسجيله في سجل المتابعة بنجاح.
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-[#0D151E]">
                  الاسم الكامل
                </label>
                <input
                  type="text"
                  required
                  value={contactForm.fullName}
                  onChange={(e) =>
                    setContactForm({ ...contactForm, fullName: e.target.value })
                  }
                  placeholder="اكتب اسمك الكامل"
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-xs text-[#0D151E] focus:border-[#0D151E] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0D151E]">
                  رقم الجوال
                </label>
                <input
                  type="text"
                  required
                  value={contactForm.phone}
                  onChange={(e) =>
                    setContactForm({ ...contactForm, phone: e.target.value })
                  }
                  placeholder="05xxxxxxxx"
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-xs text-[#0D151E] focus:border-[#0D151E] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0D151E]">
                  نوع الطلب
                </label>
                <select
                  value={contactForm.serviceType}
                  onChange={(e) =>
                    setContactForm({
                      ...contactForm,
                      serviceType: e.target.value,
                    })
                  }
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-xs font-bold text-[#0D151E] focus:border-[#0D151E] focus:outline-none"
                >
                  <option value="تعهيد كوادر فنية وعازفين ومهندسي صوت لحفل زواج">
                    تعهيد كوادر فنية وعازفين ومهندسي صوت لحفل زواج
                  </option>
                  <option value="إدارة وتطوير مواهب فنية">
                    إدارة وتطوير مواهب فنية
                  </option>
                  <option value="استفسار عن التعاقد والترخيص">
                    استفسار عن التعاقد والترخيص
                  </option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0D151E]">
                  تفاصيل إضافية
                </label>
                <textarea
                  rows={3}
                  value={contactForm.notes}
                  onChange={(e) =>
                    setContactForm({ ...contactForm, notes: e.target.value })
                  }
                  placeholder="اذكر التاريخ أو المدينة أو تفاصيل الطلب..."
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-xs text-[#0D151E] focus:border-[#0D151E] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="rounded-xl bg-[#E91E63] px-6 py-3 text-xs font-black text-white hover:opacity-95"
              >
                إرسال الطلب
              </button>
            </form>
          </section>
        )}

        <section className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
          <h2 className="text-xl font-black text-[#0D151E]">
            سجل الأفكار والطلبات والاعتماد
          </h2>
          <p className="mt-1 text-xs text-slate-600">
            اختر عضو الفريق واكتب طلبك لتوليد مخرج عملي واعتماده.
          </p>

          <form
            onSubmit={handleOrderSubmit}
            className="mt-4 flex flex-col gap-3 sm:flex-row"
          >
            <select
              value={selectedMember}
              onChange={(e) => setSelectedMember(e.target.value)}
              className="rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-xs font-bold text-[#0D151E] focus:border-[#0D151E] focus:outline-none sm:w-52"
            >
              {TEAM_MEMBERS.map((m) => (
                <option key={m.id} value={m.name}>
                  {m.name} - {m.role}
                </option>
              ))}
            </select>

            <input
              type="text"
              value={requestText}
              onChange={(e) => setRequestText(e.target.value)}
              placeholder="اكتب الفكرة أو المهمة المطلوبة..."
              className="flex-1 rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-xs text-[#0D151E] focus:border-[#0D151E] focus:outline-none"
            />

            <button
              type="submit"
              className="rounded-xl bg-[#0D151E] px-6 py-3 text-xs font-black text-white hover:bg-[#192636]"
            >
              إرسال
            </button>
          </form>

          <div className="mt-5 space-y-3">
            {orders.map((ord) => (
              <div
                key={ord.id}
                className="flex flex-col justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:flex-row sm:items-center"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="font-black text-[#E91E63]">
                      {ord.owner}
                    </span>
                    <span className="text-slate-400">•</span>
                    <span className="text-slate-600">{ord.track}</span>
                    <span className="text-slate-400">•</span>
                    <span className="font-mono font-bold text-[#0D151E]">
                      {ord.valueSar.toLocaleString("ar-SA")} ر.س
                    </span>
                  </div>
                  <p className="text-sm font-extrabold text-[#0D151E]">
                    {ord.title}
                  </p>
                  <p className="text-xs text-slate-600">{ord.output}</p>
                </div>

                {ord.approved ? (
                  <span className="rounded-xl border border-emerald-300 bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-800">
                    معتمد
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleApprove(ord.id)}
                    className="rounded-xl bg-[#E91E63] px-4 py-2 text-xs font-black text-white hover:opacity-95"
                  >
                    اعتماد
                  </button>
                )}
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-[#0D151E] py-10 text-xs text-slate-300">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-6 sm:flex-row sm:items-center">
          <div className="space-y-1.5">
            <BrandLogo lightText />
            <p className="text-slate-400">{LICENSE_INFO.address}</p>
            <p className="font-mono text-[11px] text-slate-400">
              ترخيص: {LICENSE_INFO.licenseNumber} • سجل تجاري:{" "}
              {LICENSE_INFO.crNumber} • رقم موحد: {LICENSE_INFO.unifiedNumber}
            </p>
          </div>

          <div className="space-y-1 text-left sm:text-right">
            <p dir="ltr" className="font-mono font-bold text-white">
              {LICENSE_INFO.phone}
            </p>
            <p className="font-mono text-[#E91E63]">{LICENSE_INFO.email}</p>
            <p className="text-[11px] text-slate-400">
              {LICENSE_INFO.disclaimer}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
