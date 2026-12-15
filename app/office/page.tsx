"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";

type StaffMember = {
  id: string;
  name: string;
  role: string;
  wing: string;
  badge: string;
  avatarBg: string;
  deskX: number;
  deskY: number;
  x: number;
  y: number;
  status: string;
  note: string;
  deliverable: string;
  contractValueSar: number;
};

type TaskRecord = {
  id: string;
  title: string;
  owner: string;
  wing: string;
  output: string;
  contractValueSar: number;
  approved: boolean;
};

type LogEntry = {
  id: string;
  sender: string;
  message: string;
};

const INITIAL_STAFF: StaffMember[] = [
  {
    id: "lena",
    name: "لينا",
    role: "صانعة أفكار تسويق الحفلات والمواهب",
    wing: "جناح التسويق والمواهب",
    badge: "ل",
    avatarBg: "bg-rose-500 text-white border-rose-200",
    deskX: 19,
    deskY: 25,
    x: 44,
    y: 52,
    status: "في اجتماع",
    note: "أفكار تسويق لحفلات الزواج",
    deliverable:
      "فكرة تسويقية: إبراز راحة أهل الحفل عبر تعاقد متكامل يشمل الفرقة الفنية والعازفين ومهندسي الصوت، مع نماذج من تطوير المواهب.",
    contractValueSar: 145000,
  },
  {
    id: "abdullah",
    name: "عبدالله",
    role: "مسؤول إدارة وتطوير المواهب الفنية",
    wing: "جناح التسويق والمواهب",
    badge: "ع",
    avatarBg: "bg-emerald-600 text-white border-emerald-200",
    deskX: 19,
    deskY: 75,
    x: 19,
    y: 75,
    status: "يعمل على مكتبه",
    note: "أجهز خطط تطوير المواهب والبروفات",
    deliverable:
      "تقييم مستوى الموهبة الفنية، صقل الأداء، تنظيم بروفات مشتركة مع العازفين، وتجهيز الموهبة للمشاركات والحفلات.",
    contractValueSar: 160000,
  },
  {
    id: "abdulaziz",
    name: "عبدالعزيز",
    role: "مسؤول التعاقد مع أهل الحفل",
    wing: "جناح التعاقد والحجوزات",
    badge: "ز",
    avatarBg: "bg-amber-500 text-stone-950 border-amber-200",
    deskX: 81,
    deskY: 25,
    x: 56,
    y: 52,
    status: "في اجتماع",
    note: "أجهز عروض أهل الحفل",
    deliverable:
      "عرض متعهد حفلة زواج يوضح الفرقة الفنية، العازفين، مهندسي الصوت، مدة الحفل، السعر، وآلية تثبيت الموعد.",
    contractValueSar: 215000,
  },
  {
    id: "khaled",
    name: "خالد",
    role: "منسق الحفلات وتشغيل الفرقة",
    wing: "جناح التعاقد والحجوزات",
    badge: "خ",
    avatarBg: "bg-sky-600 text-white border-sky-200",
    deskX: 81,
    deskY: 75,
    x: 81,
    y: 75,
    status: "يعمل على مكتبه",
    note: "أنسق مواعيد الحفل والفرقة",
    deliverable:
      "جدول تشغيل حفل الزواج: وصول مهندسي الصوت والتركيب، وصول العازفين والفنانين، وتسلسل الفقرات مع أهل الحفل.",
    contractValueSar: 150000,
  },
  {
    id: "mohammed",
    name: "محمد",
    role: "كبير مهندسي الصوت",
    wing: "غرفة الصوت والمعدات",
    badge: "م",
    avatarBg: "bg-cyan-600 text-white border-cyan-200",
    deskX: 25,
    deskY: 88,
    x: 25,
    y: 88,
    status: "يعمل على مكتبه",
    note: "أضبط الصوت وموازنة الفرقة",
    deliverable:
      "توزيع السماعات وموازنة صوت الفنانين مع العازفين وفحص الأجهزة الصوتية قبل بدء حفل الزواج.",
    contractValueSar: 155000,
  },
  {
    id: "noura",
    name: "نورة",
    role: "مسؤولة عقود والتزامات الحفلات",
    wing: "جناح التعاقد والحجوزات",
    badge: "ن",
    avatarBg: "bg-violet-600 text-white border-violet-200",
    deskX: 75,
    deskY: 88,
    x: 75,
    y: 88,
    status: "تراجع ملفاً",
    note: "أدقق بنود العقود والالتزامات",
    deliverable:
      "توضيح بنود العقود والالتزامات بين المؤسسة وأهل الحفل والمواهب لضمان وضوح المواعيد وحقوق الطرفين.",
    contractValueSar: 135000,
  },
];

