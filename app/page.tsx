"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";

type TrackFilter =
  | "الكل"
  | "إدارة وتطوير المواهب"
  | "تعهيد حفلات الزواج"
  | "الفرقة وهندسة الصوت";

type MemberInfo = {
  id: string;
  name: string;
  role: string;
  track: Exclude<TrackFilter, "الكل">;
  focus: string;
  sampleOutput: string;
  quickAsk: string;
  badge: string;
};

type ArtService = {
  code: string;
  title: string;
  track: Exclude<TrackFilter, "الكل">;
  desc: string;
};

type RequestRecord = {
  id: string;
  title: string;
  owner: string;
  track: string;
  output: string;
  amountSar: number;
  approved: boolean;
};

const BRAND_NAME = "وسام النغم القابضة";
const LEADER_NAME = "وسام النغم";
const PHONE_NUMBER = "0534999409";
const EMAIL_ADDRESS = "info@wissam.sa";

const TEAM: MemberInfo[] = [
  {
    id: "lena",
    name: "لينا",
    role: "صانعة أفكار تسويق الحفلات والمواهب",
    track: "تعهيد حفلات الزواج",
    focus: "توليد أفكار تسويقية ونصوص لجذب أهل الحفل وإبراز المواهب",
    sampleOutput:
      "فكرة تسويقية: إبراز راحة أهل الحفل عبر تعاقد واحد يشمل الفرقة الفنية والعازفين ومهندسي الصوت، مع نماذج من تطوير المواهب.",
    quickAsk: "أفكار تسويقية لجذب أهل الحفل لحجز الفرقة الفنية لحفلات الزواج",
    badge: "ل",
  },
  {
    id: "abdullah",
    name: "عبدالله",
    role: "مسؤول إدارة وتطوير المواهب الفنية",
    track: "إدارة وتطوير المواهب",
    focus: "تقييم المواهب وصقل أدائها وتجهيزها للبروفات والحفلات",
    sampleOutput:
      "خطة تطوير موهبة: تقييم مستوى الأداء، تحديد نقاط التطوير، عمل بروفات مع العازفين، وتجهيز الموهبة للمشاركات والحفلات.",
    quickAsk: "خطة إدارة وتطوير المواهب الفنية وتجهيزها للحفلات",
    badge: "ع",
  },
  {
    id: "abdulaziz",
    name: "عبدالعزيز",
    role: "مسؤول التعاقد مع أهل الحفل",
    track: "تعهيد حفلات الزواج",
    focus: "صياغة عروض التعاقد مع أهل الحفل وإتمام حجوزات الزواج",
    sampleOutput:
      "عرض متعهد حفلة زواج: تحديد الفرقة الفنية، العازفين، مهندسي الصوت، مدة الحفل، السعر، وآلية تثبيت الموعد.",
    quickAsk: "مسودة عرض تعاقد مع أهل الحفل لتعهد حفل زواج وتوفير الفرقة",
    badge: "ز",
  },
  {
    id: "mohammed",
    name: "محمد",
    role: "كبير مهندسي الصوت",
    track: "الفرقة وهندسة الصوت",
    focus: "هندسة الصوت وموازنة الفنانين والعازفين وتجهيز القاعة",
    sampleOutput:
      "خطة الصوت: معاينة مكان الحفل، توزيع السماعات، موازنة صوت الفنانين مع العازفين، وفحص الصوت قبل بدء الحفل.",
    quickAsk: "خطة هندسة الصوت وموازنة الفرقة والعازفين في حفل زواج",
    badge: "م",
  },
  {
    id: "khaled",
    name: "خالد",
    role: "منسق الحفلات وتشغيل الفرقة",
    track: "الفرقة وهندسة الصوت",
    focus: "تنسيق مواعيد الفرقة والعازفين ومهندسي الصوت وإدارة وقت الحفل",
    sampleOutput:
      "جدول تشغيل الحفل: وصول مهندسي الصوت والتركيب، وصول العازفين والفنانين، ترتيب الفقرات، والتنسيق مع أهل الحفل.",
    quickAsk: "جدول تشغيل كامل لحفل زواج وتنسيق الفرقة ومهندسي الصوت",
    badge: "خ",
  },
  {
    id: "noura",
    name: "نورة",
    role: "مسؤولة عقود والتزامات الحفلات",
    track: "تعهيد حفلات الزواج",
    focus: "توضيح بنود العقود والالتزامات بين المؤسسة وأهل الحفل والمواهب",
    sampleOutput:
      "بنود الاتفاق: توضيح مخرجات التعاقد، التوقيت، متطلبات الموقع، وآليات التأكيد لضمان وضوح الحقوق والالتزامات.",
    quickAsk: "أهم بنود التعاقد مع أهل الحفل لضمان وضوح الالتزامات",
    badge: "ن",
  },
];

