"use client";

import { useState } from "react";

type Agent = {
  id: string;
  name: string;
  role: string;
  department: string;
  status: "نشط" | "يعمل الآن" | "في الانتظار";
  kpi: string;
  tasksCompleted: number;
  accuracy: string;
};

type TaskItem = {
  id: string;
  agentName: string;
  department: string;
  title: string;
  output: string;
  status: "بانتظار موافقة CEO" | "معتمد" | "قيد التنفيذ";
};

const initialAgents: Agent[] = [
  {
    id: "pm",
    name: "مدير المشاريع AI",
    role: "Project Manager",
    department: "قسم الإدارة",
    status: "نشط",
    kpi: "توزيع المهام والمتابعة",
    tasksCompleted: 14,
    accuracy: "99%",
  },
  {
    id: "research",
    name: "الباحث AI",
    role: "Market & Competitor Researcher",
    department: "قسم الأبحاث",
    status: "نشط",
    kpi: "تقارير السوق والمنافسين",
    tasksCompleted: 9,
    accuracy: "97%",
  },
  {
    id: "content",
    name: "كاتب المحتوى AI",
    role: "Content & Copywriter",
    department: "قسم المحتوى",
    status: "نشط",
    kpi: "الإعلانات والعروض والمقالات",
    tasksCompleted: 21,
    accuracy: "96%",
  },
  {
    id: "marketing",
    name: "المسوق AI",
    role: "Growth & Marketing Strategist",
    department: "قسم التسويق",
    status: "نشط",
    kpi: "الحملات واستراتيجيات النمو",
    tasksCompleted: 11,
    accuracy: "95%",
  },
  {
    id: "finance",
    name: "المحاسب AI",
    role: "Financial Analyst",
    department: "قسم المالية",
    status: "نشط",
    kpi: "التكاليف والأرباح والتقارير",
    tasksCompleted: 8,
    accuracy: "100%",
  },
];