export default function RealOfficePage() {
  const [staff, setStaff] = useState<StaffMember[]>(INITIAL_STAFF);
  const [selectedId, setSelectedId] = useState<string>("lena");
  const [autoMove, setAutoMove] = useState<boolean>(true);
  const [briefInput, setBriefInput] = useState<string>("");

  const [tasks, setTasks] = useState<TaskRecord[]>([
    {
      id: "task-1",
      title: "أفكار تسويقية لحجوزات حفلات الزواج وتطوير المواهب الفنية",
      owner: "لينا",
      wing: "جناح التسويق والمواهب",
      output:
        "3 زوايا تسويقية: راحة أهل الحفل بعقد متكامل، توفير الفرقة والعازفين ومهندسي الصوت، وإبراز تطوير المواهب.",
      contractValueSar: 95000,
      approved: false,
    },
    {
      id: "task-2",
      title: "تجهيز عرض التعاقد مع أهل الحفل وجدول تشغيل الفرقة والصوت",
      owner: "عبدالعزيز",
      wing: "جناح التعاقد والحجوزات",
      output:
        "توضيح تفاصيل التعهيد، مواعيد الوصول، وموازنة الصوت للفرقة والعازفين قبل موعد الحفل.",
      contractValueSar: 130000,
      approved: true,
    },
  ]);

  const [logs, setLogs] = useState<LogEntry[]>([
    {
      id: "log-1",
      sender: "لينا",
      message:
        "جهزت أفكار تسويقية تركز على راحة أهل الحفل وتوفير الفرقة الفنية والعازفين ومهندسي الصوت.",
    },
    {
      id: "log-2",
      sender: "عبدالعزيز",
      message:
        "عروض التعاقد مع أهل الحفل جاهزة لتوضيح مدة الحفل وتوفير الفرقة ومهندسي الصوت.",
    },
    {
      id: "log-3",
      sender: "محمد",
      message:
        "تم تجهيز خطة موازنة الصوت بين الفنانين والعازفين وفحص المعدات قبل الحفل.",
    },
  ]);

  const selectedPerson =
    staff.find((person) => person.id === selectedId) || staff[0];

  const totalContractsSar = staff.reduce(
    (sum, person) => sum + person.contractValueSar,
    0
  );

  useEffect(() => {
    if (!autoMove) return;

    const timer = setInterval(() => {
      setStaff((prev) => {
        const idxA = Math.floor(Math.random() * prev.length);
        let idxB = Math.floor(Math.random() * prev.length);
        if (idxB === idxA) idxB = (idxA + 1) % prev.length;

        const personA = prev[idxA];
        const personB = prev[idxB];

        setLogs((old) => [
          {
            id: `log-${Date.now()}-${idxA}`,
            sender: personA.name,
            message: `يناقش ${personB.name} حول (${personA.note}) لتنفيذ العمل الفني.`,
          },
          ...old.slice(0, 6),
        ]);

        return prev.map((member, idx) => {
          if (idx === idxA) {
            const toBoardroom = Math.random() > 0.45;
            return {
              ...member,
              x: toBoardroom ? 43 + (idx % 3) * 7 : member.deskX,
              y: toBoardroom ? 49 + (idx % 2) * 8 : member.deskY,
              status: toBoardroom ? "في اجتماع" : "يعمل على مكتبه",
              note: toBoardroom
                ? `يناقش ${personB.name} في الاجتماع`
                : "يعمل على مهامه في المكتب",
            };
          }
          return member;
        });
      });
    }, 4200);

    return () => clearInterval(timer);
  }, [autoMove]);

  const callBoardroomMeeting = () => {
    setAutoMove(false);
    setStaff((prev) =>
      prev.map((member, idx) => ({
        ...member,
        x: 42 + (idx % 3) * 8,
        y: 48 + Math.floor(idx / 3) * 9,
        status: "في اجتماع",
        note: "مجتمع في غرفة الاجتماعات",
      }))
    );
    setLogs((old) => [
      {
        id: `meet-${Date.now()}`,
        sender: "وسام النغم",
        message:
          "دعوة الفريق إلى غرفة الاجتماعات لمتابعة حفلات الزواج وتطوير المواهب الفنية.",
      },
      ...old.slice(0, 6),
    ]);
  };

  const returnToWorkstations = () => {
    setStaff((prev) =>
      prev.map((member) => ({
        ...member,
        x: member.deskX,
        y: member.deskY,
        status: "يعمل على مكتبه",
        note: "في مكتبه يتابع التنفيذ",
      }))
    );
    setAutoMove(true);
  };

  const handleRequestSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const clean = briefInput.trim();
    if (!clean) return;

    const generated = `مخرج عملي من ${selectedPerson.name} بخصوص (${clean}): تجهيز خطوات واضحة للتنفيذ ضمن ${selectedPerson.wing} وجاهزة للمراجعة والاعتماد.`;

    setStaff((prev) =>
      prev.map((member) =>
        member.id === selectedPerson.id
          ? {
              ...member,
              x: 48,
              y: 52,
              status: "يناقش فكرة",
              note: clean.slice(0, 22),
              deliverable: generated,
              contractValueSar: member.contractValueSar + 25000,
            }
          : member
      )
    );

    setTasks((prev) => [
      {
        id: `task-${Date.now()}`,
        title: clean,
        owner: selectedPerson.name,
        wing: selectedPerson.wing,
        output: generated,
        contractValueSar: 120000,
        approved: false,
      },
      ...prev,
    ]);

    setLogs((prev) => [
      { id: `u-${Date.now()}`, sender: "وسام النغم", message: clean },
      {
        id: `a-${Date.now() + 1}`,
        sender: selectedPerson.name,
        message: generated,
      },
      ...prev.slice(0, 5),
    ]);

    setBriefInput("");
  };

  const handleApproveTask = (id: string) => {
    setTasks((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, approved: true } : item
      )
    );
  };

  return (
    <div dir="rtl" className="min-h-screen bg-[#14110f] text-stone-100">
      <header className="sticky top-0 z-30 border-b border-amber-900/40 bg-[#1b1613]/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-4">
          <div>
            <h1 className="text-lg font-black text-amber-100">
              وسام النغم القابضة — المكتب الرئيسي للأنشطة الفنية وحفلات الزواج
            </h1>
            <p className="text-xs text-stone-400">
              بإشراف وسام النغم • إدارة وتطوير المواهب الفنية، التعاقد مع أهل
              الحفل، والفرقة وهندسة الصوت
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={callBoardroomMeeting}
              className="rounded-xl bg-amber-500 px-3.5 py-2 text-xs font-black text-stone-950 hover:bg-amber-400"
            >
              اجتماع غرفة الاجتماعات
            </button>
            <button
              type="button"
              onClick={returnToWorkstations}
              className="rounded-xl border border-amber-700/50 bg-[#2a221d] px-3.5 py-2 text-xs font-semibold text-amber-100 hover:bg-[#352b25]"
            >
              العودة إلى المكاتب
            </button>
            <button
              type="button"
              onClick={() => setAutoMove((m) => !m)}
              className="rounded-xl border border-emerald-700/50 bg-emerald-950/60 px-3.5 py-2 text-xs font-bold text-emerald-300"
            >
              {autoMove ? "الحركة نشطة" : "تشغيل الحركة"}
            </button>
            <Link
              href="/"
              className="rounded-xl border border-stone-700 bg-stone-900 px-3.5 py-2 text-xs font-semibold text-stone-200 hover:bg-stone-800"
            >
              الرئيسية ←
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-6 px-6 py-6">
        <section className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-amber-900/40 bg-[#1f1915] p-4">
            <p className="text-xs text-stone-400">قيمة العقود والحجوزات</p>
            <p className="mt-1 font-mono text-xl font-extrabold text-emerald-400">
              {totalContractsSar.toLocaleString("ar-SA")} ر.س
            </p>
          </div>
          <div className="rounded-2xl border border-amber-900/40 bg-[#1f1915] p-4">
            <p className="text-xs text-stone-400">طاقم المكتب</p>
            <p className="mt-1 text-xl font-extrabold text-amber-200">
              {staff.length} أعضاء
            </p>
          </div>
          <div className="rounded-2xl border border-amber-900/40 bg-[#1f1915] p-4">
            <p className="text-xs text-stone-400">الملفات والمخرجات</p>
            <p className="mt-1 text-xl font-extrabold text-white">
              {tasks.length} ملفات
            </p>
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-8">
            <div
              className="relative h-[520px] w-full overflow-hidden rounded-3xl border-2 border-amber-900/60 shadow-2xl"
              style={{
                backgroundColor: "#261c15",
                backgroundImage:
                  "repeating-linear-gradient(90deg, rgba(255,220,175,0.04) 0px, rgba(255,220,175,0.04) 2px, transparent 2px, transparent 44px), repeating-linear-gradient(0deg, rgba(0,0,0,0.18) 0px, rgba(0,0,0,0.18) 1px, transparent 1px, transparent 22px)",
              }}
            >
              <div className="pointer-events-none absolute inset-x-6 top-3 flex justify-between text-[11px] font-bold text-amber-200/75">
                <span className="rounded-lg border border-amber-700/40 bg-[#19130f]/90 px-3 py-1">
                  نوافذ المكتب وإضاءة طبيعية
                </span>
                <span className="rounded-lg border border-amber-700/40 bg-[#19130f]/90 px-3 py-1">
                  مقر وسام النغم القابضة
                </span>
              </div>

              <div className="pointer-events-none absolute left-4 top-16 rounded-xl border border-emerald-700/40 bg-[#1a241c]/90 px-3 py-1.5 text-[11px] font-bold text-emerald-200">
                جناح التسويق والمواهب
              </div>

              <div className="pointer-events-none absolute right-4 top-16 rounded-xl border border-amber-700/40 bg-[#271e16]/90 px-3 py-1.5 text-[11px] font-bold text-amber-200">
                جناح التعاقد والحجوزات
              </div>

              <div className="pointer-events-none absolute bottom-3 left-6 rounded-xl border border-cyan-800/40 bg-[#131d22]/90 px-3 py-1 text-[11px] font-bold text-cyan-200">
                غرفة الصوت والمعدات
              </div>

              <div className="pointer-events-none absolute bottom-3 right-6 rounded-xl border border-violet-800/40 bg-[#1c1624]/90 px-3 py-1 text-[11px] font-bold text-violet-200">
                ملفات العقود والالتزامات
              </div>

              {staff.map((member) => (
                <div
                  key={`desk-${member.id}`}
                  style={{ left: `${member.deskX}%`, top: `${member.deskY + 5}%` }}
                  className="pointer-events-none absolute h-9 w-24 -translate-x-1/2 -translate-y-1/2 rounded-xl border border-amber-300/25 bg-gradient-to-b from-[#6e472b] to-[#4a2e1b] shadow-md"
                >
                  <div className="mx-auto mt-1.5 h-2 w-10 rounded-sm bg-sky-200/40" />
                </div>
              ))}

              <div
                style={{ left: "50%", top: "53%" }}
                className="pointer-events-none absolute flex h-28 w-64 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-3xl border-2 border-amber-400/50 bg-gradient-to-b from-[#5c3a21] to-[#3d2514] shadow-xl"
              >
                <span className="text-xs font-black text-amber-200">
                  طاولة غرفة الاجتماعات
                </span>
                <span className="mt-0.5 text-[10px] text-amber-100/75">
                  تنسيق حفلات الزواج والمواهب
                </span>
              </div>

              {staff.map((member) => {
                const isSelected = member.id === selectedPerson.id;
                return (
                  <button
                    key={member.id}
                    type="button"
                    onClick={() => setSelectedId(member.id)}
                    style={{ left: `${member.x}%`, top: `${member.y}%` }}
                    className="group absolute z-10 -translate-x-1/2 -translate-y-1/2 transition-all duration-700"
                  >
                    <div className="mb-1 max-w-[145px] truncate rounded-full border border-amber-500/30 bg-[#17120e]/95 px-2.5 py-0.5 text-[10px] font-semibold text-amber-100 shadow">
                      {member.note}
                    </div>
                    <div
                      className={`mx-auto flex h-10 w-10 items-center justify-center rounded-full border-2 text-sm font-black shadow-lg transition-transform group-hover:scale-110 ${
                        member.avatarBg
                      } ${isSelected ? "scale-110 ring-4 ring-amber-300/70" : ""}`}
                    >
                      {member.badge}
                    </div>
                    <span className="mt-1 block rounded-md border border-stone-700 bg-[#17120e]/95 px-2 py-0.5 text-[10px] font-bold text-white">
                      {member.name}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="rounded-3xl border border-amber-900/40 bg-[#1f1915] p-5">
              <h2 className="mb-3 text-sm font-black text-amber-300">
                سجل النقاشات والعمل داخل المكتب
              </h2>
              <div className="space-y-2">
                {logs.map((entry) => (
                  <div
                    key={entry.id}
                    className="rounded-2xl border border-stone-800 bg-[#15110e] p-3 text-xs"
                  >
                    <span className="font-bold text-amber-200">
                      {entry.sender}:{" "}
                    </span>
                    <span className="text-stone-300">{entry.message}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <aside className="flex flex-col justify-between space-y-4 rounded-3xl border border-amber-900/40 bg-[#1f1915] p-5 lg:col-span-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-black text-white">
                  {selectedPerson.name}
                </h2>
                <span className="rounded-full border border-emerald-700/40 bg-emerald-950/70 px-2.5 py-0.5 text-xs font-bold text-emerald-300">
                  {selectedPerson.status}
                </span>
              </div>
              <p className="text-xs font-semibold text-amber-300">
                {selectedPerson.role}
              </p>
              <p className="text-xs text-stone-400">
                الموقع: {selectedPerson.wing}
              </p>
              <div className="rounded-2xl border border-amber-800/35 bg-[#15110e] p-3.5 text-xs leading-relaxed text-stone-200">
                {selectedPerson.deliverable}
              </div>
            </div>

            <form
              onSubmit={handleRequestSubmit}
              className="space-y-2 border-t border-stone-800 pt-4"
            >
              <label className="block text-xs font-bold text-amber-100">
                اطلب فكرة أو خطة أو عرض من {selectedPerson.name}:
              </label>
              <input
                type="text"
                value={briefInput}
                onChange={(e) => setBriefInput(e.target.value)}
                placeholder="مثال: أفكار تسويقية لحجوزات الزواج..."
                className="w-full rounded-xl border border-stone-700 bg-[#15110e] px-3 py-2.5 text-xs text-white placeholder-stone-500 focus:border-amber-400 focus:outline-none"
              />
              <button
                type="submit"
                className="w-full rounded-xl bg-amber-500 py-2.5 text-xs font-black text-stone-950 hover:bg-amber-400"
              >
                إرسال الطلب إلى {selectedPerson.name}
              </button>
            </form>
          </aside>
        </section>

        <section className="rounded-3xl border border-amber-900/40 bg-[#1f1915] p-6">
          <h2 className="mb-4 text-base font-black text-white">
            الأفكار والمهام والمخرجات الفنية
          </h2>
          <div className="grid gap-3 md:grid-cols-2">
            {tasks.map((task) => (
              <div
                key={task.id}
                className="flex flex-col justify-between gap-3 rounded-2xl border border-stone-800 bg-[#15110e] p-4"
              >
                <div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-amber-300">
                      {task.owner} • {task.wing}
                    </span>
                    <span className="font-mono text-emerald-400">
                      {task.contractValueSar.toLocaleString("ar-SA")} ر.س
                    </span>
                  </div>
                  <h3 className="mt-1.5 text-sm font-bold text-white">
                    {task.title}
                  </h3>
                  <p className="mt-1 text-xs text-stone-300">{task.output}</p>
                </div>

                <div className="flex justify
