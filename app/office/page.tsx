"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";

type Member = {
  id: string;
  name: string;
  role: string;
  wing: string;
  badge: string;
  badgeClass: string;
  deskX: number;
  deskY: number;
  x: number;
  y: number;
  status: string;
  bubble: string;
  output: string;
  valueSar: number;
};

type TaskItem = {
  id: string;
  title: string;
  owner: string;
  output: string;
  valueSar: number;
  approved: boolean;
};

type FeedMsg = {
  id: string;
  who: string;
  text: string;
};

const INITIAL_TEAM: Member[] = [
  {
    id: "lena",
    name: "لينا",
    role: "صانعة أفكار تسويق الحفلات والمواهب",
    wing: "جناح التسويق والمواهب",
    badge: "ل",
    badgeClass: "bg-rose-500 text-white border-rose-200",
    deskX: 20,
    deskY: 26,
    x: 44,
    y: 52,
    status: "في اجتماع",
    bubble: "أفكار تسويق لحفلات الزواج",
    output:
      "فكرة تسويقية: إبراز تعاقد متكامل لأهل الحفل يجمع الفرقة الفنية والعازفين ومهندسي الصوت مع نماذج من تطوير المواهب.",
    valueSar: 145000,
  },
  {
    id: "abdullah",
    name: "عبدالله",
    role: "مسؤول إدارة وتطوير المواهب الفنية",
    wing: "جناح التسويق والمواهب",
    badge: "ع",
    badgeClass: "bg-emerald-600 text-white border-emerald-200",
    deskX: 20,
    deskY: 74,
    x: 20,
    y: 74,
    status: "يعمل على مكتبه",
    bubble: "أطور المواهب والبروفات",
    output:
      "خطة تطوير موهبة: تقييم الأداء، صقل المهارات، إجراء بروفات مشتركة مع العازفين، وتجهيز الموهبة للحفلات.",
    valueSar: 160000,
  },
  {
    id: "abdulaziz",
    name: "عبدالعزيز",
    role: "مسؤول التعاقد مع أهل الحفل",
    wing: "جناح التعاقد والحجوزات",
    badge: "ز",
    badgeClass: "bg-amber-500 text-stone-950 border-amber-200",
    deskX: 80,
    deskY: 26,
    x: 56,
    y: 52,
    status: "في اجتماع",
    bubble: "أجهز عروض أهل الحفل",
    output:
      "عرض متعهد حفلة زواج يوضح الفرقة الفنية، العازفين، مهندسي الصوت، مدة الحفل، السعر، وآلية تثبيت الموعد.",
    valueSar: 215000,
  },
  {
    id: "mohammed",
    name: "محمد",
    role: "كبير مهندسي الصوت",
    wing: "غرفة الصوت والمعدات",
    badge: "م",
    badgeClass: "bg-cyan-600 text-white border-cyan-200",
    deskX: 80,
    deskY: 74,
    x: 80,
    y: 74,
    status: "يعمل على مكتبه",
    bubble: "أضبط الصوت وموازنة الفرقة",
    output:
      "خطة الصوت: توزيع السماعات، موازنة صوت الفنانين مع العازفين، وفحص المعدات قبل بدء حفل الزواج.",
    valueSar: 155000,
  },
  {
    id: "khaled",
    name: "خالد",
    role: "منسق الحفلات وتشغيل الفرقة",
    wing: "جناح التعاقد والحجوزات",
    badge: "خ",
    badgeClass: "bg-sky-600 text-white border-sky-200",
    deskX: 50,
    deskY: 22,
    x: 49,
    y: 45,
    status: "في اجتماع",
    bubble: "أنسق جدول الحفل والوصول",
    output:
      "جدول تشغيل الحفل: وصول مهندسي الصوت والتركيب، وصول العازفين والفنانين، وترتيب الفقرات مع أهل الحفل.",
    valueSar: 150000,
  },
  {
    id: "noura",
    name: "نورة",
    role: "مسؤولة عقود والتزامات الحفلات",
    wing: "جناح التعاقد والحجوزات",
    badge: "ن",
    badgeClass: "bg-violet-600 text-white border-violet-200",
    deskX: 50,
    deskY: 86,
    x: 50,
    y: 86,
    status: "تراجع ملفاً",
    bubble: "أدقق بنود العقود والالتزامات",
    output:
      "توضيح بنود التعاقد مع أهل الحفل والمواهب لضمان وضوح المواعيد والالتزامات وحماية حقوق الطرفين.",
    valueSar: 135000,
  },
];

