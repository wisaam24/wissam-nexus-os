"use client";

import { useState } from "react";
import Link from "next/link";

type ActivityItem = {
  code: string;
  name: string;
  sector:
    | "البنية التحتية والصيانة"
    | "التجزئة والجملة"
    | "البرمجيات والـ AI"
    | "الفنون والإنتاج";
};

type TaskItem = {
  id: string;
  agentName: string;
  department: string;
  title: string;
  output: string;
  status: "بانتظار موافقة CEO" | "معتمد" | "قيد التنفيذ";
};

const companyInfo = {
  name: "مؤسسة وسام النغم القابضة",
  phone: "0534999409",
  email: "info@wissam.sa",
};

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

const sectors = [
  "الكل",
  "البرمجيات والـ AI",
  "البنية التحتية والصيانة",
  "التجزئة والجملة",
  "الفنون والإنتاج",
] as const;

export default function HomePage() {
  const [selectedSector, setSelectedSector] =
    useState<(typeof sectors)[number]>("الكل");
  const [command, setCommand] = useState("");
  const [tasks, setTasks] = useState<TaskItem[]>([
    {
      id: "init-1",
      agentName: "مدير المشاريع AI",
      department: "قسم الإدارة",
      title: `اعتماد ملف ${companyInfo.name} وتصنيف الأنشطة التجارية`,
      output:
        "تم تسجيل بيانات التواصل الرسمية وتوزيع الأنشطة على المسارات التقنية، التجارية، الصيانة، والإنتاج.",
      status: "بانتظار موافقة CEO",
    },
  ]);

  const filteredActivities =
    selectedSector === "الكل"
      ? activities
      : activities.filter((item) => item.sector === selectedSector);

  const handleSendCommand = (e: React.FormEvent) => {
    e.preventDefault();
    if (!command.trim()) return;
    const text = command.trim();

    const newTasks: TaskItem[] = [
      {
        id: `${Date.now()}-pm`,
        agentName: "مدير المشاريع AI",
        department: "قسم الإدارة",
        title: `خطة تنفيذ لـ ${companyInfo.name}: ${text}`,
        output:
          "تم إنشاء خطة العمل وتوزيع المهام على الأبحاث، التسويق، المحتوى، والمحاسبة.",
        status: "بانتظار موافقة CEO",
      },
      {
        id: `${Date.now()}-rs`,
        agentName: "الباحث AI",
        department: "قسم الأبحاث",
        title: `دراسة الفرص والمنافسين: ${text}`,
        output: "تجهيز تحليل السوق والأنشطة المرتبطة ضمن سجل المؤسسة.",
        status: "قيد التنفيذ",
      },
      {
        id: `${Date.now()}-fn`,
        agentName: "المحاسب AI",
        department: "قسم المالية",
        title: `نموذج التكاليف والعوائد: ${text}`,
        output: "تقدير المصاريف التشغيلية والربحية المتوقعة للمبادرة.",
        status: "بانتظار موافقة CEO",
      },
    ];

    setTasks((prev) => [...newTasks, ...prev]);
    setCommand("");
  };

  const approveTask = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, status: "معتمد" } : t))
    );
  };

  return (
    <div dir="rtl" className="min-h-screen bg-zinc-950 text-zinc-100">
      {/* الشريط العلوي مع أزرار التنقل */}
      <header className="sticky top-0 z-30 border-b border-zinc-800 bg-zinc-900/85 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="rounded-lg border border-emerald-500/30 bg-emerald-500/15 px-2.5 py-1 font-mono text-xs font-bold text-emerald-400">
                WissamNexusOS
              </span>
              <h1 className="text-lg font-bold text-white">{companyInfo.name}</h1>
            </div>
            <p className="mt-1 text-xs text-zinc-400">
              هاتف: <span dir="ltr">{companyInfo.phone}</span> • البريد:{" "}
              {companyInfo.email}
            </p>
          </div>

          {/* أزرار التنقل السريع */}
          <nav className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/office"
              className="flex items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2 text-xs font-bold text-zinc-950 shadow-lg shadow-emerald-500/20 transition hover:bg-emerald-400"
            >
              <span className="h-2 w-2 animate-ping rounded-full bg-zinc-950" />
              دخول المكتب التفاعلي الحي
            </Link>

            <a
              href="#command-center"
              className="rounded-xl border border-zinc-700 bg-zinc-800/80 px-3.5 py-2 text-xs font-semibold text-zinc-200 transition hover:bg-zinc-700"
            >
              أوامر CEO
            </a>

            <a
              href="#tasks-board"
              className="rounded-xl border border-zinc-700 bg-zinc-800/80 px-3.5 py-2 text-xs font-semibold text-zinc-200 transition hover:bg-zinc-700"
            >
              المهام ({tasks.length})
            </a>

            <a
              href="#activities-catalog"
              className="rounded-xl border border-zinc-700 bg-zinc-800/80 px-3.5 py-2 text-xs font-semibold text-zinc-200 transition hover:bg-zinc-700"
            >
              الأنشطة ({activities.length})
            </a>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-8 px-6 py-8">
        {/* بطاقة ترحيبية للوصول السريع للمكتب */}
        <section className="flex flex-col justify-between gap-4 rounded-2xl border border-emerald-500/25 bg-gradient-to-l from-emerald-500/10 via-zinc-900 to-zinc-900 p-6 sm:flex-row sm:items-center">
          <div>
            <span className="font-mono text-xs text-emerald-400">
              LIVE DIGITAL HEADQUARTERS
            </span>
            <h2 className="mt-1 text-xl font-bold text-white">
              شاهد موظفي الذكاء الاصطناعي يعملون ويتحركون داخل مقر المؤسسة
            </h2>
            <p className="mt-1 text-xs text-zinc-400">
              انتقل إلى المقر الرقمي لمتابعة حركة الوكلاء، عقد اجتماعات عاجلة، أو توجيه كل موظف في مكتبه.
            </p>
          </div>
          <Link
            href="/office"
            className="shrink-0 rounded-xl bg-emerald-500 px-5 py-3 text-center text-xs font-bold text-zinc-950 transition hover:bg-emerald-400"
          >
            فتح المكتب التفاعلي ←
          </Link>
        </section>

        {/* أمر المدير التنفيذي */}
        <section
          id="command-center"
          className="rounded-2xl border border-zinc-800 bg-zinc-900/80 p-6"
        >
          <h2 className="text-lg font-bold text-white">
            أمر المدير التنفيذي (CEO) — غرفة القيادة
          </h2>
          <p className="mt-1 text-xs text-zinc-400">
            حدد النشاط أو المشروع الذي تريد أن تبدأ به {companyInfo.name} ليقوم مدير المشاريع بتقسيمه على الفريق.
          </p>

          <form
            onSubmit={handleSendCommand}
            className="mt-4 flex flex-col gap-3 sm:flex-row"
          >
            <input
              type="text"
              value={command}
              onChange={(e) => setCommand(e.target.value)}
              placeholder="مثال: نبدأ بإطلاق قسم تطوير التطبيقات وتقنيات الذكاء الاصطناعي (620111 / 620113)..."
              className="flex-1 rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-3 text-sm text-white placeholder-zinc-500 focus:border-emerald-500 focus:outline-none"
            />
            <button
              type="submit"
              className="rounded-xl bg-emerald-500 px-6 py-3 text-sm font-bold text-zinc-950 transition hover:bg-emerald-400"
            >
              إرسال للوكلاء
            </button>
          </form>
        </section>

        {/* المهام والموافقات */}
        <section id="tasks-board" className="space-y-3">
          <h2 className="text-lg font-bold text-white">سجل المهام والقرارات</h2>
          {tasks.map((task) => (
            <div
              key={task.id}
              className="flex flex-col justify-between gap-4 rounded-2xl border border-zinc-800 bg-zinc-900/50 p-5 sm:flex-row sm:items-center"
            >
              <div>
                <p className="text-xs text-emerald-400">
                  {task.agentName} • {task.department}
                </p>
                <h3 className="mt-1 font-bold text-white">{task.title}</h3>
                <p className="mt-1 text-sm text-zinc-400">{task.output}</p>
              </div>
              {task.status === "بانتظار موافقة CEO" ? (
                <button
                  onClick={() => approveTask(task.id)}
                  className="shrink-0 rounded-xl bg-amber-400 px-4 py-2 text-xs font-bold text-zinc-950 hover:bg-amber-300"
                >
                  موافقة CEO
                </button>
              ) : (
                <span className="shrink-0 rounded-xl border border-emerald-500/30 bg-emerald-500/15 px-3 py-1.5 text-xs text-emerald-300">
                  {task.status}
                </span>
              )}
            </div>
          ))}
        </section>

        {/* دليل الأنشطة التجارية */}
        <section id="activities-catalog" className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-lg font-bold text-white">
              الأنشطة التجارية المعتمدة ({filteredActivities.length})
            </h2>
            <div className="flex flex-wrap gap-2">
              {sectors.map((sector) => (
                <button
                  key={sector}
                  onClick={() => setSelectedSector(sector)}
                  className={`rounded-xl px-3 py-1.5 text-xs font-medium transition ${
                    selectedSector === sector
                      ? "bg-emerald-500 font-bold text-zinc-950"
                      : "border border-zinc-800 bg-zinc-900 text-zinc-300 hover:border-zinc-700"
                  }`}
                >
                  {sector}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {filteredActivities.map((item) => (
              <div
                key={`${item.code}-${item.name}`}
                className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-4"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono text-emerald-400">{item.code}</span>
                  <span className="text-zinc-500">{item.sector}</span>
                </div>
                <p className="mt-2 text-sm font-medium text-zinc-100">
                  {item.name}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