const ART_SERVICES: ArtService[] = [
  {
    code: "ART-01",
    title: "إدارة وتطوير المواهب الفنية",
    track: "إدارة وتطوير المواهب",
    desc: "اكتشاف المواهب الفنية، تدريبها وتطوير أدائها، وتجهيزها للمشاركات والحفلات.",
  },
  {
    code: "ART-02",
    title: "متعهدي حفلات الزواج والتعاقد مع أهل الحفل",
    track: "تعهيد حفلات الزواج",
    desc: "التعاقد المباشر مع أهل الحفل لتعهد حفل الزواج وتنظيم المواعيد والالتزامات.",
  },
  {
    code: "ART-03",
    title: "توفير الفرقة الفنية (فنانون وعازفون)",
    track: "الفرقة وهندسة الصوت",
    desc: "توفير الفنانين والعازفين وتنسيق الفقرات الفنية بما يناسب حفل الزواج.",
  },
  {
    code: "ART-04",
    title: "هندسة الصوت وتجهيز وموازنة المعدات",
    track: "الفرقة وهندسة الصوت",
    desc: "توفير مهندسي الصوت لضبط التوزيع الصوتي، موازنة الأداء، وفحص المعدات.",
  },
];

const FILTERS: TrackFilter[] = [
  "الكل",
  "إدارة وتطوير المواهب",
  "تعهيد حفلات الزواج",
  "الفرقة وهندسة الصوت",
];

function generatePracticalOutput(memberName: string, promptText: string): string {
  return `مخرج عملي من ${memberName} بخصوص (${promptText}): تجهيز خطوات واضحة للتنفيذ، تحديد المسؤوليات، وجاهزية للمراجعة والاعتماد.`;
}

