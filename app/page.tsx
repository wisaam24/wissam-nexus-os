"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";

type TabKey = "home" | "about" | "services" | "contact";
type TrackKey =
  | "الكل"
  | "إدارة وتطوير المواهب"
  | "تعهيد المواهب والفرق"
  | "العازفون وهندسة الصوت";

type TeamMember = {
  id: string;
  name: string;
  role: string;
  track: Exclude<TrackKey, "الكل">;
  focus: string;
  output: string;
  quickPrompt: string;
  badge: string;
};

type ServiceCard = {
  code: string;
  title: string;
  track: Exclude<TrackKey, "الكل">;
  summary: string;
};

type OrderItem = {
  id: string;
  title: string;
  owner: string;
  track: string;
  result: string;
  valueSar: number;
  approved: boolean;
};

const COMPANY = {
  name: "مؤسسة وسام النغم القابضة",
  enName: "WISSAM",
  authority: "الهيئة العامة للترفيه - الإدارة العامة للتراخيص",
  licenseTitle: "ترخيص إدارة أعمال المواهب الفنية والترفيهية",
  licenseNo: "2411210206",
  crNo: "1128194627",
  unifiedNo: "7039471417",
  issuedAt: "2024/11/21",
  expiresAt: "2028/11/21",
  address: "الشيخ علي حمد الصالحي - حي الصالحية - عنيزة - القصيم - 3230",
  scope:
    "إدارة وتعهدات وتطوير المواهب الفنية والترفيهية والتنسيق مع الفنانين والموهوبين والفرق الموسيقية والأوركسترا والعازفين ومهندسي الصوت لتقديم عروضهم في المناسبات والفعاليات الخاصة والمرخصة وفق أنظمة الهيئة العامة للترفيه.",
  notice:
    "هذا الترخيص خاضع لجميع أنظمة الهيئة العامة للترفيه، ولا يخول حامله تنظيم الفعاليات والعروض الترفيهية.",
  phone: "0534999409",
  email: "info@wissam.sa",
  geaSite: "gea.gov.sa",
  geaPhone: "+966 800 128 2222",
};

const TEAM: TeamMember[] = [
  {
    id: "lena",
    name: "لينا",
    role: "صانعة أفكار تسويق المواهب والحفلات",
    track: "تعهيد المواهب والفرق",
    focus: "صياغة أفكار تسويقية ورسائل تعريفية لخدمات التعاقد وتطوير المواهب",
    output:
      "فكرة تسويقية: إبراز وضوح التعاقد وتوفير الكوادر الفنية والعازفين ومهندسي الصوت للمناسبات وحفلات الزواج، مع عرض مسارات تطوير المواهب.",
    quickPrompt:
      "أفكار تسويقية لتعريف العملاء بتوفير الكوادر الفنية والعازفين ومهندسي الصوت",
    badge: "ل",
  },
  {
    id: "abdullah",
    name: "عبدالله",
    role: "مسؤول إدارة وتطوير المواهب الفنية",
    track: "إدارة وتطوير المواهب",
    focus: "تقييم المواهب وصقل الأداء وتنظيم البروفات والمشاركات",
    output:
      "خطة تطوير: تقييم الأداء الفردي والجماعي، صقل المهارات، إجراء بروفات تنسيقية، وتجهيز الموهبة للمشاركات وفق الضوابط.",
    quickPrompt: "خطة إدارة وتطوير المواهب الفنية وتجهيزها للبروفات والمشاركات",
    badge: "ع",
  },
  {
    id: "abdulaziz",
    name: "عبدالعزيز",
    role: "مسؤول التعاقد وتعهيد المواهب",
    track: "تعهيد المواهب والفرق",
    focus: "إعداد عروض التعاقد مع العملاء وأهل الحفل وتوضيح نطاق التعهيد",
    output:
      "عرض تعاقد: تحديد الكوادر الفنية، العازفين، مهندسي الصوت، مدة المشاركة، المقابل المالي، وآلية تثبيت الموعد.",
    quickPrompt:
      "مسودة عرض تعاقد لتوفير الكوادر الفنية والعازفين ومهندسي الصوت",
    badge: "ز",
  },
  {
    id: "mohammed",
    name: "محمد",
    role: "كبير مهندسي الصوت",
    track: "العازفون وهندسة الصوت",
    focus: "ضبط التوزيع الصوتي وموازنة العازفين والمؤدين وفحص المعدات",
    output:
      "خطة الصوت: معاينة الموقع، توزيع السماعات، موازنة صوت المؤدين مع العازفين، وفحص الأجهزة قبل بدء المشاركة.",
    quickPrompt: "خطة هندسة الصوت وموازنة المؤدين والعازفين في مناسبة زواج",
    badge: "م",
  },
  {
    id: "khaled",
    name: "خالد",
    role: "منسق التشغيل والمواعيد الفنية",
    track: "العازفون وهندسة الصوت",
    focus: "تنسيق مواعيد وصول العازفين والفرق ومهندسي الصوت والالتزام بالجدول",
    output:
      "جدول تشغيل: وصول مهندسي الصوت والتركيب، وصول العازفين والفنانين، وتسلسل الفقرات الفنية بدقة وانضباط.",
    quickPrompt:
      "جدول تشغيل كامل لمشاركة الفرقة والعازفين ومهندسي الصوت",
    badge: "خ",
  },
  {
    id: "noura",
    name: "نورة",
    role: "مسؤولة العقود والالتزامات النظامية",
    track: "تعهيد المواهب والفرق",
    focus: "ضبط بنود العقود وحقوق الأطراف والالتزام بأنظمة الترخيص",
    output:
      "ضوابط التعاقد: توضيح المخرجات، التوقيت، متطلبات الموقع، وحفظ حقوق المؤسسة والعملاء والمواهب بوضوح.",
    quickPrompt: "أهم بنود التعاقد مع العملاء لضمان وضوح الالتزامات والمواعيد",
    badge: "ن",
  },
];

