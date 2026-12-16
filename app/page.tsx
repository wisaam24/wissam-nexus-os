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
