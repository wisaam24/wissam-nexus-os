"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";

type AgentNode = {
  id: string;
  name: string;
  role: string;
  zone: string;
  badge: string;
  badgeStyle: string;
  deskX: number;
  deskY: number;
  x: number;
  y: number;
  statusText: string;
  bubble: string;
  latestIdea: string;
  valueSar: number;
};

type OfficeTask = {
  id: string;
  title: string;
  owner: string;
  output: string;
  valueSar: number;
  approved: boolean;
};

type ChatEntry = {
  id: string;
  who: string;
  text: string;
};

const INITIAL_AGENTS: AgentNode[] = [
  {
    id: "lena",
    name: "لينا",
    role: "صانعة أفكار تسويق الحفلات والمواهب",
    zone: "تسويق الحفلات",
    badge: "ل",
    badgeStyle: "bg-pink-400 text-zinc-950 border-pink-200",
    deskX: 20,
    deskY: 24,
    x: 44,
    y: 50,
    statusText: "في اجتماع",
    bubble: "أفكار تسويق لحفلات الزواج",
    latestIdea:
      "إبراز تعاقد متكامل لأهل الحفل يجمع الفرقة الفنية والعازفين ومهندسي الصوت مع عرض نماذج تطوير المواهب.",
    valueSar: 145000,
  },
  {
    id: "abdullah",
    name: "عبدالله",
    role: "مسؤول إدارة وتطوير المواهب الفنية",
    zone: "تطوير المواهب",
    badge: "ع",
    badgeStyle: "bg-emerald-400 text-zinc-950 border-emerald-200",
    deskX: 20,
    deskY: 74,
    x: 20,
    y: 74,
    statusText: "يعمل على مهمة",
    bubble: "أطور أداء المواهب والبروفات",
    latestIdea:
      "تقييم الموهبة، صقل الأداء، إجراء بروفات مشتركة مع العازفين، وتجهيزها للمشاركات والحفلات.",
    valueSar: 160000,
  },
  {
    id: "abdulaziz",
    name: "عبدالعزيز",
    role: "مسؤول التعاقد مع أهل الحفل",
    zone: "تعاقد أهل الحفل",
    badge: "ز",
    badgeStyle: "bg-amber-400 text-zinc-950 border-amber-200",
    deskX: 80,
    deskY: 24,
    x: 55,
    y: 50,
    statusText: "في اجتماع",
    bubble: "أجهز عروض أهل الحفل",
    latestIdea:
      "توضيح تفاصيل الفرقة الفنية، العازفين، مهندسي الصوت، المواعيد، وآلية تثبيت الحجز في عرض واضح لأهل الحفل.",
    valueSar: 210000,
  },
  {
    id: "mohammed",
    name: "محمد",
    role: "كبير مهندسي الصوت",
    zone: "الفرقة وهندسة الصوت",
    badge: "م",
    badgeStyle: "bg-cyan-400 text-zinc-950 border-cyan-200",
    deskX: 80,
    deskY: 74,
    x: 80,
    y: 74,
    statusText: "يعمل على مهمة",
    bubble: "أضبط الصوت وموازنة الفرقة",
    latestIdea:
      "توزيع السماعات وموازنة صوت الفنانين مع العازفين وفحص المعدات قبل بدء حفل الزواج.",
    valueSar: 155000,
  },
  {
    id: "khaled",
    name: "خالد",
    role: "منسق الحفلات وتشغيل الفرقة",
    zone: "تشغيل الحفلات",
    badge: "خ",
    badgeStyle: "bg-sky-400 text-zinc-950 border-sky-200",
    deskX: 50,
    deskY: 20,
    x: 49,
    y: 45,
    statusText: "في اجتماع",
    bubble: "أنسق جدول الحفل والوصول",
    latestIdea:
      "تنسيق مواعيد وصول مهندسي الصوت والعازفين والفنانين وتسلسل الفقرات طوال الحفل.",
    valueSar: 140000,
  },
  {
    id: "noura",
    name: "نورة",
    role: "مسؤولة عقود والتزامات الحفلات",
    zone: "العقود والالتزامات",
    badge: "ن",
    badgeStyle: "bg-purple-400 text-zinc-950 border-purple-200",
    deskX: 50,
    deskY: 80,
    x: 50,
    y: 80,
    statusText: "يعمل على مهمة",
    bubble: "أراجع بنود العقود والالتزامات",
    latestIdea:
      "ضبط بنود التعاقد مع أهل الحفل والمواهب لتوضيح المواعيد والالتزامات وحماية حقوق الطرفين.",
    valueSar: 125000,
  },
];