const SERVICES: ServiceCard[] = [
  {
    code: "ART-01",
    title: "إدارة وتطوير المواهب الفنية",
    track: "إدارة وتطوير المواهب",
    summary:
      "رعاية وتطوير المواهب الفنية والترفيهية، صقل الأداء، وتنسيق البروفات والمشاركات وفق أنظمة الهيئة العامة للترفيه.",
  },
  {
    code: "ART-02",
    title: "تعهيد المواهب والفرق الفنية للعملاء وأهل الحفل",
    track: "تعهيد المواهب والفرق",
    summary:
      "التعاقد المباشر لتوفير الكوادر الفنية والفرق الموسيقية والأوركسترا والمؤدين في المناسبات الخاصة والمرخصة.",
  },
  {
    code: "ART-03",
    title: "توفير العازفين وتنسيق الفقرات الفنية",
    track: "العازفون وهندسة الصوت",
    summary:
      "توفير العازفين والفرق الجماعية وتنسيق الوصلات الموسيقية والفنية بما يلائم طبيعة المناسبة.",
  },
  {
    code: "ART-04",
    title: "هندسة الصوت وتجهيز وموازنة المعدات",
    track: "العازفون وهندسة الصوت",
    summary:
      "توفير مهندسي الصوت لضبط التوزيع الصوتي، موازنة المستويات الصوتية، وفحص جاهزية المعدات.",
  },
];

const TRACK_TABS: TrackKey[] = [
  "الكل",
  "إدارة وتطوير المواهب",
  "تعهيد المواهب والفرق",
  "العازفون وهندسة الصوت",
];