export default function OfficePage() {
  const [team, setTeam] = useState<Member[]>(INITIAL_TEAM);
  const [selectedId, setSelectedId] = useState<string>("lena");
  const [moving, setMoving] = useState<boolean>(true);
  const [inputText, setInputText] = useState<string>("");

  const [tasks, setTasks] = useState<TaskItem[]>([
    {
      id: "t-1",
      title: "أفكار تسويقية لحجوزات حفلات الزواج وتطوير المواهب",
      owner: "لينا",
      output:
        "حملة تبرز راحة أهل الحفل بعقد متكامل وتوفير الفرقة الفنية والعازفين ومهندسي الصوت.",
      valueSar: 95000,
      approved: false,
    },
    {
      id: "t-2",
      title: "تجهيز عرض أهل الحفل وموازنة الصوت للفرقة والعازفين",
      owner: "محمد",
      output:
        "فحص المعدات، ضبط التوزيع الصوتي، وتنسيق مواعيد الوصول قبل الحفل.",
      valueSar: 125000,
      approved: true,
    },
  ]);

  const [messages, setMessages] = useState<FeedMsg[]>([
    {
      id: "m-1",
      who: "لينا",
      text: "جهزت أفكار تسويقية تركز على توفير الفرقة الفنية والعازفين ومهندسي الصوت لحفلات الزواج.",
    },
    {
      id: "m-2",
      who: "عبدالعزيز",
      text: "عروض التعاقد مع أهل الحفل جاهزة لتوضيح الفرقة والوقت والسعر.",
    },
    {
      id: "m-3",
      who: "محمد",
      text: "نضبط الصوت ونوازن بين الفنانين والعازفين قبل بدء الحفل.",
    },
  ]);

  const activeMember = team.find((m) => m.id === selectedId) || team[0];
  const totalValue = team.reduce((sum, m) => sum + m.valueSar, 0);

  useEffect(() => {
    if (!moving) return;

    const id = setInterval(() => {
      setTeam((prev) => {
        const a = Math.floor(Math.random() * prev.length);
        let b = Math.floor(Math.random() * prev.length);
        if (b === a) b = (a + 1) % prev.length;

        const first = prev[a];
        const second = prev[b];

        setMessages((old) => [
          {
            id: `msg-${Date.now()}-${a}`,
            who: first.name,
            text: `يناقش ${second.name} حول (${first.bubble}) لتنفيذ العمل الفني.`,
          },
          ...old.slice(0, 5),
        ]);

        return prev.map((person, idx) => {
          if (idx === a) {
            const goRoom = Math.random() > 0.45;
            return {
              ...person,
              x: goRoom ? 43 + (idx % 3) * 7 : person.deskX,
              y: goRoom ? 49 + (idx % 2) * 8 : person.deskY,
              status: goRoom ? "في اجتماع" : "يعمل على مكتبه",
              bubble: goRoom ? `يناقش ${second.name} في الاجتماع` : "يعمل على مكتبه",
            };
          }
          return person;
        });
      });
    }, 4200);

    return () => clearInterval(id);
  }, [moving]);

  const startMeeting = () => {
    setMoving(false);
    setTeam((prev) =>
      prev.map((person, idx) => ({
        ...person,
        x: 42 + (idx % 3) * 8,
        y: 48 + Math.floor(idx / 3) * 9,
        status: "في اجتماع",
        bubble: "في غرفة الاجتماعات",
      }))
    );
    setMessages((old) => [
      {
        id: `meet-${Date.now()}`,
        who: "وسام النغم",
        text: "اجتماع الفريق لمتابعة حفلات الزواج وتطوير المواهب الفنية.",
      },
      ...old.slice(0, 5),
    ]);
  };

  const backToDesks = () => {
    setTeam((prev) =>
      prev.map((person) => ({
        ...person,
        x: person.deskX,
        y: person.deskY,
        status: "يعمل على مكتبه",
        bubble: "في مكتبه يتابع العمل",
      }))
    );
    setMoving(true);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const text = inputText.trim();
    if (!text) return;

    const reply = `مخرج عملي من ${activeMember.name} بخصوص (${text}): تجهيز خطوات واضحة ضمن ${activeMember.wing} وجاهزة للاعتماد.`;

    setTeam((prev) =>
      prev.map((person) =>
        person.id === activeMember.id
          ? {
              ...person,
              x: 48,
              y: 52,
              status: "يناقش فكرة",
              bubble: text.slice(0, 22),
              output: reply,
              valueSar: person.valueSar + 25000,
            }
          : person
      )
    );

    setTasks((prev) => [
      {
        id: `tk-${Date.now()}`,
        title: text,
        owner: activeMember.name,
        output: reply,
        valueSar: 120000,
        approved: false,
      },
      ...prev,
    ]);

    setMessages((prev) => [
      { id: `u-${Date.now()}`, who: "وسام النغم", text },
      { id: `r-${Date.now() + 1}`, who: activeMember.name, text: reply },
      ...prev.slice(0, 4),
    ]);

    setInputText("");
  };

  const handleApprove = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, approved: true } : t))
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
              بإشراف وسام النغم • إدارة وتطوير المواهب، التعاقد مع أهل الحفل،
              والفرقة وهندسة الصوت
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={startMeeting}
              className="rounded-xl bg-amber-500 px-3.5 py-2 text-xs font-black text-stone-950 hover:bg-amber-400"
            >
              اجتماع غرفة الاجتماعات
            </button>
            <button
              type="button"
              onClick={backToDesks}
              className="rounded-xl border border-amber-700/50 bg-[#2a221d] px-3.5 py-2 text-xs font-semibold text-amber-100 hover:bg-[#352b25]"
            >
              العودة إلى المكاتب
            </button>
            <button
              type="button"
              onClick={() => setMoving((m) => !m)}
              className="rounded-xl border border-emerald-700/50 bg-emerald-950/60 px-3.5 py-2 text-xs font-bold text-emerald-300"
            >
              {moving ? "الحركة نشطة" : "تشغيل الحركة"}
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
              {totalValue.toLocaleString("ar-SA")} ر.س
            </p>
          </div>
          <div className="rounded-2xl border border-amber-900/40 bg-[#1f1915] p-4">
            <p className="text-xs text-stone-400">طاقم المكتب</p>
            <p className="mt-1 text-xl font-extrabold text-amber-200">
              {team.length} أعضاء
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
              className="relative h-[500px] w-full overflow-hidden rounded-3xl border-2 border-amber-900/60 shadow-2xl"
              style={{
                backgroundColor: "#261c15",
                backgroundImage:
                  "repeating-linear-gradient(90deg, rgba(255,220,175,0.04) 0px, rgba(255,220,175,0.04) 2px, transparent 2px, transparent 44px), repeating-linear-gradient(0deg, rgba(0,0,0,0.18) 0px, rgba(0,0,0,0.18) 1px, transparent 1px, transparent 22px)",
              }}
            >
              <div className="pointer-events-none absolute left-4 top-4 rounded-xl border border-emerald-700/40 bg-[#1a241c]/90 px-3 py-1.5 text-[11px] font-bold text-emerald-200">
                جناح التسويق والمواهب
              </div>

              <div className="pointer-events-none absolute right-4 top-4 rounded-xl border border-amber-700/40 bg-[#271e16]/90 px-3 py-1.5 text-[11px] font-bold text-amber-200">
                جناح التعاقد والحجوزات
              </div>

              <div className="pointer-events-none absolute bottom-4 left-4 rounded-xl border border-cyan-800/40 bg-[#131d22]/90 px-3 py-1.5 text-[11px] font-bold text-cyan-200">
                غرفة الصوت والمعدات
              </div>

              <div className="pointer-events-none absolute bottom-4 right-4 rounded-xl border border-violet-800/40 bg-[#1c1624]/90 px-3 py-1.5 text-[11px] font-bold text-violet-200">
                ملفات العقود والالتزامات
              </div>

              {team.map((person) => (
                <div
                  key={`desk-${person.id}`}
                  style={{ left: `${person.deskX}%`, top: `${person.deskY + 5}%` }}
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

              {team.map((person) => {
                const selected = person.id === activeMember.id;
                return (
                  <button
                    key={person.id}
                    type="button"
                    onClick={() => setSelectedId(person.id)}
                    style={{ left: `${person.x}%`, top: `${person.y}%` }}
                    className="group absolute z-10 -translate-x-1/2 -translate-y-1/2 transition-all duration-700"
                  >
                    <div className="mb-1 max-w-[145px] truncate rounded-full border border-amber-500/30 bg-[#17120e]/95 px-2.5 py-0.5 text-[10px] font-semibold text-amber-100 shadow">
                      {person.bubble}
                    </div>
                    <div
                      className={`mx-auto flex h-10 w-10 items-center justify-center rounded-full border-2 text-sm font-black shadow-lg transition-transform group-hover:scale-110 ${
                        person.badgeClass
                      } ${selected ? "scale-110 ring-4 ring-amber-300/70" : ""}`}
                    >
                      {person.badge}
                    </div>
                    <span className="mt-1 block rounded-md border border-stone-700 bg-[#17120e]/95 px-2 py-0.5 text-[10px] font-bold text-white">
                      {person.name}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="rounded-3xl border border-amber-900/40 bg-[#1f1915] p-5">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-black text-amber-300">
                  سجل النقاشات والعمل داخل المكتب
                </h2>
                <span className="text-xs text-stone-400">مباشر</span>
              </div>

              <div className="mt-3 space-y-2">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className="rounded-2xl border border-stone-800 bg-[#15110e] p-3 text-xs"
                  >
                    <span className="font-bold text-amber-200">{msg.who}: </span>
                    <span className="text-stone-300">{msg.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <aside className="flex flex-col justify-between space-y-4 rounded-3xl border border-amber-900/40 bg-[#1f1915] p-5 lg:col-span-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-black text-white">
                  {activeMember.name}
                </h2>
                <span className="rounded-full border border-emerald-700/40 bg-emerald-950/70 px-2.5 py-0.5 text-xs font-bold text-emerald-300">
                  {activeMember.status}
                </span>
              </div>
              <p className="text-xs font-semibold text-amber-300">
                {activeMember.role}
              </p>
              <p className="text-xs text-stone-400">
                الموقع: {activeMember.wing}
              </p>
              <div className="rounded-2xl border border-amber-800/35 bg-[#15110e] p-3.5 text-xs leading-relaxed text-stone-200">
                {activeMember.output}
              </div>
            </div>

            <form
              onSubmit={handleSubmit}
              className="space-y-2 border-t border-stone-800 pt-4"
            >
              <label className="block text-xs font-bold text-amber-100">
                اطلب فكرة أو خطة أو عرض من {activeMember.name}:
              </label>
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="مثال: أفكار تسويقية لحجوزات الزواج..."
                className="w-full rounded-xl border border-stone-700 bg-[#15110e] px-3 py-2.5 text-xs text-white placeholder-stone-500 focus:border-amber-400 focus:outline-none"
              />
              <button
                type="submit"
                className="w-full rounded-xl bg-amber-500 py-2.5 text-xs font-black text-stone-950 hover:bg-amber-400"
              >
                إرسال الطلب إلى {activeMember.name}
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
                      {task.owner}
                    </span>
                    <span className="font-mono text-emerald-400">
                      {task.valueSar.toLocaleString("ar-SA")} ر.س
                    </span>
                  </div>
                  <h3 className="mt-1.5 text-sm font-bold text-white">
                    {task.title}
                  </h3>
                  <p className="mt-1 text-xs text-stone-300">{task.output}</p>
                </div>

                <div className="flex justify-end">
                  {task.approved ? (
                    <span className="rounded-lg border border-emerald-700/40 bg-emerald-950/70 px-3 py-1 text-xs font-bold text-emerald-300">
                      معتمد
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleApprove(task.id)}
                      className="rounded-lg bg-emerald-500 px-3 py-1 text-xs font-extrabold text-stone-950 hover:bg-emerald-400"
                    >
                      اعتماد
                    </button>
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