export default function WissamNexusDashboard() {
  const [agents, setAgents] = useState<Agent[]>(initialAgents);
  const [goalInput, setGoalInput] = useState("");
  const [activeGoal, setActiveGoal] = useState(
    "AI Office 1.0 — تأسيس وتشغيل الشركة الرقمية ذاتية التشغيل"
  );
  const [tasks, setTasks] = useState<TaskItem[]>([
    {
      id: "t1",
      agentName: "مدير المشاريع AI",
      department: "قسم الإدارة",
      title: "إعداد خطة تشغيل المكتب الرقمي وتوزيع الصلاحيات",
      output:
        "تم تقسيم العمل على 5 أقسام رئيسية وربط جميع المخرجات بموافقة المدير التنفيذي (CEO).",
      status: "بانتظار موافقة CEO",
    },
    {
      id: "t2",
      agentName: "الباحث AI",
      department: "قسم الأبحاث",
      title: "حصر متطلبات السوق لأول نشاط تجاري",
      output:
        "جاهز لبدء تحليل المنافسين والجمهور المستهدف فور تحديد النشاط من قبل الـ CEO.",
      status: "قيد التنفيذ",
    },
  ]);

  const handleDispatchGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!goalInput.trim()) return;

    const newGoal = goalInput.trim();
    setActiveGoal(newGoal);

    const generatedTasks: TaskItem[] = [
      {
        id: `${Date.now()}-1`,
        agentName: "مدير المشاريع AI",
        department: "قسم الإدارة",
        title: `خطة تنفيذ: ${newGoal}`,
        output: `تم تقسيم الهدف "${newGoal}" إلى 4 مسارات عمل متوازية مع جدول تسليم مرحلي.`,
        status: "بانتظار موافقة CEO",
      },
      {
        id: `${Date.now()}-2`,
        agentName: "الباحث AI",
        department: "قسم الأبحاث",
        title: `دراسة السوق والمنافسين لـ: ${newGoal}`,
        output: `تم تجهيز إطار تحليل المنافسين، الفجوة السوقية، وتحديد الفئة المستهدفة الأكثر ربحية.`,
        status: "قيد التنفيذ",
      },
      {
        id: `${Date.now()}-3`,
        agentName: "المسوق AI",
        department: "قسم التسويق",
        title: `خطة الإطلاق وجذب العملاء`,
        output: `اقتراح قنوات الاستحواذ الأولى وخطة إطلاق تجريبية لمدة 14 يوماً لقياس العائد.`,
        status: "قيد التنفيذ",
      },
      {
        id: `${Date.now()}-4`,
        agentName: "كاتب المحتوى AI",
        department: "قسم المحتوى",
        title: `صياغة الرسائل التسويقية والعرض التعريفي`,
        output: `مسودة العرض الرئيسي وصفحة الهبوط جاهزة للمراجعة فور اعتماد دراسة السوق.`,
        status: "قيد التنفيذ",
      },
      {
        id: `${Date.now()}-5`,
        agentName: "المحاسب AI",
        department: "قسم المالية",
        title: `تقدير التكاليف التشغيلية ونقطة التعادل`,
        output: `تم إعداد نموذج التكاليف الثابتة والمتغيرة وحساب هامش الربح المستهدف.`,
        status: "بانتظار موافقة CEO",
      },
    ];

    setTasks((prev) => [...generatedTasks, ...prev]);
    setAgents((prev) =>
      prev.map((a) => ({
        ...a,
        status: "يعمل الآن",
        tasksCompleted: a.tasksCompleted + 1,
      }))
    );
    setGoalInput("");
  };

  const approveTask = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, status: "معتمد" } : t))
    );
  };

  const approvedCount = tasks.filter((t) => t.status === "معتمد").length;
  const pendingApprovalCount = tasks.filter(
    (t) => t.status === "بانتظار موافقة CEO"
  ).length;

  return (
    <div dir="rtl" className="min-h-screen bg-zinc-950 text-zinc-100">
      {/* الشريط العلوي */}
      <header className="border-b border-zinc-800 bg-zinc-900/70 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/15 font-mono text-sm font-bold text-emerald-400 border border-emerald-500/30">
              WN
            </div>
            <div>
              <h1 className="text-lg font-bold text-white">
                WissamNexusOS <span className="text-xs font-normal text-emerald-400">• AI Office 1.0</span>
              </h1>
              <p className="text-xs text-zinc-400">
                لوحة قيادة المدير التنفيذي (CEO) • شركة رقمية ذاتية التشغيل
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs">
            <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-emerald-300">
              ● جميع الوكلاء متصلون ({agents.length}/5)
            </span>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-8 px-6 py-8">
        {/* مؤشرات لوحة تحكم CEO */}
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5">
            <p className="text-xs text-zinc-400">الوكلاء النشطون</p>
            <p className="mt-2 text-2xl font-bold text-white">{agents.length} وكلاء AI</p>
            <p className="mt-1 text-xs text-emerald-400">5 أقسام تشغيلية</p>
          </div>

          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5">
            <p className="text-xs text-zinc-400">إجمالي المهام الجارية</p>
            <p className="mt-2 text-2xl font-bold text-white">{tasks.length} مهام</p>
            <p className="mt-1 text-xs text-zinc-400">موزعة تلقائياً</p>
          </div>

          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5">
            <p className="text-xs text-zinc-400">قرارات بانتظار موافقتك</p>
            <p className="mt-2 text-2xl font-bold text-amber-400">
              {pendingApprovalCount} قرارات
            </p>
            <p className="mt-1 text-xs text-zinc-400">صلاحية CEO حصرية</p>
          </div>

          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5">
            <p className="text-xs text-zinc-400">المخرجات المعتمدة</p>
            <p className="mt-2 text-2xl font-bold text-emerald-400">
              {approvedCount} مخرجات
            </p>
            <p className="mt-1 text-xs text-zinc-400">نسبة الالتزام 98%</p>
          </div>
        </section>

        {/* غرفة أوامر CEO */}
        <section className="rounded-2xl border border-emerald-500/30 bg-zinc-900/80 p-6">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="text-xs font-semibold text-emerald-400">
                CEO COMMAND CENTER
              </span>
              <h2 className="text-xl font-bold text-white">
                أصدر هدفاً جديداً لمدير المشاريع AI
              </h2>
            </div>
            <span className="text-xs text-zinc-400">
              المشروع النشط: <strong className="text-zinc-200">{activeGoal}</strong>
            </span>
          </div>

          <form onSubmit={handleDispatchGoal} className="mt-4 flex flex-col gap-3 sm:flex-row">
            <input
              type="text"
              value={goalInput}
              onChange={(e) => setGoalInput(e.target.value)}
              placeholder="مثال: أطلق متجر إلكتروني لبيع الإكسسوارات وجهز خطة التسويق والتكاليف..."
              className="flex-1 rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-3 text-sm text-white placeholder-zinc-500 focus:border-emerald-500 focus:outline-none"
            />
            <button
              type="submit"
              className="rounded-xl bg-emerald-500 px-6 py-3 text-sm font-bold text-zinc-950 transition hover:bg-emerald-400"
            >
              إرسال الأمر للفريق
            </button>
          </form>
        </section>

        {/* فريق وكلاء الذكاء الاصطناعي */}
        <section>
          <h2 className="mb-4 text-lg font-bold text-white">
            هيكل الفريق ومؤشرات الأداء (KPIs)
          </h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {agents.map((agent) => (
              <div
                key={agent.id}
                className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-5"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs text-zinc-400">{agent.department}</span>
                  <span className="rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-xs text-emerald-300 border border-emerald-500/20">
                    {agent.status}
                  </span>
                </div>
                <h3 className="mt-2 text-base font-bold text-white">{agent.name}</h3>
                <p className="text-xs text-zinc-500">{agent.role}</p>

                <div className="mt-4 border-t border-zinc-800 pt-3 text-xs text-zinc-300 space-y-1">
                  <p>
                    <span className="text-zinc-500">المسؤولية:</span> {agent.kpi}
                  </p>
                  <div className="flex justify-between pt-1 text-zinc-400">
                    <span>المهام المنجزة: {agent.tasksCompleted}</span>
                    <span>دقة التنفيذ: {agent.accuracy}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* سجل المهام وقرارات الموافقة */}
        <section>
          <h2 className="mb-4 text-lg font-bold text-white">
            سير العمليات ومخرجات الوكلاء
          </h2>
          <div className="space-y-3">
            {tasks.map((task) => (
              <div
                key={task.id}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-zinc-800 bg-zinc-900/40 p-5 sm:flex-row sm:items-center"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="font-semibold text-emerald-400">
                      {task.agentName}
                    </span>
                    <span className="text-zinc-600">•</span>
                    <span className="text-zinc-400">{task.department}</span>
                  </div>
                  <h3 className="text-base font-bold text-white">{task.title}</h3>
                  <p className="text-sm text-zinc-400">{task.output}</p>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  {task.status === "بانتظار موافقة CEO" ? (
                    <button
                      onClick={() => approveTask(task.id)}
                      className="rounded-xl bg-amber-400 px-4 py-2 text-xs font-bold text-zinc-950 transition hover:bg-amber-300"
                    >
                      اعتماد القرار (CEO)
                    </button>
                  ) : (
                    <span
                      className={`rounded-xl px-3 py-1.5 text-xs font-medium ${
                        task.status === "معتمد"
                          ? "bg-emerald-500/15 text-emerald-300 border border-emerald-500/30"
                          : "bg-zinc-800 text-zinc-300"
                      }`}
                    >
                      {task.status}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