function WissamEmblem({ inverted = false }: { inverted?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <svg
        width="42"
        height="38"
        viewBox="0 0 88 76"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="شعار وسام"
        className="shrink-0"
      >
        <path
          d="M8 10L27 64L44 16L61 64L80 10"
          stroke={inverted ? "#FFFFFF" : "#0D151E"}
          strokeWidth="6.5"
          strokeLinecap="square"
        />
        <path
          d="M21 10L34 46"
          stroke={inverted ? "#FFFFFF" : "#0D151E"}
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
          stroke={inverted ? "#FFFFFF" : "#0D151E"}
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
            inverted ? "text-white" : "text-[#0D151E]"
          }`}
        >
          {COMPANY.name}
        </span>
        <span className="block font-mono text-[10px] font-bold tracking-[0.22em] text-[#E91E63]">
          {COMPANY.enName}
        </span>
      </div>
    </div>
  );
}

export default function LuxuryCorporatePage() {
  const [activeTab, setActiveTab] = useState<TabKey>("home");
  const [selectedTrack, setSelectedTrack] = useState<TrackKey>("الكل");
  const [selectedMember, setSelectedMember] = useState<string>("لينا");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [promptInput, setPromptInput] = useState<string>("");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const [formState, setFormState] = useState({
    name: "",
    mobile: "",
    category: "تعهيد كوادر فنية وعازفين ومهندسي صوت",
    message: "",
  });
  const [submittedNotice, setSubmittedNotice] = useState<boolean>(false);

  const [orders, setOrders] = useState<OrderItem[]>([
    {
      id: "w-1",
      title:
        "أفكار تسويقية لتعريف العملاء بتوفير الكوادر الفنية والعازفين ومهندسي الصوت",
      owner: "لينا",
      track: "تعهيد المواهب والفرق",
      result:
        "رسائل واضحة تبرز التعاقد النظامي وتوفير العازفين ومهندسي الصوت وتطوير المواهب.",
      valueSar: 95000,
      approved: false,
    },
    {
      id: "w-2",
      title: "خطة إدارة وتطوير المواهب الفنية وتنسيق البروفات",
      owner: "عبدالله",
      track: "إدارة وتطوير المواهب",
      result:
        "تقييم المواهب، صقل الأداء، إجراء بروفات تنسيقية، وتجهيز المشاركات وفق الضوابط.",
      valueSar: 110000,
      approved: true,
    },
  ]);

  const filteredServices = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SERVICES.filter((s) => {
      const okTrack = selectedTrack === "الكل" || s.track === selectedTrack;
      const okSearch =
        !q ||
        s.title.toLowerCase().includes(q) ||
        s.summary.toLowerCase().includes(q) ||
        s.track.toLowerCase().includes(q);
      return okTrack && okSearch;
    });
  }, [selectedTrack, searchQuery]);

  const approvedTotal = useMemo(() => {
    return orders
      .filter((o) => o.approved)
      .reduce((acc, o) => acc + o.valueSar, 250000);
  }, [orders]);

  const createOrder = (text: string, ownerName: string) => {
    const clean = text.trim();
    if (!clean) return;
    const member = TEAM.find((m) => m.name === ownerName) || TEAM[0];
    const nextItem: OrderItem = {
      id: `ord-${Date.now()}`,
      title: clean,
      owner: member.name,
      track: member.track,
      result: `مخرج عملي من ${member.name} بخصوص (${clean}): إعداد خطة واضحة للتنفيذ ضمن نطاق الترخيص وجاهزة للاعتماد.`,
      valueSar: 120000,
      approved: false,
    };
    setOrders((prev) => [nextItem, ...prev]);
  };

  const handleOrderForm = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!promptInput.trim()) return;
    createOrder(promptInput, selectedMember);
    setPromptInput("");
  };

  const handleApproveOrder = (id: string) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === id ? { ...o, approved: true } : o))
    );
  };

  const copyValue = (key: string, val: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(val).catch(() => {});
    }
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleContactForm = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.mobile.trim()) return;
    setSubmittedNotice(true);
    createOrder(
      `طلب تواصل من ${formState.name} (${formState.mobile}) — ${formState.category}`,
      "عبدالعزيز"
    );
    setFormState({
      name: "",
      mobile: "",
      category: "تعهيد كوادر فنية وعازفين ومهندسي صوت",
      message: "",
    });
  };

  return (
    <div dir="rtl" className="min-h-screen bg-[#F5F6F8] text-[#0D151E]">
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-4">
          <button
            type="button"
            onClick={() => setActiveTab("home")}
            className="text-right"
          >
            <WissamEmblem />
          </button>

          <nav className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setActiveTab("home")}
              className={`rounded-xl px-4 py-2 text-xs font-extrabold transition ${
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
              className={`rounded-xl px-4 py-2 text-xs font-extrabold transition ${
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
              className={`rounded-xl px-4 py-2 text-xs font-extrabold transition ${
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
              className={`rounded-xl px-4 py-2 text-xs font-extrabold transition ${
                activeTab === "contact"
                  ? "bg-[#0D151E] text-white"
                  : "text-slate-700 hover:bg-slate-100"
              }`}
            >
              اتصل بنا
            </button>
            <Link
              href="/office"
              title="مقر العمل الداخلي لفريق التشغيل والاعتمادات"
              className="mr-1 inline-flex items-center gap-1.5 rounded-xl border border-[#E91E63]/30 bg-[#E91E63]/10 px-3.5 py-2 text-xs font-black text-[#E91E63] transition hover:bg-[#E91E63] hover:text-white"
            >
              <span>المكتب الداخلي</span>
              <span aria-hidden="true">←</span>
            </Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-10 px-6 py-10">
        {activeTab === "home" && (
          <>
            <section className="overflow-hidden rounded-[28px] border border-slate-200 bg-[#0D151E] text-white shadow-lg">
              <div className="grid gap-8 p-8 lg:grid-cols-12 lg:items-center lg:p-12">
                <div className="space-y-5 lg:col-span-7">
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#E91E63]/40 bg-[#E91E63]/15 px-4 py-1 text-xs font-extrabold text-pink-200">
                    <span>ترخيص الهيئة العامة للترفيه رقم {COMPANY.licenseNo}</span>
                  </div>

                  <h1 className="text-3xl font-black leading-tight text-white sm:text-5xl">
                    {COMPANY.name}
                  </h1>

                  <p className="text-base font-bold text-slate-200">
                    منظومة مؤسسية لإدارة وتطوير المواهب الفنية والترفيهية
                    وتعهيد الكوادر والعازفين ومهندسي الصوت للمناسبات وحفلات
                    الزواج
                  </p>

                  <p className="text-sm leading-relaxed text-slate-300">
                    {COMPANY.scope}
                  </p>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setActiveTab("services")}
                      className="rounded-xl bg-[#E91E63] px-6 py-3 text-xs font-black text-white transition hover:opacity-95"
                    >
                      استعراض الأنشطة والفريق
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab("about")}
                      className="rounded-xl border border-white/20 bg-white/10 px-6 py-3 text-xs font-bold text-white transition hover:bg-white/15"
                    >
                      بيانات الترخيص الرسمي
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab("contact")}
                      className="rounded-xl border border-white/15 px-5 py-3 text-xs font-bold text-slate-200 transition hover:bg-white/5"
                    >
                      اتصل بنا
                    </button>
                  </div>
                </div>

                <div className="rounded-3xl border border-white/15 bg-white/5 p-6 backdrop-blur lg:col-span-5">
                  <div className="flex items-center justify-between border-b border-white/10 pb-4">
                    <span className="text-xs font-extrabold text-[#E91E63]">
                      السجل والترخيص المعتمد
                    </span>
                    <span className="rounded-md bg-white/10 px-2.5 py-0.5 font-mono text-[11px] text-white">
                      GEA • {COMPANY.licenseNo}
                    </span>
                  </div>

                  <dl className="mt-4 space-y-2.5 text-xs">
                    <div className="flex justify-between gap-2">
                      <dt className="text-slate-400">الاسم التجاري:</dt>
                      <dd className="font-bold text-white">{COMPANY.name}</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-slate-400">السجل التجاري:</dt>
                      <dd className="font-mono font-bold text-white">
                        {COMPANY.crNo}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-slate-400">الرقم الموحد:</dt>
                      <dd className="font-mono font-bold text-white">
                        {COMPANY.unifiedNo}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-slate-400">فترة الترخيص:</dt>
                      <dd className="font-mono font-bold text-emerald-400">
                        {COMPANY.issuedAt} - {COMPANY.expiresAt}
                      </dd>
                    </div>
                    <div className="pt-1">
                      <dt className="text-slate-400">العنوان:</dt>
                      <dd className="mt-0.5 font-semibold text-slate-200">
                        {COMPANY.address}
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>
            </section>

            <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-2xl border border-slate-200 bg-white p-5">
                <p className="text-xs text-slate-500">قيمة الأعمال المعتمدة</p>
                <p className="mt-1 font-mono text-xl font-black text-[#0D151E]">
                  {approvedTotal.toLocaleString("ar-SA")} ر.س
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-5">
                <p className="text-xs text-slate-500">رقم الترخيص (GEA)</p>
                <p className="mt-1 font-mono text-xl font-black text-[#E91E63]">
                  {COMPANY.licenseNo}
                </p>
              </div>
              <button
                type="button"
                onClick={() => copyValue("phone", COMPANY.phone)}
                className="rounded-2xl border border-slate-200 bg-white p-5 text-right transition hover:border-[#E91E63]"
              >
                <p className="text-xs text-slate-500">
                  رقم التواصل ({copiedKey === "phone" ? "تم النسخ" : "نسخ"})
                </p>
                <p
                  dir="ltr"
                  className="mt-1 font-mono text-base font-black text-[#0D151E]"
                >
                  {COMPANY.phone}
                </p>
              </button>
              <button
                type="button"
                onClick={() => copyValue("email", COMPANY.email)}
                className="rounded-2xl border border-slate-200 bg-white p-5 text-right transition hover:border-[#E91E63]"
              >
                <p className="text-xs text-slate-500">
                  البريد الإلكتروني ({copiedKey === "email" ? "تم النسخ" : "نسخ"})
                </p>
                <p className="mt-1 truncate font-mono text-sm font-black text-[#0D151E]">
                  {COMPANY.email}
                </p>
              </button>
            </section>

            <section className="flex flex-col justify-between gap-4 rounded-3xl border border-slate-200 bg-white p-6 sm:flex-row sm:items-center">
              <div className="space-y-1">
                <span className="text-xs font-extrabold text-[#E91E63]">
                  بيئة العمل الداخلية للفريق
                </span>
                <h2 className="text-lg font-black text-[#0D151E]">
                  المكتب التفاعلي لإدارة المهام والاعتمادات
                </h2>
                <p className="text-xs text-slate-600">
                  مخصص لفريق العمل والإدارة لمتابعة النقاشات، توزيع المهام،
                  واعتماد المخرجات؛ ويمكنك الدخول إليه لمعاينة سير العمل.
                </p>
              </div>
              <Link
                href="/office"
                className="shrink-0 rounded-xl bg-[#0D151E] px-5 py-3 text-xs font-black text-white transition hover:bg-[#192636]"
              >
                الدخول إلى المكتب الداخلي ←
              </Link>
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
                  عن {COMPANY.name}
                </h1>
              </div>
              <span className="rounded-xl bg-[#0D151E] px-4 py-2 font-mono text-xs font-bold text-white">
                ترخيص #{COMPANY.licenseNo}
              </span>
            </div>

            <p className="text-sm leading-relaxed text-slate-700">
              {COMPANY.scope}
            </p>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs text-slate-500">الاسم التجاري</p>
                <p className="mt-1 text-sm font-black text-[#0D151E]">
                  {COMPANY.name}
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs text-slate-500">الجهة المرخصة</p>
                <p className="mt-1 text-sm font-black text-[#0D151E]">
                  {COMPANY.authority}
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs text-slate-500">نوع الترخيص</p>
                <p className="mt-1 text-sm font-black text-[#0D151E]">
                  {COMPANY.licenseTitle}
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs text-slate-500">رقم السجل التجاري</p>
                <p className="mt-1 font-mono text-sm font-black text-[#0D151E]">
                  {COMPANY.crNo}
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs text-slate-500">الرقم الموحد</p>
                <p className="mt-1 font-mono text-sm font-black text-[#0D151E]">
                  {COMPANY.unifiedNo}
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs text-slate-500">تاريخ الإصدار والانتهاء</p>
                <p className="mt-1 font-mono text-sm font-black text-[#0D151E]">
                  {COMPANY.issuedAt} - {COMPANY.expiresAt}
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-xs">
              <span className="font-bold text-[#0D151E]">عنوان النشاط: </span>
              <span className="text-slate-700">{COMPANY.address}</span>
            </div>

            <div className="rounded-2xl border border-[#E91E63]/30 bg-[#E91E63]/5 p-4 text-xs font-bold text-[#0D151E]">
              {COMPANY.notice}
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
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ابحث في الأنشطة..."
                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-2 text-xs text-[#0D151E] focus:border-[#0D151E] focus:outline-none sm:w-64"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {TRACK_TABS.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setSelectedTrack(t)}
                  className={`rounded-xl px-3.5 py-2 text-xs font-bold ${
                    selectedTrack === t
                      ? "bg-[#0D151E] text-white"
                      : "border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  {t}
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
                    <span className="font-semibold text-[#E91E63]">
                      {srv.track}
                    </span>
                  </div>
                  <h2 className="mt-3 text-base font-black text-[#0D151E]">
                    {srv.title}
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    {srv.summary}
                  </p>
                </div>
              ))}
            </div>

            <div className="border-t border-slate-200 pt-6">
              <h2 className="text-xl font-black text-[#0D151E]">
                فريق العمل والأفكار العملية
              </h2>
              <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {TEAM.map((member) => (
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
                        {member.output}
                      </div>
                    </div>

                    <div className="mt-4 flex items-center justify-between gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedMember(member.name);
                          createOrder(member.quickPrompt, member.name);
                        }}
                        className="rounded-xl bg-[#0D151E] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#192636]"
                      >
                        اطلب فكرة منه
                      </button>
                      <Link
                        href="/office"
                        className="rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-[#0D151E] hover:bg-slate-100"
                      >
                        في المكتب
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
                للتواصل مع {COMPANY.name} بخصوص تعهيد الكوادر الفنية والعازفين
                ومهندسي الصوت أو تطوير المواهب الفنية وفق أنظمة الترخيص.
              </p>

              <div className="space-y-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-xs">
                <div>
                  <span className="block text-slate-500">العنوان</span>
                  <span className="font-bold text-[#0D151E]">
                    {COMPANY.address}
                  </span>
                </div>
                <div>
                  <span className="block text-slate-500">الجوال</span>
                  <span
                    dir="ltr"
                    className="font-mono font-bold text-[#0D151E]"
                  >
                    {COMPANY.phone}
                  </span>
                </div>
                <div>
                  <span className="block text-slate-500">البريد الإلكتروني</span>
                  <span className="font-mono font-bold text-[#0D151E]">
                    {COMPANY.email}
                  </span>
                </div>
                <div>
                  <span className="block text-slate-500">
                    الهيئة العامة للترفيه
                  </span>
                  <span className="font-mono font-bold text-[#0D151E]">
                    {COMPANY.geaSite} • {COMPANY.geaPhone}
                  </span>
                </div>
              </div>
            </div>

            <form
              onSubmit={handleContactForm}
              className="space-y-4 rounded-2xl border border-slate-200 bg-slate-50 p-6 lg:col-span-7"
            >
              <h2 className="text-base font-black text-[#0D151E]">
                نموذج طلب خدمة أو استفسار
              </h2>

              {submittedNotice && (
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
                  value={formState.name}
                  onChange={(e) =>
                    setFormState({ ...formState, name: e.target.value })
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
                  value={formState.mobile}
                  onChange={(e) =>
                    setFormState({ ...formState, mobile: e.target.value })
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
                  value={formState.category}
                  onChange={(e) =>
                    setFormState({ ...formState, category: e.target.value })
                  }
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-xs font-bold text-[#0D151E] focus:border-[#0D151E] focus:outline-none"
                >
                  <option value="تعهيد كوادر فنية وعازفين ومهندسي صوت">
                    تعهيد كوادر فنية وعازفين ومهندسي صوت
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
                  value={formState.message}
                  onChange={(e) =>
                    setFormState({ ...formState, message: e.target.value })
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
            onSubmit={handleOrderForm}
            className="mt-4 flex flex-col gap-3 sm:flex-row"
          >
            <select
              value={selectedMember}
              onChange={(e) => setSelectedMember(e.target.value)}
              className="rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-xs font-bold text-[#0D151E] focus:border-[#0D151E] focus:outline-none sm:w-52"
            >
              {TEAM.map((m) => (
                <option key={m.id} value={m.name}>
                  {m.name} - {m.role}
                </option>
              ))}
            </select>

            <input
              type="text"
              value={promptInput}
              onChange={(e) => setPromptInput(e.target.value)}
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
                  <p className="text-xs text-slate-600">{ord.result}</p>
                </div>

                {ord.approved ? (
                  <span className="rounded-xl border border-emerald-300 bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-800">
                    معتمد
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleApproveOrder(ord.id)}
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
            <WissamEmblem inverted />
            <p className="text-slate-400">{COMPANY.address}</p>
            <p className="font-mono text-[11px] text-slate-400">
              ترخيص: {COMPANY.licenseNo} • سجل تجاري: {COMPANY.crNo} • رقم
              موحد: {COMPANY.unifiedNo}
            </p>
          </div>

          <div className="space-y-1 text-left sm:text-right">
            <p dir="ltr" className="font-mono font-bold text-white">
              {COMPANY.phone}
            </p>
            <p className="font-mono text-[#E91E63]">{COMPANY.email}</p>
            <p className="text-[11px] text-slate-400">{COMPANY.notice}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
