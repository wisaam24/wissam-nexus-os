"use client";

import { useState } from "react";
import Link from "next/link";

type AgentDesk = {
  id: string;
  deskCode: string;
  name: string;
  role: string;
  department: string;
  sectorCode: string;
  status: "يعمل بتركيز" | "في اجتماع مع PM" | "متاح للأوامر" | "يراجع تقريراً";
  currentTask: string;
  efficiency: number;
  floorZone: string;
  avatarBadge: string;
  accent: string;
};

const officeDesks: AgentDesk[] = [
  {
    id: "ceo",
    deskCode: "EXEC-01",
    name: "مكتب المدير التنفيذي (وسام)",
    role: "Chief Executive Officer (CEO)",
    department: "الإدارة العليا",
    sectorCode: "ALL-44",
    status: "متاح للأوامر",
    currentTask: "الإشراف العام واعتماد القرارات الاستراتيجية للمؤسسة",
    efficiency: 100,
    floorZone: "الجناح التنفيذي",
    avatarBadge: "CEO",
    accent: "amber",
  },
  {
    id: "pm",
    deskCode: "DESK-01",
    name: "مدير المشاريع AI",
    role: "Autonomous Project Manager",
    department: "قسم الإدارة والعمليات",
    sectorCode: "620101",
    status: "يعمل بتركيز",
    currentTask: "تنسيق المهام بين الأقسام الأربعة ومتابعة خطة AI Office 1.0",
    efficiency: 99,
    floorZone: "منطقة القيادة",
    avatarBadge: "PM",
    accent: "emerald",
  },
  {
    id: "research",
    deskCode: "DESK-02",
    name: "الباحث ومحلل البيانات AI",
    role: "Market & Big Data Analyst",
    department: "قسم الأبحاث والبيانات",
    sectorCode: "631113",
    status: "يعمل بتركيز",
    currentTask: "تحليل فرص السوق في قطاعات الذكاء الاصطناعي وتكامل الأنظمة",
    efficiency: 97,
    floorZone: "جناح الذكاء والبيانات",
    avatarBadge: "RS",
    accent: "cyan",
  },
  {
    id: "tech",
    deskCode: "DESK-03",
    name: "مهندس الأنظمة والشبكات AI",
    role: "Systems, Cloud & Security Lead",
    department: "قسم التقنية والبنية التحتية",
    sectorCode: "432122 / 620214",
    status: "يراجع تقريراً",
    currentTask: "تجهيز مواصفات العقود الفنية للشبكات والأمن السيبراني والاستضافة",
    efficiency: 98,
    floorZone: "جناح الذكاء والبيانات",
    avatarBadge: "IT",
    accent: "blue",
  },
  {
    id: "marketing",
    deskCode: "DESK-04",
    name: "مدير التسويق والنمو AI",
    role: "Growth & Brand Strategist",
    department: "قسم التسويق والمبيعات",
    sectorCode: "465101 / 474130",
    status: "في اجتماع مع PM",
    currentTask: "بناء الهوية التجارية لقطاع التجزئة والجملة وتحديد قنوات الاستحواذ",
    efficiency: 95,
    floorZone: "جناح الإبداع والتسويق",
    avatarBadge: "MK",
    accent: "purple",
  },
  {
    id: "content",
    deskCode: "DESK-05",
    name: "مدير المحتوى والفنون AI",
    role: "Creative & Production Lead",
    department: "قسم المحتوى والإنتاج الفني",
    sectorCode: "591202 / 900014",
    status: "يعمل بتركيز",
    currentTask: "إعداد الملف التعريفي للمؤسسة وتصورات الإنتاج البصري والترفيهي",
    efficiency: 96,
    floorZone: "جناح الإبداع والتسويق",
    avatarBadge: "CR",
    accent: "pink",
  },
  {
    id: "finance",
    deskCode: "DESK-06",
    name: "المحاسب والمحلل المالي AI",
    role: "Corporate Financial Controller",
    department: "قسم المالية والحوكمة",
    sectorCode: "FIN-01",
    status: "يراجع تقريراً",
    currentTask: "مراجعة التسعير، هوامش الربح، والتدفقات المالية للأنشطة الـ 44",
    efficiency: 100,
    floorZone: "الجناح التنفيذي",
    avatarBadge: "FN",
    accent: "emerald",
  },
];

const liveFeed = [
  { time: "الآن", text: "مدير المشاريع AI يراجع توزيع مهام قطاع البرمجيات والذكاء الاصطناعي." },
  { time: "منذ 2د", text: "الباحث AI أتمّ فهرسة 44 نشاطاً تجارياً لمؤسسة وسام النغم القابضة." },
  { time: "منذ 5د", text: "المحاسب AI حدّث نموذج التكاليف التشغيلية لمشاريع البنية التحتية." },
  { time: "منذ 9د", text: "مدير المحتوى والفنون AI جهّز مسودة الهوية التعريفية للمؤسسة." },
];

