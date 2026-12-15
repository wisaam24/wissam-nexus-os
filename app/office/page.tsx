"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type AgentEntity = {
  id: string;
  name: string;
  role: string;
  department: string;
  badge: string;
  color: string;
  deskX: number; // النسبة المئوية على الخريطة من اليسار
  deskY: number; // النسبة المئوية على الخريطة من الأعلى
  x: number;
  y: number;
  activity: string;
  bubble: string;
  sectorCode: string;
};

const initialAgents: AgentEntity[] = [
  {
    id: "pm",
    name: "مدير المشاريع AI",
    role: "Project Manager",
    department: "الإدارة والعمليات",
    badge: "PM",
    color: "bg-emerald-500 text-zinc-950 border-emerald-300",
    deskX: 22,
    deskY: 26,
    x: 22,
    y: 26,
    activity: "ينسق المهام بين الأقسام",
    bubble: "أراجع خطة العمل...",
    sectorCode: "620101",
  },
  {
    id: "research",
    name: "الباحث AI",
    role: "Market & Data Analyst",
    department: "الأبحاث والبيانات",
    badge: "RS",
    color: "bg-cyan-400 text-zinc-950 border-cyan-200",
    deskX: 76,
    deskY: 26,
    x: 76,
    y: 26,
    activity: "يحلل بيانات السوق والمنافسين",
    bubble: "أفحص بيانات القطاع...",
    sectorCode: "631113",
  },
  {
    id: "marketing",
    name: "المسوق AI",
    role: "Growth & Marketing",
    department: "التسويق والمبيعات",
    badge: "MK",
    color: "bg-purple-400 text-zinc-950 border-purple-200",
    deskX: 22,
    deskY: 74,
    x: 22,
    y: 74,
    activity: "يجهز حملات الاستحواذ",
    bubble: "نجهز الحملة القادمة",
    sectorCode: "474130",
  },
  {
    id: "content",
    name: "كاتب المحتوى AI",
    role: "Creative & Content",
    department: "المحتوى والإنتاج",
    badge: "CT",
    color: "bg-pink-400 text-zinc-950 border-pink-200",
    deskX: 50,
    deskY: 76,
    x: 50,
    y: 76,
    activity: "يصيغ العروض والمحتوى الإبداعي",
    bubble: "أكتب العرض التعريفي",
    sectorCode: "591202",
  },
  {
    id: "finance",
    name: "المحاسب AI",
    role: "Financial Controller",
    department: "المالية والحوكمة",
    badge: "FN",
    color: "bg-amber-400 text-zinc-950 border-amber-200",
    deskX: 78,
    deskY: 74,
    x: 78,
    y: 74,
    activity: "يراجع التكاليف والتسعير",
    bubble: "الأرقام متوازنة 100%",
    sectorCode: "FIN-44",
  },
];

const zones = [
  { name: "مكتب المدير التنفيذي (CEO)", x: 50, y: 18, style: "border-amber-500/40 bg-amber-500/10 text-amber-300" },
  { name: "محطة إدارة المشاريع", x: 22, y: 26, style: "border-emerald-500/30 bg-zinc-900/90 text-emerald-300" },
  { name: "مختبر الأبحاث والـ AI", x: 76, y: 26, style: "border-cyan-500/30 bg-zinc-900/90 text-cyan-300" },
  { name: "طاولة الاجتماعات المركزية", x: 50, y: 50, style: "border-zinc-700 bg-zinc-800/80 text-zinc-200" },
  { name: "جناح التسويق والمبيعات", x: 22, y: 74, style: "border-purple-500/30 bg-zinc-900/90 text-purple-300" },
  { name: "استوديو المحتوى والفنون", x: 50, y: 76, style: "border-pink-500/30 bg-zinc-900/90 text-pink-300" },
  { name: "الإدارة المالية والمحاسبة", x: 78, y: 74, style: "border-amber-500/30 bg-zinc-900/90 text-amber-300" },
];

