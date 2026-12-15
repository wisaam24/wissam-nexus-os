import Link from "next/link";

const modules = [
  {
    code: "MOD-01",
    title: "مركز التحكم والعمليات",
    description:
      "متابعة المهام النشطة، مؤشرات الأداء الفورية، وإدارة مسارات العمل من مكان واحد.",
    status: "نشط",
    tag: "Core",
  },
  {
    code: "MOD-02",
    title: "قاعدة المعرفة والمستندات",
    description:
      "تنظيم الملاحظات التقنية، الخطط، والملفات المرجعية بهيكلة واضحة وسريعة الوصول.",
    status: "جاهز",
    tag: "Workspace",
  },
  {
    code: "MOD-03",
    title: "الأتمتة والربط البرمجي",
    description:
      "ربط الأدوات والخدمات الخارجية وتنفيذ المهام المتكررة بسلاسة وموثوقية.",
    status: "قيد التطوير",
    tag: "Automation",
  },
  {
    code: "MOD-04",
    title: "التحليلات والتقارير",
    description:
      "قراءة البيانات واتخاذ القرار بناءً على ملخصات واضحة وسجلات متابعة دورية.",
    status: "جاهز",
    tag: "Insights",
  },
];

const quickMetrics = [
  { label: "حالة النظام", value: "Online • 99.9%" },
  { label: "بيئة العمل", value: "Next.js + Tailwind" },
  { label: "الإصدار الحالي", value: "v1.0.0-alpha" },
];

export default function HomePage() {
  return (
    <div
      dir="rtl"
      className="min-h-screen bg-zinc-950 text-zinc-100 selection:bg-emerald-500/30 selection:text-emerald-200"
    >
      {/* خلفية ضوئية خفيفة */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 right-1/2 h-96 w-96 translate-x-1/2 rounded-full bg-emerald-500/10 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-80 w-80 rounded-full bg-cyan-500/10 blur-3xl" />
      </div>

      {/* الشريط العلوي */}
      <header className="relative z-10 border-b border-zinc-800/80 bg-zinc-950/70 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/10 font-mono text-sm font-bold text-emerald-400">
              WN
            </div>
            <div>
              <span className="block text-base font-bold tracking-tight text-white">
                WissamNexusOS
              </span>
              <span className="block text-xs text-zinc-400">
                منصة إدارة المشاريع والأدوات الذكية
              </span>
            </div>
          </div>

          <nav className="hidden items-center gap-6 text-sm text-zinc-400 md:flex">
            <a href="#modules" className="transition hover:text-white">
              الوحدات
            </a>
            <a href="#architecture" className="transition hover:text-white">
              الهيكلة
            </a>
            <a href="#start" className="transition hover:text-white">
              البدء
            </a>
          </nav>

          <Link
            href="#start"
            className="rounded-xl bg-emerald-500 px-4 py-2 text-sm font-semibold text-zinc-950 transition hover:bg-emerald-400"
          >
            ابدأ الآن
          </Link>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-6xl px-6 py-14 md:py-20">
        {/* القسم الترحيبي الرئيسي */}
        <section id="start" className="max-w-3xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            النظام يعمل بنجاح وجاهز للتخصيص
          </div>

          <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl md:text-6xl">
            مساحة عمل متكاملة لبناء وإدارة{" "}
            <span className="bg-gradient-to-l from-emerald-400 to-cyan-300 bg-clip-text text-transparent">
              WissamNexusOS
            </span>
          </h1>

          <p className="mt-5 text-base leading-relaxed text-zinc-400 sm:text-lg">
            نقطة انطلاق منظمة تجمع أدواتك، مشاريعك، وملفاتك في واجهة سريعة
            ومرنة قابلة للتوسع خطوة بخطوة دون تعقيد.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#modules"
              className="rounded-xl bg-white px-5 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-zinc-200"
            >
              استعراض الوحدات
            </a>
            <a
              href="#architecture"
              className="rounded-xl border border-zinc-800 bg-zinc-900/80 px-5 py-3 text-sm font-semibold text-zinc-200 transition hover:border-zinc-700 hover:bg-zinc-900"
            >
              نظرة على الهيكلة
            </a>
          </div>
        </section>

        {/* شريط المؤشرات السريعة */}
        <section className="mt-12 grid gap-4 sm:grid-cols-3">
          {quickMetrics.map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-zinc-800/90 bg-zinc-900/50 p-5"
            >
              <p className="text-xs font-medium text-zinc-400">{item.label}</p>
              <p className="mt-1.5 font-mono text-lg font-semibold text-white">
                {item.value}
              </p>
            </div>
          ))}
        </section>

        {/* قسم وحدات النظام */}
        <section id="modules" className="mt-16">
          <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-wider text-emerald-400">
                SYSTEM MODULES
              </p>
              <h2 className="mt-1 text-2xl font-bold text-white sm:text-3xl">
                الوحدات الأساسية للنظام
              </h2>
            </div>
            <p className="text-sm text-zinc-400">
              يمكنك تعديل هذه البطاقات أو ربطها بصفحات مستقلة لاحقاً.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {modules.map((mod) => (
              <article
                key={mod.code}
                className="group rounded-2xl border border-zinc-800/90 bg-zinc-900/40 p-6 transition hover:border-emerald-500/40 hover:bg-zinc-900/80"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs text-zinc-500">
                    {mod.code} • {mod.tag}
                  </span>
                  <span className="rounded-full border border-zinc-700/80 bg-zinc-800/70 px-2.5 py-0.5 text-xs text-zinc-300">
                    {mod.status}
                  </span>
                </div>

                <h3 className="mt-4 text-xl font-bold text-white group-hover:text-emerald-300 transition">
                  {mod.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  {mod.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* قسم الهيكلة */}
        <section
          id="architecture"
          className="mt-16 rounded-2xl border border-zinc-800/90 bg-gradient-to-br from-zinc-900/80 to-zinc-900/30 p-6 sm:p-8"
        >
          <h2 className="text-xl font-bold text-white sm:text-2xl">
            كيف تكمل بناء المشروع من هنا؟
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-zinc-400">
            كل صفحة جديدة تضيفها داخل مجلد{" "}
            <code className="rounded bg-zinc-800 px-1.5 py-0.5 font-mono text-xs text-emerald-300">
              app/
            </code>{" "}
            تصبح مساراً جاهزاً تلقائياً، مثل{" "}
            <code className="rounded bg-zinc-800 px-1.5 py-0.5 font-mono text-xs text-zinc-200">
              app/tasks/page.tsx
            </code>{" "}
            لصفحة المهام.
          </p>
        </section>
      </main>

      {/* التذييل */}
      <footer className="relative z-10 border-t border-zinc-800/80 py-6 text-center text-xs text-zinc-500">
        WissamNexusOS — تم البناء باستخدام Next.js و Tailwind CSS
      </footer>
    </div>
  );
}