export default function HomePage() {
  const [selectedFilter, setSelectedFilter] = useState<TrackFilter>("الكل");
  const [selectedMemberName, setSelectedMemberName] = useState<string>("لينا");
  const [queryText, setQueryText] = useState<string>("");
  const [requestInput, setRequestInput] = useState<string>("");
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const [records, setRecords] = useState<RequestRecord[]>([
    {
      id: "r-1",
      title: "أفكار تسويقية لتعهد حفلات الزواج وتوفير الفرقة ومهندسي الصوت",
      owner: "لينا",
      track: "تعهيد حفلات الزواج",
      output:
        "3 زوايا تسويقية: راحة أهل الحفل بعقد متكامل، جودة الفرقة والعازفين، ودقة هندسة الصوت.",
      amountSar: 95000,
      approved: false,
    },
    {
      id: "r-2",
      title: "خطة إدارة وتطوير المواهب الفنية وتجهيزها للبروفات والحفلات",
      owner: "عبدالله",
      track: "إدارة وتطوير المواهب",
      output:
        "تقييم الموهبة، تطوير الأداء، إجراء بروفات مشتركة مع العازفين، وتجهيزها للمشاركات.",
      amountSar: 110000,
      approved: true,
    },
  ]);

  const filteredServices = useMemo(() => {
    const q = queryText.trim().toLowerCase();
    return ART_SERVICES.filter((item) => {
      const trackOk = selectedFilter === "الكل" || item.track === selectedFilter;
      const textOk =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.desc.toLowerCase().includes(q) ||
        item.track.toLowerCase().includes(q);
      return trackOk && textOk;
    });
  }, [selectedFilter, queryText]);

  const approvedTotalSar = useMemo(() => {
    return records
      .filter((r) => r.approved)
      .reduce((sum, r) => sum + r.amountSar, 250000);
  }, [records]);

  const addRequest = (textValue: string, memberName: string) => {
    const clean = textValue.trim();
    if (!clean) return;

    const chosen = TEAM.find((m) => m.name === memberName) || TEAM[0];
    const nextItem: RequestRecord = {
      id: `req-${Date.now()}`,
      title: clean,
      owner: chosen.name,
      track: chosen.track,
      output: generatePracticalOutput(chosen.name, clean),
      amountSar: 120000,
      approved: false,
    };

    setRecords((prev) => [nextItem, ...prev]);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!requestInput.trim()) return;
    addRequest(requestInput, selectedMemberName);
    setRequestInput("");
  };

  const handleApprove = (id: string) => {
    setRecords((prev) =>
      prev.map((item) => (item.id === id ? { ...item, approved: true } : item))
    );
  };

  const handleCopy = (label: string, value: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(value).catch(() => {});
    }
    setCopiedField(label);
    setTimeout(() => setCopiedField(null), 2000);
  };

  return (
    <div dir="rtl" className="min-h-screen bg-[#07090d] text-zinc-100">
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#07090d]/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-4">
          <div>
            <span className="block text-sm font-black text-white">
              {BRAND_NAME}
            </span>
            <span className="block text-xs text-amber-300">
              بإشراف {LEADER_NAME} • الأنشطة الفنية وحفلات الزواج
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href="#services"
              className="rounded-xl px-3 py-2 text-xs font-semibold text-zinc-300 hover:bg-white/5 hover:text-white"
            >
              الأنشطة الفنية
            </a>
            <a
              href="#team"
              className="rounded-xl px-3 py-2 text-xs font-semibold text-zinc-300 hover:bg-white/5 hover:text-white"
            >
              فريق العمل
            </a>
            <a
              href="#requests"
              className="rounded-xl px-3 py-2 text-xs font-semibold text-zinc-300 hover:bg-white/5 hover:text-white"
            >
              الأفكار والمهام
            </a>
            <Link
              href="/office"
              className="rounded-xl bg-amber-400 px-4 py-2 text-xs font-black text-zinc-950 hover:bg-amber-300"
            >
              المكتب التفاعلي ←
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-14 px-6 py-12">
        <section className="rounded-3xl border border-white/10 bg-zinc-900/60 p-8 text-center">
          <p className="inline-block rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-1 text-xs font-bold text-amber-300">
            النشاط الحالي: إدارة وتطوير المواهب الفنية ومتعهدي حفلات الزواج
          </p>
          <h1 className="mt-4 text-4xl font-black text-white sm:text-5xl">
            {BRAND_NAME}
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-zinc-300">
            نتعاقد مع أهل الحفل كمتعهدي حفلات زواج بتوفير الفرقة الفنية من
            فنانين وعازفين ومهندسي صوت، مع إدارة وتطوير المواهب الفنية.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/office"
              className="rounded-2xl bg-amber-400 px-6 py-3 text-sm font-black text-zinc-950 hover:bg-amber-300"
            >
              دخول المكتب التفاعلي
            </Link>
            <a
              href="#requests"
              className="rounded-2xl border border-white/15 bg-white/5 px-6 py-3 text-sm font-bold text-white hover:bg-white/10"
            >
              اطلب فكرة أو خطة
            </a>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-2xl border border-white/10 bg-black/40 p-3.5 text-right">
              <p className="text-[11px] text-zinc-400">قيمة الأعمال المعتمدة</p>
              <p className="mt-1 font-mono text-base font-extrabold text-emerald-400">
                {approvedTotalSar.toLocaleString("ar-SA")} ر.س
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-black/40 p-3.5 text-right">
              <p className="text-[11px] text-zinc-400">الأنشطة المعتمدة</p>
              <p className="mt-1 text-base font-extrabold text-white">
                {ART_SERVICES.length} أنشطة فنية
              </p>
            </div>
            <button
              type="button"
              onClick={() => handleCopy("phone", PHONE_NUMBER)}
              className="rounded-2xl border border-white/10 bg-black/40 p-3.5 text-right hover:border-amber-400/40"
            >
              <p className="text-[11px] text-zinc-400">
                الهاتف ({copiedField === "phone" ? "تم النسخ" : "نسخ"})
              </p>
              <p dir="ltr" className="mt-1 font-mono text-sm font-bold text-amber-300">
                {PHONE_NUMBER}
              </p>
            </button>
            <button
              type="button"
              onClick={() => handleCopy("email", EMAIL_ADDRESS)}
              className="rounded-2xl border border-white/10 bg-black/40 p-3.5 text-right hover:border-amber-400/40"
            >
              <p className="text-[11px] text-zinc-400">
                البريد ({copiedField === "email" ? "تم النسخ" : "نسخ"})
              </p>
              <p className="mt-1 truncate font-mono text-sm font-bold text-zinc-100">
                {EMAIL_ADDRESS}
              </p>
            </button>
          </div>
        </section>

        <section id="services" className="space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-black text-white">
                الأنشطة الفنية المعتمدة حالياً
              </h2>
              <p className="text-xs text-zinc-400">
                تم استبعاد أي أنشطة أخرى والتركيز على العمل الفني وحفلات الزواج
              </p>
            </div>
            <input
              type="text"
              value={queryText}
              onChange={(e) => setQueryText(e.target.value)}
              placeholder="ابحث في الأنشطة الفنية..."
              className="w-full rounded-xl border border-white/15 bg-zinc-900 px-4 py-2 text-xs text-white placeholder-zinc-500 focus:border-amber-400 focus:outline-none sm:w-64"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setSelectedFilter(f)}
                className={`rounded-xl px-3.5 py-2 text-xs font-bold ${
                  selectedFilter === f
                    ? "bg-amber-400 text-zinc-950"
                    : "border border-white/10 bg-zinc-900 text-zinc-300 hover:border-white/25"
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {filteredServices.map((srv) => (
              <div
                key={srv.code}
                className="rounded-2xl border border-white/10 bg-zinc-900/50 p-5"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="rounded-md border border-amber-400/30 bg-amber-400/10 px-2 py-0.5 font-mono font-bold text-amber-300">
                    {srv.code}
                  </span>
                  <span className="text-zinc-400">{srv.track}</span>
                </div>
                <h3 className="mt-3 text-base font-extrabold text-white">
                  {srv.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-300">
                  {srv.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section id="team" className="space-y-5">
          <div>
            <h2 className="text-2xl font-black text-white">
              فريق العمل والأفكار العملية
            </h2>
            <p className="text-xs text-zinc-400">
              أسماء مباشرة بدون ألقاب عائلية، ولكل عضو دور واضح وأفكار ومخرجات عملية
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {TEAM.map((member) => (
              <div
                key={member.id}
                className="flex flex-col justify-between rounded-3xl border border-white/10 bg-zinc-900/50 p-5"
              >
                <div>
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full border border-amber-400/30 bg-amber-400/10 text-sm font-black text-amber-300">
                      {member.badge}
                    </div>
                    <div>
                      <h3 className="text-base font-extrabold text-white">
                        {member.name}
                      </h3>
                      <p className="text-xs text-amber-200">{member.role}</p>
                    </div>
                  </div>
                  <p className="mt-3 text-xs text-zinc-400">{member.focus}</p>
                  <div className="mt-3 rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-3 text-xs text-zinc-200">
                    {member.sampleOutput}
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between gap-2 border-t border-white/10 pt-3">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedMemberName(member.name);
                      addRequest(member.quickAsk, member.name);
                    }}
                    className="rounded-xl bg-amber-400 px-3 py-1.5 text-xs font-extrabold text-zinc-950 hover:bg-amber-300"
                  >
                    اطلب فكرة منه
                  </button>
                  <Link
                    href="/office"
                    className="rounded-xl border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-zinc-200 hover:bg-white/10"
                  >
                    في المقر
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section
          id="requests"
          className="rounded-3xl border border-white/10 bg-zinc-900/60 p-6"
        >
          <h2 className="text-xl font-black text-white">
            اطلب فكرة أو خطة أو عرض من الفريق ({LEADER_NAME})
          </h2>

          <form
            onSubmit={handleSubmit}
            className="mt-4 flex flex-col gap-3 sm:flex-row"
          >
            <select
              value={selectedMemberName}
              onChange={(e) => setSelectedMemberName(e.target.value)}
              className="rounded-xl border border-white/15 bg-black/60 px-4 py-3 text-xs font-bold text-amber-200 focus:border-amber-400 focus:outline-none sm:w-48"
            >
              {TEAM.map((m) => (
                <option key={m.id} value={m.name} className="bg-zinc-950">
                  {m.name} - {m.role}
                </option>
              ))}
            </select>

            <input
              type="text"
              value={requestInput}
              onChange={(e) => setRequestInput(e.target.value)}
              placeholder="اكتب الفكرة التسويقية أو المهمة المطلوبة..."
              className="flex-1 rounded-xl border border-white/15 bg-black/60 px-4 py-3 text-xs text-white placeholder-zinc-500 focus:border-amber-400 focus:outline-none"
            />

            <button
              type="submit"
              className="rounded-xl bg-amber-400 px-6 py-3 text-xs font-black text-zinc-950 hover:bg-amber-300"
            >
              إرسال
            </button>
          </form>

          <div className="mt-5 space-y-3">
            {records.map((rec) => (
              <div
                key={rec.id}
                className="flex flex-col justify-between gap-3 rounded-2xl border border-white/10 bg-black/40 p-4 sm:flex-row sm:items-center"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="font-bold text-amber-300">
                      {rec.owner}
                    </span>
                    <span className="text-zinc-500">•</span>
                    <span className="text-zinc-400">{rec.track}</span>
                    <span className="text-zinc-500">•</span>
                    <span className="font-mono text-emerald-400">
                      {rec.amountSar.toLocaleString("ar-SA")} ر.س
                    </span>
                  </div>
                  <p className="text-sm font-bold text-white">{rec.title}</p>
                  <p className="text-xs text-zinc-300">{rec.output}</p>
                </div>

                {rec.approved ? (
                  <span className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-xs font-bold text-emerald-300">
                    معتمد
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleApprove(rec.id)}
                    className="rounded-xl bg-emerald-400 px-4 py-2 text-xs font-extrabold text-zinc-950 hover:bg-emerald-300"
                  >
                    اعتماد
                  </button>
                )}
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-black/60 py-8 text-center text-xs text-zinc-400">
        <p className="font-bold text-white">{BRAND_NAME}</p>
        <p className="mt-1">
          بإشراف {LEADER_NAME} • {PHONE_NUMBER} • {EMAIL_ADDRESS}
        </p>
      </footer>
    </div>
  );
}