export default function LiveVirtualOffice() {
  const [agents, setAgents] = useState<AgentEntity[]>(initialAgents);
  const [selectedId, setSelectedId] = useState<string>("pm");
  const [isSimulating, setIsSimulating] = useState<boolean>(true);
  const [logs, setLogs] = useState<string[]>([
    "تم افتتاح مقر مؤسسة وسام النغم القابضة — جميع الوكلاء في مواقعهم.",
  ]);
  const [message, setMessage] = useState("");

  const selectedAgent = agents.find((a) => a.id === selectedId) || agents[0];

  // محاكاة حركة الموظفين الحية داخل المقر كل 3.5 ثوانٍ
  useEffect(() => {
    if (!isSimulating) return;

    const timer = setInterval(() => {
      setAgents((prev) => {
        const randomIndex = Math.floor(Math.random() * prev.length);
        return prev.map((agent, idx) => {
          if (idx !== randomIndex) return agent;

          const modes = [
            {
              x: agent.deskX,
              y: agent.deskY,
              activity: "يعمل على مكتبه الأساسي",
              bubble: "أنجز المهمة الحالية...",
            },
            {
              x: 46 + (idx % 3) * 4,
              y: 48 + (idx % 2) * 5,
              activity: "في نقاش سريع عند طاولة الاجتماعات",
              bubble: "ننسق الخطوة التالية!",
            },
            {
              x: 50 + (idx - 2) * 3,
              y: 26,
              activity: "قرب مكتب المدير التنفيذي CEO",
              bubble: "جاهز لاعتماد القرار",
            },
          ];

          const pick = modes[Math.floor(Math.random() * modes.length)];
          setLogs((old) => [
            `${agent.name}: ${pick.activity}`,
            ...old.slice(0, 5),
          ]);

          return {
            ...agent,
            x: pick.x,
            y: pick.y,
            activity: pick.activity,
            bubble: pick.bubble,
          };
        });
      });
    }, 3500);

    return () => clearInterval(timer);
  }, [isSimulating]);

  // استدعاء جميع الموظفين لطاولة الاجتماعات
  const callAllHandsMeeting = () => {
    setIsSimulating(false);
    setAgents((prev) =>
      prev.map((a, i) => ({
        ...a,
        x: 38 + i * 6,
        y: 50 + (i % 2 === 0 ? -4 : 4),
        activity: "في اجتماع طارئ مع المدير التنفيذي",
        bubble: "حاضر سيدي CEO!",
      }))
    );
    setLogs((old) => [
      "المدير التنفيذي (وسام) دعا جميع الوكلاء إلى طاولة الاجتماعات المركزية.",
      ...old.slice(0, 5),
    ]);
  };

  // إعادة الجميع لمكاتبهم
  const backToDesks = () => {
    setAgents((prev) =>
      prev.map((a) => ({
        ...a,
        x: a.deskX,
        y: a.deskY,
        activity: "عاد إلى مكتبه لمواصلة التنفيذ",
        bubble: "عدت للمكتب، جاري العمل",
      }))
    );
    setIsSimulating(true);
    setLogs((old) => [
      "عاد جميع الموظفين إلى مكاتبهم واستؤنفت الحركة التلقائية.",
      ...old.slice(0, 5),
    ]);
  };

  // إرسال أمر مباشر لموظف يتحرك نحوك
  const handleSendOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    const text = message.trim();

    setAgents((prev) =>
      prev.map((a) =>
        a.id === selectedAgent.id
          ? {
              ...a,
              x: 50,
              y: 25,
              activity: `ينفذ توجيه CEO: ${text}`,
              bubble: `تم الاستلام: "${text.slice(0, 22)}..."`,
            }
          : a
      )
    );

    setLogs((old) => [
      `توجيه مباشر إلى ${selectedAgent.name}: "${text}"`,
      ...old.slice(0, 5),
    ]);
    setMessage("");
  };

  return (
    <div dir="rtl" className="min-h-screen bg-zinc-950 text-zinc-100">
      {/* الشريط العلوي */}
      <header className="border-b border-zinc-800 bg-zinc-900/80 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-4">
          <div>
            <h1 className="text-lg font-bold text-white">
              المقر الرقمي التفاعلي — مؤسسة وسام النغم القابضة
            </h1>
            <p className="text-xs text-zinc-400">
              بث حي لحركة الموظفين والوكلاء المساعدين داخل المكتب • 0534999409
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={callAllHandsMeeting}
              className="rounded-xl bg-amber-400 px-3.5 py-2 text-xs font-bold text-zinc-950 transition hover:bg-amber-300"
            >
              اجتماع عاجل للجميع
            </button>
            <button
              onClick={backToDesks}
              className="rounded-xl border border-zinc-700 bg-zinc-800 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-zinc-700"
            >
              عودة للمكاتب
            </button>
            <Link
              href="/"
              className="rounded-xl bg-emerald-500 px-3.5 py-2 text-xs font-bold text-zinc-950 transition hover:bg-emerald-400"
            >
              لوحة التحكم ←
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto grid max-w-7xl gap-6 px-6 py-6 lg:grid-cols-12">
        {/* ساحة المكتب الحية (8 أعمدة) */}
        <section className="space-y-4 lg:col-span-8">
          <div className="relative h-[520px] w-full overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900/70 shadow-2xl">
            {/* أرضية هندسية للمكتب */}
            <div
              className="pointer-events-none absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  "linear-gradient(to right, #27272a 1px, transparent 1px), linear-gradient(to bottom, #27272a 1px, transparent 1px)",
                backgroundSize: "40px 40px",
              }}
            />

            {/* المكاتب والمناطق الثابتة */}
            {zones.map((zone) => (
              <div
                key={zone.name}
                style={{ left: `${zone.x}%`, top: `${zone.y}%` }}
                className={`-translate-x-1/2 -translate-y-1/2 absolute rounded-2xl border px-4 py-3 text-center shadow-md ${zone.style}`}
              >
                <span className="block text-[11px] font-bold">{zone.name}</span>
              </div>
            ))}

            {/* الموظفون المتحركون */}
            {agents.map((agent) => {
              const isSelected = agent.id === selectedAgent.id;
              return (
                <button
                  key={agent.id}
                  type="button"
                  onClick={() => setSelectedId(agent.id)}
                  style={{
                    left: `${agent.x}%`,
                    top: `${agent.y}%`,
                  }}
                  className="group absolute -translate-x-1/2 -translate-y-1/2 transition-all duration-1000 ease-in-out focus:outline-none"
                >
                  {/* فقاعة الكلام فوق الموظف */}
                  <div className="mb-1.5 whitespace-nowrap rounded-full border border-zinc-700 bg-zinc-950/95 px-2.5 py-0.5 text-[10px] text-zinc-200 shadow">
                    {agent.bubble}
                  </div>

                  {/* شخصية الموظف */}
                  <div
                    className={`mx-auto flex h-12 w-12 items-center justify-center rounded-full border-2 font-mono text-xs font-extrabold shadow-lg transition-transform group-hover:scale-110 ${
                      agent.color
                    } ${isSelected ? "ring-4 ring-white/40 scale-110" : ""}`}
                  >
                    {agent.badge}
                  </div>

                  {/* اسم الموظف */}
                  <span className="mt-1 block whitespace-nowrap rounded-md bg-zinc-950/90 px-2 py-0.5 text-[11px] font-bold text-white">
                    {agent.name}
                  </span>
                </button>
              );
            })}
          </div>

          {/* شريط حركة المكتب المباشر */}
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-4">
            <div className="mb-2 flex items-center justify-between">
              <h2 className="text-xs font-bold text-emerald-400">
                ● سجل الحركة المباشر داخل المقر
              </h2>
              <button
                onClick={() => setIsSimulating((s) => !s)}
                className="text-xs text-zinc-400 hover:text-white"
              >
                {isSimulating ? "إيقاف الحركة مؤقتاً" : "تشغيل الحركة التلقائية"}
              </button>
            </div>
            <div className="space-y-1.5">
              {logs.map((item, i) => (
                <p
                  key={i}
                  className="rounded-lg bg-zinc-950/70 px-3 py-1.5 text-xs text-zinc-300"
                >
                  {item}
                </p>
              ))}
            </div>
          </div>
        </section>

        {/* لوحة التحكم بالموظف المختار (4 أعمدة) */}
        <aside className="flex flex-col justify-between rounded-3xl border border-zinc-800 bg-zinc-900/70 p-5 lg:col-span-4">
          <div className="space-y-4">
            <div className="border-b border-zinc-800 pb-4">
              <span className="font-mono text-xs text-emerald-400">
                AGENT INSPECTOR
              </span>
              <h2 className="mt-1 text-lg font-bold text-white">
                {selectedAgent.name}
              </h2>
              <p className="text-xs text-zinc-400">
                {selectedAgent.role} • {selectedAgent.department}
              </p>
            </div>

            <div className="space-y-2 rounded-2xl border border-zinc-800 bg-zinc-950/70 p-4 text-xs">
              <p className="text-zinc-400">
                الحالة الآن:{" "}
                <span className="font-semibold text-emerald-400">
                  {selectedAgent.activity}
                </span>
              </p>
              <p className="text-zinc-400">
                النشاط المرتبط:{" "}
                <span className="font-mono text-zinc-200">
                  {selectedAgent.sectorCode}
                </span>
              </p>
            </div>

            {/* اختيار سريع لأي موظف */}
            <div>
              <p className="mb-2 text-xs text-zinc-400">اختر موظفاً لمتابعته:</p>
              <div className="flex flex-wrap gap-2">
                {agents.map((a) => (
                  <button
                    key={a.id}
                    onClick={() => setSelectedId(a.id)}
                    className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                      a.id === selectedAgent.id
                        ? "bg-emerald-500 text-zinc-950"
                        : "bg-zinc-950 text-zinc-300 border border-zinc-800 hover:border-zinc-700"
                    }`}
                  >
                    {a.name}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* توجيه مباشر للموظف */}
          <form onSubmit={handleSendOrder} className="mt-6 space-y-2.5">
            <label className="block text-xs font-semibold text-zinc-300">
              استدعاء وتوجيه {selectedAgent.name}:
            </label>
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="اكتب مهمتك وسيتحرك الموظف نحو مكتبك..."
              className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 text-xs text-white placeholder-zinc-500 focus:border-emerald-500 focus:outline-none"
            />
            <button
              type="submit"
              className="w-full rounded-xl bg-emerald-500 py-2.5 text-xs font-bold text-zinc-950 transition hover:bg-emerald-400"
            >
              إرسال التوجيه الفوري
            </button>
          </form>
        </aside>
      </main>
    </div>
  );
}