export default function OfficePage() {
  const [agents, setAgents] = useState<AgentNode[]>(INITIAL_AGENTS);
  const [selectedId, setSelectedId] = useState<string>("lena");
  const [running, setRunning] = useState<boolean>(true);
  const [promptText, setPromptText] = useState<string>("");

  const [tasks, setTasks] = useState<OfficeTask[]>([
    {
      id: "ot-1",
      title: "أفكار تسويقية لحجوزات حفلات الزواج وتطوير المواهب",
      owner: "لينا",
      output:
        "حملة تبرز التعاقد المريح مع أهل الحفل وتوفير الفرقة والعازفين ومهندسي الصوت.",
      valueSar: 95000,
      approved: false,
    },
    {
      id: "ot-2",
      title: "تجهيز جدول الحفل وموازنة الصوت للفرقة والعازفين",
      owner: "محمد",
      output:
        "فحص المعدات، ضبط التوزيع الصوتي، وتنسيق مواعيد الوصول قبل الحفل.",
      valueSar: 110000,
      approved: true,
    },
  ]);

  const [chats, setChats] = useState<ChatEntry[]>([
    {
      id: "c-1",
      who: "لينا",
      text: "جهزت أفكار تسويقية تركز على راحة أهل الحفل وتوفير الفرقة والعازفين ومهندسي الصوت.",
    },
    {
      id: "c-2",
      who: "عبدالعزيز",
      text: "أي طلب من أهل الحفل نجهز له عرض تعاقد واضح يحدد الفرقة والوقت والسعر.",
    },
    {
      id: "c-3",
      who: "محمد",
      text: "نضبط الصوت ونوازن بين الفنانين والعازفين قبل حضور الضيوف.",
    },
  ]);

  const selectedAgent =
    agents.find((a) => a.id === selectedId) || agents[0];

  const totalSar = agents.reduce((acc, a) => acc + a.valueSar, 0);

  useEffect(() => {
    if (!running) return;

    const timer = setInterval(() => {
      setAgents((prev) => {
        const idxA = Math.floor(Math.random() * prev.length);
        let idxB = Math.floor(Math.random() * prev.length);
        if (idxB === idxA) idxB = (idxA + 1) % prev.length;

        const a = prev[idxA];
        const b = prev[idxB];

        setChats((old) => [
          {
            id: `chat-${Date.now()}-${idxA}`,
            who: a.name,
            text: `يناقش ${b.name} حول (${a.bubble}) لتنفيذ العمل الفني.`,
          },
          ...old.slice(0, 6),
        ]);

        return prev.map((node, idx) => {
          if (idx === idxA) {
            const goMeeting = Math.random() > 0.5;
            return {
              ...node,
              x: goMeeting ? 43 + (idx % 3) * 6 : node.deskX,
              y: goMeeting ? 46 + (idx % 2) * 7 : node.deskY,
              statusText: goMeeting ? "في اجتماع" : "يعمل على مهمة",
              bubble: goMeeting
                ? `يناقش ${b.name} في الاجتماع`
                : "يعمل في قسمه",
            };
          }
          return node;
        });
      });
    }, 4000);

    return () => clearInterval(timer);
  }, [running]);

  const gatherInRoom = () => {
    setRunning(false);
    setAgents((prev) =>
      prev.map((node, idx) => ({
        ...node,
        x: 41 + (idx % 3) * 8,
        y: 45 + Math.floor(idx / 3) * 10,
        statusText: "في اجتماع",
        bubble: "في غرفة الاجتماعات",
      }))
    );
    setChats((old) => [
      {
        id: `m-${Date.now()}`,
        who: "وسام النغم",
        text: "اجتماع الفريق لمتابعة حفلات الزواج وتطوير المواهب الفنية.",
      },
      ...old.slice(0, 6),
    ]);
  };

  const spreadToDesks = () => {
    setAgents((prev) =>
      prev.map((node) => ({
        ...node,
        x: node.deskX,
        y: node.deskY,
        statusText: "يعمل على مهمة",
        bubble: "في مكانه يتابع العمل",
      }))
    );
    setRunning(true);
  };

  const handleSendCommand = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const clean = promptText.trim();
    if (!clean) return;

    const reply = `مخرج عملي من ${selectedAgent.name} بخصوص (${clean}): إعداد خطة واضحة للحفلات أو المواهب جاهزة للاعتماد.`;

    setAgents((prev) =>
      prev.map((node) =>
        node.id === selectedAgent.id
          ? {
              ...node,
              x: 48,
              y: 50,
              statusText: "يناقش فكرة",
              bubble: clean.slice(0, 20),
              latestIdea: reply,
              valueSar: node.valueSar + 25000,
            }
          : node
      )
    );

    setTasks((prev) => [
      {
        id: `t-${Date.now()}`,
        title: clean,
        owner: selectedAgent.name,
        output: reply,
        valueSar: 120000,
        approved: false,
      },
      ...prev,
    ]);

    setChats((prev) => [
      { id: `u-${Date.now()}`, who: "وسام النغم", text: clean },
      { id: `a-${Date.now() + 1}`, who: selectedAgent.name, text: reply },
      ...prev.slice(0, 5),
    ]);

    setPromptText("");
  };

  const approveTask = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, approved: true } : t))
    );
  };

  return (
    <div dir="rtl" className="min-h-screen bg-[#07090d] text-zinc-100">
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#07090d]/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-4">
          <div>
            <h1 className="text-base font-black text-white">
              وسام النغم القابضة — المقر التفاعلي الفني
            </h1>
            <p className="text-xs text-zinc-400">
              بإشراف وسام النغم • إدارة وتطوير المواهب وحفلات الزواج والفرقة والصوت
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={gatherInRoom}
              className="rounded-xl bg-amber-400 px-3.5 py-2 text-xs font-black text-zinc-950 hover:bg-amber-300"
            >
              اجتماع الفريق
            </button>
            <button
              type="button"
              onClick={spreadToDesks}
              className="rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-white hover:bg-white/10"
            >
              توزيع على الأقسام
            </button>
            <button
              type="button"
              onClick={() => setRunning((r) => !r)}
              className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2 text-xs font-bold text-emerald-300"
            >
              {running ? "الحركة تعمل" : "تشغيل الحركة"}
            </button>
            <Link
              href="/"
              className="rounded-xl border border-white/15 bg-zinc-900 px-3.5 py-2 text-xs font-semibold text-zinc-200 hover:bg-zinc-800"
            >
              الرئيسية ←
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-6 px-6 py-6">
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-zinc-900/60 p-4">
            <p className="text-xs text-zinc-400">قيمة العقود والحجوزات</p>
            <p className="mt-1 font-mono text-xl font-extrabold text-emerald-400">
              {totalSar.toLocaleString("ar-SA")} ر.س
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-zinc-900/60 p-4">
            <p className="text-xs text-zinc-400">أعضاء الفريق</p>
            <p className="mt-1 text-xl font-extrabold text-white">
              {agents.length} أعضاء
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-zinc-900/60 p-4">
            <p className="text-xs text-zinc-400">المهام والمخرجات</p>
            <p className="mt-1 text-xl font-extrabold text-amber-300">
              {tasks.length} مخرجات
            </p>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-8">
            <div className="relative h-[460px] w-full overflow-hidden rounded-3xl border border-white/10 bg-zinc-900/70">
              <div
                style={{ left: "50%", top: "50%" }}
                className="pointer-events-none absolute flex h-24 w-48 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-amber-400/50 bg-amber-400/10 text-xs font-bold text-amber-200"
              >
                غرفة الاجتماعات
              </div>

              {agents.map((agent) => {
                const active = agent.id === selectedAgent.id;
                return (
                  <button
                    key={agent.id}
                    type="button"
                    onClick={() => setSelectedId(agent.id)}
                    style={{ left: `${agent.x}%`, top: `${agent.y}%` }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 transition-all duration-700"
                  >
                    <div className="mb-1 max-w-[140px] truncate rounded-full border border-white/15 bg-zinc-950 px-2 py-0.5 text-[10px] text-zinc-200">
                      {agent.bubble}
                    </div>
                    <div
                      className={`mx-auto flex h-10 w-10 items-center justify-center rounded-full border-2 text-sm font-black ${
                        agent.badgeStyle
                      } ${active ? "ring-4 ring-white/50" : ""}`}
                    >
                      {agent.badge}
                    </div>
                    <span className="mt-1 block rounded bg-zinc-950/90 px-2 py-0.5 text-[10px] font-bold text-white">
                      {agent.name}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="rounded-3xl border border-white/10 bg-zinc-900/60 p-5">
              <h2 className="mb-3 text-sm font-extrabold text-amber-300">
                نقاشات الفريق
              </h2>
              <div className="space-y-2">
                {chats.map((c) => (
                  <div
                    key={c.id}
                    className="rounded-2xl border border-white/5 bg-black/40 p-3 text-xs"
                  >
                    <span className="font-bold text-white">{c.who}: </span>
                    <span className="text-zinc-300">{c.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <aside className="flex flex-col justify-between space-y-4 rounded-3xl border border-white/10 bg-zinc-900/70 p-5 lg:col-span-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-black text-white">
                  {selectedAgent.name}
                </h2>
                <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-xs font-bold text-emerald-300">
                  {selectedAgent.statusText}
                </span>
              </div>
              <p className="text-xs font-semibold text-amber-200">
                {selectedAgent.role}
              </p>
              <p className="text-xs text-zinc-400">القسم: {selectedAgent.zone}</p>
              <div className="rounded-2xl border border-white/10 bg-black/40 p-3.5 text-xs leading-relaxed text-zinc-200">
                {selectedAgent.latestIdea}
              </div>
            </div>

            <form
              onSubmit={handleSendCommand}
              className="space-y-2 border-t border-white/10 pt-4"
            >
              <label className="block text-xs font-bold text-white">
                اطلب فكرة أو مهمة من {selectedAgent.name}:
              </label>
              <input
                type="text"
                value={promptText}
                onChange={(e) => setPromptText(e.target.value)}
                placeholder="مثال: أفكار تسويقية لحجوزات الزواج..."
                className="w-full rounded-xl border border-white/15 bg-black/60 px-3 py-2.5 text-xs text-white placeholder-zinc-500 focus:border-amber-400 focus:outline-none"
              />
              <button
                type="submit"
                className="w-full rounded-xl bg-amber-400 py-2.5 text-xs font-black text-zinc-950 hover:bg-amber-300"
              >
                إرسال الطلب
              </button>
            </form>
          </aside>
        </div>

        <section className="rounded-3xl border border-white/10 bg-zinc-900/60 p-6">
          <h2 className="mb-4 text-base font-black text-white">
            سجل الأفكار والمهام
          </h2>
          <div className="grid gap-3 md:grid-cols-2">
            {tasks.map((task) => (
              <div
                key={task.id}
                className="flex flex-col justify-between gap-3 rounded-2xl border border-white/10 bg-black/40 p-4"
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
                  <p className="mt-1 text-xs text-zinc-300">{task.output}</p>
                </div>

                <div className="flex justify-end">
                  {task.approved ? (
                    <span className="rounded-lg bg-emerald-500/15 px-3 py-1 text-xs font-bold text-emerald-300">
                      معتمد
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => approveTask(task.id)}
                      className="rounded-lg bg-emerald-400 px-3 py-1 text-xs font-extrabold text-zinc-950 hover:bg-emerald-300"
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