export default function VirtualOfficePage() {
  const [selectedDesk, setSelectedDesk] = useState<AgentDesk>(officeDesks[1]);
  const [directMessage, setDirectMessage] = useState("");
  const [chatHistory, setChatHistory] = useState<
    Record<string, { sender: "CEO" | "AGENT"; text: string }[]>
  >({
    pm: [
      {
        sender: "AGENT",
        text: "أهلاً بك سيدي المدير التنفيذي في مقر مؤسسة وسام النغم القابضة. جميع المكاتب تعمل بكفاءة، ما التوجيه المباشر لمكتبي؟",
      },
    ],
  });

  const handleSendDirect = (e: React.FormEvent) => {
    e.preventDefault();
    if (!directMessage.trim()) return;

    const msg = directMessage.trim();
    const deskId = selectedDesk.id;

    const currentLog = chatHistory[deskId] || [];
    const reply = `تم استلام توجيهك في (${selectedDesk.department} - ${selectedDesk.deskCode}): "${msg}". سأباشر التنفيذ فوراً وأرفع لك المخرج للمراجعة.`;

    setChatHistory({
      ...chatHistory,
      [deskId]: [
        ...currentLog,
        { sender: "CEO", text: msg },
        { sender: "AGENT", text: reply },
      ],
    });
    setDirectMessage("");
  };

  const activeChat = chatHistory[selectedDesk.id] || [
    {
      sender: "AGENT",
      text: `مرحباً بك في ${selectedDesk.department}. أنا ${selectedDesk.name}، جاهز لاستلام مهامك المتعلقة بالنشاط (${selectedDesk.sectorCode}).`,
    },
  ];

  return (
    <div dir="rtl" className="min-h-screen bg-zinc-950 text-zinc-100">
      {/* شريط المقر العلوي */}
      <header className="border-b border-zinc-800 bg-zinc-900/80 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/15 font-mono text-xs font-bold text-emerald-400">
              HQ
            </div>
            <div>
              <h1 className="text-lg font-bold text-white">
                المقر الرقمي الحي — مؤسسة وسام النغم القابضة
              </h1>
              <p className="text-xs text-zinc-400">
                الطابق التنفيذي • 7 محطات عمل نشطة • البث التشغيلي المباشر
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs text-emerald-300 sm:inline-block">
              ● المكتب مفتوح الآن
            </span>
            <Link
              href="/"
              className="rounded-xl border border-zinc-700 bg-zinc-800 px-4 py-2 text-xs font-semibold text-white transition hover:bg-zinc-700"
            >
              العودة للوحة القيادة ←
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto grid max-w-7xl gap-6 px-6 py-8 lg:grid-cols-12">
        {/* مخطط الطابق والمكاتب (8 أعمدة) */}
        <section className="space-y-6 lg:col-span-8">
          {/* خريطة الطابق الهندسية */}
          <div className="relative overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900/60 p-6">
            {/* شبكة أرضية المكتب */}
            <div
              className="pointer-events-none absolute inset-0 opacity-15"
              style={{
                backgroundImage:
                  "radial-gradient(#10b981 1px, transparent 1px)",
                backgroundSize: "24px 24px",
              }}
            />

            <div className="relative z-10 mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800 pb-4">
              <div>
                <span className="font-mono text-xs text-emerald-400">
                  DIGITAL FLOORPLAN • LEVEL 01
                </span>
                <h2 className="text-base font-bold text-white">
                  مخطط المكاتب ومحطات الوكلاء المساعدين (اضغط على أي مكتب للدخول)
                </h2>
              </div>
              <span className="text-xs text-zinc-400">
                انقر على المكتب للتواصل المباشر مع الموظف
              </span>
            </div>

            {/* توزيع المكاتب داخل الطابق */}
            <div className="relative z-10 grid gap-4 sm:grid-cols-2">
              {officeDesks.map((desk) => {
                const isSelected = selectedDesk.id === desk.id;
                return (
                  <button
                    key={desk.id}
                    type="button"
                    onClick={() => setSelectedDesk(desk)}
                    className={`group relative rounded-2xl border p-4 text-right transition ${
                      isSelected
                        ? "border-emerald-400 bg-emerald-500/10 shadow-lg shadow-emerald-500/10"
                        : "border-zinc-800 bg-zinc-950/80 hover:border-zinc-700 hover:bg-zinc-900"
                    }`}
                  >
                    {/* رأس المكتب */}
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-md bg-zinc-800 px-2 py-0.5 font-mono text-[11px] text-zinc-300">
                        {desk.deskCode} • {desk.floorZone}
                      </span>
                      <span className="flex items-center gap-1.5 text-xs text-emerald-400">
                        <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                        {desk.status}
                      </span>
                    </div>

                    {/* صورة/أيقونة الموظف */}
                    <div className="mt-3 flex items-center gap-3">
                      <div
                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border font-mono text-sm font-bold ${
                          desk.id === "ceo"
                            ? "border-amber-400/40 bg-amber-500/15 text-amber-300"
                            : "border-emerald-500/30 bg-zinc-900 text-emerald-300"
                        }`}
                      >
                        {desk.avatarBadge}
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-white group-hover:text-emerald-300">
                          {desk.name}
                        </h3>
                        <p className="text-xs text-zinc-400">{desk.department}</p>
                      </div>
                    </div>

                    {/* المهمة الجارية على شاشة الموظف */}
                    <div className="mt-3 rounded-xl border border-zinc-800/80 bg-zinc-900/90 p-2.5">
                      <p className="line-clamp-2 text-xs leading-relaxed text-zinc-300">
                        <span className="text-zinc-500">على الشاشة الآن: </span>
                        {desk.currentTask}
                      </p>
                    </div>

                    {/* شريط الإنجاز */}
                    <div className="mt-3 flex items-center justify-between text-[11px] text-zinc-400">
                      <span>النشاط المرتبط: {desk.sectorCode}</span>
                      <span>الكفاءة: {desk.efficiency}%</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* شريط الحركة الحية في الممرات */}
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-5">
            <h3 className="mb-3 text-sm font-bold text-white">
              سجل الحركة المباشر داخل المقر (Live Activity Feed)
            </h3>
            <div className="space-y-2">
              {liveFeed.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between gap-3 rounded-xl bg-zinc-950/70 px-3.5 py-2 text-xs"
                >
                  <span className="text-zinc-300">{item.text}</span>
                  <span className="shrink-0 font-mono text-zinc-500">{item.time}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* لوحة المكتب المختار والمحادثة الفورية (4 أعمدة) */}
        <aside className="flex flex-col justify-between rounded-3xl border border-zinc-800 bg-zinc-900/70 p-5 lg:col-span-4">
          <div>
            <div className="border-b border-zinc-800 pb-4">
              <span className="font-mono text-xs text-emerald-400">
                ACTIVE WORKSTATION • {selectedDesk.deskCode}
              </span>
              <h2 className="mt-1 text-lg font-bold text-white">
                {selectedDesk.name}
              </h2>
              <p className="text-xs text-zinc-400">
                {selectedDesk.role} • {selectedDesk.department}
              </p>
            </div>

            {/* تفاصيل الحالة */}
            <div className="mt-4 space-y-2 rounded-2xl border border-zinc-800 bg-zinc-950/70 p-3.5 text-xs">
              <div className="flex justify-between">
                <span className="text-zinc-500">الحالة الحالية:</span>
                <span className="font-semibold text-emerald-400">
                  {selectedDesk.status}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500">الموقع في الطابق:</span>
                <span className="text-zinc-200">{selectedDesk.floorZone}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500">كود النشاط التجاري:</span>
                <span className="font-mono text-zinc-200">{selectedDesk.sectorCode}</span>
              </div>
            </div>

            {/* نافذة الحديث المباشر مع الموظف */}
            <div className="mt-4">
              <h3 className="mb-2 text-xs font-semibold text-zinc-400">
                اتصال داخلي مباشر (Intercom)
              </h3>
              <div className="h-64 space-y-2.5 overflow-y-auto rounded-2xl border border-zinc-800 bg-zinc-950 p-3">
                {activeChat.map((msg, i) => (
                  <div
                    key={i}
                    className={`rounded-xl p-2.5 text-xs leading-relaxed ${
                      msg.sender === "CEO"
                        ? "mr-6 bg-emerald-500/15 text-emerald-100 border border-emerald-500/30"
                        : "ml-6 bg-zinc-900 text-zinc-200 border border-zinc-800"
                    }`}
                  >
                    <span className="mb-1 block font-mono text-[10px] opacity-70">
                      {msg.sender === "CEO" ? "المدير التنفيذي (أنت)" : selectedDesk.name}
                    </span>
                    {msg.text}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* إرسال توجيه للموظف */}
          <form onSubmit={handleSendDirect} className="mt-4 space-y-2">
            <input
              type="text"
              value={directMessage}
              onChange={(e) => setDirectMessage(e.target.value)}
              placeholder={`اكتب توجيهاً مباشراً إلى ${selectedDesk.name}...`}
              className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 text-xs text-white placeholder-zinc-500 focus:border-emerald-500 focus:outline-none"
            />
            <button
              type="submit"
              className="w-full rounded-xl bg-emerald-500 py-2.5 text-xs font-bold text-zinc-950 transition hover:bg-emerald-400"
            >
              إرسال توجيه للمكتب
            </button>
          </form>
        </aside>
      </main>
    </div>
  );
}
