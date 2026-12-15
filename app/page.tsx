"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

type ArtTrackKey =
  | "الكل"
  | "إدارة وتطوير المواهب"
  | "تعهيد حفلات الزواج"
  | "الفرقة وهندسة الصوت";

type DeptFilter =
  | "الكل"
  | "التسويق والمواهب"
  | "تشغيل الحفلات والتعاقد"
  | "الفرقة والصوت";

type MemberCard = {
  id: string;
  name: string;
  role: string;
  department: Exclude<DeptFilter, "الكل">;
  focus: string;
  sampleOutput: string;
  quickRequest: string;
  badge: string;
};

type ArtActivity = {
  code: string;
  name: string;
  track: Exclude<ArtTrackKey, "الكل">;
  details: string;
};

type DecisionTask = {
  id: string;
  title: string;
  owner: string;
  department: string;
  outputNote: string;
  valueSar: number;
  status: "بانتظار وسام النغم" | "معتمد" | "قيد التنفيذ";
};

type PillarBox = {
  id: Exclude<ArtTrackKey, "الكل">;
  title: string;
  summary: string;
  leads: string[];
  badgeText: string;
  badgeStyle: string;
  promptExample: string;
};

const brandMeta = {
  displayName: "وسام النغم القابضة",
  legalName: "مؤسسة وسام النغم القابضة",
  leaderName: "وسام النغم",
  tagline:
    "إدارة وتطوير المواهب الفنية ومتعهدي حفلات الزواج — توفير الفرقة الفنية، العازفين، ومهندسي الصوت",
  phone: "0534999409",
  email: "info@wissam.sa",
  osTag: "WissamNexusOS",
};

const teamMembers: MemberCard[] = [
  {
    id: "lena",
    name: "لينا",
    role: "صانعة أفكار تسويق الحفلات والمواهب",
    department: "التسويق والمواهب",
    focus: "توليد أفكار تسويقية لجذب أهل الحفل وإبراز المواهب الفنية",
    sampleOutput:
      "فكرة تسويقية: إبراز راحة أهل الحفل عبر باقة متكاملة تضم الفرقة الفنية والعازفين ومهندسي الصوت، مع عرض نماذج من تطوير المواهب.",
    quickRequest:
      "عطني 3 أفكار تسويقية لجذب أهل الحفل لحجز فرقتنا الفنية لحفلات الزواج",
    badge: "ل",
  },
  {
    id: "abdullah",
    name: "عبدالله",
    role: "مسؤول تطوير المواهب الفنية",
    department: "التسويق والمواهب",
    focus: "صقل وتطوير المواهب الفنية وتجهيزها للأداء والبروفات والمشاركات",
    sampleOutput:
      "خطة تطوير موهبة: تقييم الأداء، تحديد نقاط التحسين، بروفات منتظمة مع العازفين، وتجهيز الموهبة للظهور في الحفلات.",
    quickRequest:
      "ضع خطة عملية لإدارة وتطوير موهبة فنية جديدة وتجهيزها للحفلات",
    badge: "ع",
  },
  {
    id: "abdulaziz",
    name: "عبدالعزيز",
    role: "مسؤول التعاقد مع أهل الحفل",
    department: "تشغيل الحفلات والتعاقد",
    focus: "تجهيز عروض التعاقد مع أهل الحفل وإتمام حجوزات حفلات الزواج",
    sampleOutput:
      "عرض متعهد حفلة زواج: تحديد الفرقة الفنية (فنانون + عازفون + مهندسو صوت)، مدة الحفل، السعر، وآلية تثبيت الموعد.",
    quickRequest:
      "جهز مسودة عرض تعاقد متكامل لأهل الحفل لحجز الفرقة الفنية ومهندسي الصوت",
    badge: "ز",
  },
  {
    id: "mohammed",
    name: "محمد",
    role: "كبير مهندسي الصوت",
    department: "الفرقة والصوت",
    focus: "تجهيز الصوت وموازنة صوت الفنانين والعازفين في حفلات الزواج",
    sampleOutput:
      "خطة الصوت: معاينة مكان الحفل، توزيع السماعات، موازنة صوت الفنانين مع العازفين، واختبار الصوت قبل بدء الحفل.",
    quickRequest:
      "جهز خطة هندسة الصوت وموازنة الفرقة والعازفين في حفل زواج",
    badge: "م",
  },
  {
    id: "khaled",
    name: "خالد",
    role: "منسق الحفلات والعمليات",
    department: "تشغيل الحفلات والتعاقد",
    focus: "تنسيق مواعيد الفرقة والعازفين ومهندسي الصوت وإدارة وقت الحفل",
    sampleOutput:
      "جدول تشغيل الحفل: وصول مهندسي الصوت والتركيب، وصول العازفين والفنانين، تسلسل الفقرات، والتنسيق مع أهل الحفل.",
    quickRequest:
      "رتب جدول تشغيل كامل لحفل زواج من لحظة التجهيز حتى ختام الفقرات",
    badge: "خ",
  },
  {
    id: "noura",
    name: "نورة",
    role: "مسؤولة عقود والتزامات الحفلات",
    department: "تشغيل الحفلات والتعاقد",
    focus: "تنظيم بنود التعاقد بين المؤسسة وأهل الحفل والمواهب والفرقة",
    sampleOutput:
      "بنود الاتفاق: توضيح مخرجات التعاقد، التوقيت، متطلبات الموقع، وآليات التأكيد لضمان وضوح الحقوق والالتزامات.",
    quickRequest:
      "اكتب أبرز البنود الواجب توضيحها في عقد التعاقد مع أهل الحفل",
    badge: "ن",
  },
  {
    id: "muneera",
    name: "منيرة",
    role: "مسؤولة تواصل أهل الحفل والمواهب",
    department: "تشغيل الحفلات والتعاقد",
    focus: "استقبال طلبات أهل الحفل وتنسيق تفضيلات الفقرات مع الفرقة",
    sampleOutput:
      "ملف متطلبات الحفل: تسجيل رغبات أهل الحفل في طبيعة الفقرات والبرنامج الفني وإيصالها للفنانين والعازفين.",
    quickRequest:
      "اكتب قائمة الأسئلة التي نجمعها من أهل الحفل قبل تثبيت البرنامج الفني",
    badge: "و",
  },
  {
    id: "rakan",
    name: "راكان",
    role: "منتج المحتوى والمقاطع الفنية",
    department: "التسويق والمواهب",
    focus: "إعداد سيناريوهات مقاطع تعريفية للفرقة الفنية وتطوير المواهب",
    sampleOutput:
      "سيناريو تعريفي: إبراز التناغم بين الفنانين والعازفين وجودة الصوت، مع تعريف مختصر بخدمة تعهد حفلات الزواج.",
    quickRequest:
      "اكتب سيناريو مقطع تعريفي قصير يبرز الفرقة الفنية ومهندسي الصوت",
    badge: "ك",
  },
  {
    id: "turki",
    name: "تركي",
    role: "منسق العازفين والبرنامج الفني",
    department: "الفرقة والصوت",
    focus: "تنظيم مشاركة العازفين وتسلسل الوصلات الفنية أثناء الحفل",
    sampleOutput:
      "تنسيق العازفين: توزيع الأدوار الموسيقية وترتيب الفقرات بسلاسة لتنسجم مع أداء الفنانين وأجواء الزواج.",
    quickRequest:
      "رتب آلية تنسيق العازفين وتسلسل الفقرات الفنية خلال حفل الزواج",
    badge: "ت",
  },
  {
    id: "faisal",
    name: "فيصل",
    role: "مهندس صوت ومعدات ميدانية",
    department: "الفرقة والصوت",
    focus: "تشغيل أنظمة الصوت والميكروفونات ومراقبتها أثناء الحفل",
    sampleOutput:
      "إدارة القنوات الصوتية: ضبط مستويات كل ميكروفون وآلة ومتابعة الصوت لحظة بلحظة طوال فترة الحفل.",
    quickRequest:
      "ما خطوات ضبط ومراقبة الصوت أثناء الحفل لضمان نقاء الصوت؟",
    badge: "ص",
  },
  {
    id: "sultan",
    name: "سلطان",
    role: "فني صيانة أجهزة الصوت والمعدات",
    department: "الفرقة والصوت",
    focus: "فحص وصيانة السماعات والميكروفونات والكيابل قبل الحفلات",
    sampleOutput:
      "صيانة وجاهزية: فحص السماعات، الميكروفونات، الكابلات، وتجهيز قطع بديلة قبل انطلاق أي حفل.",
    quickRequest:
      "أعطني قائمة فحص وصيانة أجهزة الصوت قبل خروج الفرقة للحفل",
    badge: "ط",
  },
  {
    id: "fahad",
    name: "فهد",
    role: "مشرف الحوكمة والالتزامات",
    department: "تشغيل الحفلات والتعاقد",
    focus: "ضبط الالتزامات التعاقدية وحماية حقوق المؤسسة وأهل الحفل والمواهب",
    sampleOutput:
      "ضبط الالتزامات: مراجعة التزامات المواعيد والتجهيز وتوثيق الاتفاقات بوضوح قبل بدء التنفيذ.",
    quickRequest:
      "ما أهم الضوابط لضمان التزام الطرفين في عقود الحفلات والمواهب؟",
    badge: "ف",
  },
  {
    id: "sara",
    name: "سارة",
    role: "مسؤولة الجاهزية وتفادي الأعطال",
    department: "الفرقة والصوت",
    focus: "التأكد من جاهزية التجهيزات ووجود خطط بديلة لأي طارئ",
    sampleOutput:
      "جاهزية وطوارئ: مراجعة التجهيزات الاحتياطية وسرعة المعالجة لأي خلل صوتي أو تشغيلي قبل أو أثناء الحفل.",
    quickRequest:
      "اكتب خطة بديلة سريعة لتفادي أي تعطل صوتي أثناء حفل الزواج",
    badge: "س",
  },
  {
    id: "reem",
    name: "ريم",
    role: "محللة الطلب ومواسم الزواج",
    department: "التسويق والمواهب",
    focus: "قراءة طلبات أهل الحفل وتحديد أكثر الفترات والباقات طلباً",
    sampleOutput:
      "قراءة الطلب: متابعة أكثر الأسئلة والباقات التي يطلبها أهل الحفل لتطوير العروض والحملات التسويقية.",
    quickRequest:
      "كيف نتابع طلبات أهل الحفل ونحدد أكثر الباقات والفترات طلباً؟",
    badge: "ر",
  },
  {
    id: "nawaf",
    name: "نواف",
    role: "مسؤول متابعة الحجوزات وخدمة العملاء",
    department: "تشغيل الحفلات والتعاقد",
    focus: "متابعة حجوزات أهل الحفل وتأكيد التفاصيل حتى يوم الزواج",
    sampleOutput:
      "متابعة الحجز: التواصل الدوري مع أهل الحفل لتأكيد المواعيد والتفاصيل الفنية قبل موعد الزواج بوقت كافٍ.",
    quickRequest:
      "رتب خطوات متابعة الحجز مع أهل الحفل من أول استفسار حتى يوم الزواج",
    badge: "ق",
  },
];

const deptFilters: DeptFilter[] = [
  "الكل",
  "التسويق والمواهب",
  "تشغيل الحفلات والتعاقد",
  "الفرقة والصوت",
];

const artPillars: PillarBox[] = [
  {
    id: "إدارة وتطوير المواهب",
    title: "إدارة وتطوير المواهب الفنية",
    summary:
      "اكتشاف المواهب الفنية، تدريبها وتطوير أدائها، وتجهيزها للمشاركات والحفلات ضمن منظومة عمل منظمة.",
    leads: ["عبدالله", "لينا", "راكان"],
    badgeText: "تطوير المواهب",
    badgeStyle: "bg-purple-500/15 text-purple-300 border-purple-400/30",
    promptExample:
      "خطة متكاملة لإدارة وتطوير المواهب الفنية وتجهيزها للبروفات والحفلات",
  },
  {
    id: "تعهيد حفلات الزواج",
    title: "متعهدي حفلات الزواج والتعاقد مع أهل الحفل",
    summary:
      "التعاقد المباشر مع أهل الحفل لتعهد حفل الزواج وتوفير الفرقة الفنية الكاملة وتنسيق البرنامج والمواعيد.",
    leads: ["عبدالعزيز", "خالد", "نورة"],
    badgeText: "حفلات الزواج",
    badgeStyle: "bg-amber-400/15 text-amber-300 border-amber-400/30",
    promptExample:
      "صياغة عرض وتعاقد متكامل مع أهل الحفل لتعهد حفل زواج وتوفير الفرقة الفنية",
  },
  {
    id: "الفرقة وهندسة الصوت",
    title: "الفرقة الفنية، الفنانون، العازفون، ومهندسو الصوت",
    summary:
      "توفير الفنانين والعازفين وتجهيز هندسة الصوت وموازنة الأجهزة والصيانة لضمان تجربة فنية متكاملة في الحفل.",
    leads: ["محمد", "تركي", "فيصل"],
    badgeText: "الفرقة والصوت",
    badgeStyle: "bg-emerald-500/15 text-emerald-300 border-emerald-400/30",
    promptExample:
      "خطة توفير الفرقة الفنية والعازفين ومهندسي الصوت وتجهيز القاعة لحفل زواج",
  },
];

const artActivities: ArtActivity[] = [
  {
    code: "ART-01",
    name: "إدارة وتطوير المواهب الفنية",
    track: "إدارة وتطوير المواهب",
    details:
      "رعاية المواهب، تدريبها، وتطوير قدراتها الفنية وتجهيزها للمشاركات والحفلات.",
  },
  {
    code: "ART-02",
    name: "متعهدي حفلات الزواج والتعاقد مع أهل الحفل",
    track: "تعهيد حفلات الزواج",
    details:
      "إبرام العقود المباشرة مع أهل الحفل لتعهد حفل الزواج وتنظيم الالتزامات والمواعيد.",
  },
  {
    code: "ART-03",
    name: "توفير الفرقة الفنية (فنانون وعازفون)",
    track: "الفرقة وهندسة الصوت",
    details:
      "توفير الفنانين والعازفين وتنسيق الفقرات والوصلات الفنية بما يناسب حفل الزواج.",
  },
  {
    code: "ART-04",
    name: "هندسة الصوت وتجهيز وموازنة المعدات الصوتية",
    track: "الفرقة وهندسة الصوت",
    details:
      "توفير مهندسي الصوت لضبط التوزيع الصوتي، موازنة الأداء، وفحص وصيانة الأجهزة.",
  },
];

const trackFilters: ArtTrackKey[] = [
  "الكل",
  "إدارة وتطوير المواهب",
  "تعهيد حفلات الزواج",
  "الفرقة وهندسة الصوت",
];

function createArtOutput(member: MemberCard, requestText: string): string {
  if (member.id === "lena") {
    return `أفكار تسويقية لـ (${requestText}): 1) إبراز راحة أهل الحفل عبر توفير الفرقة الفنية والعازفين ومهندسي الصوت في عقد واحد. 2) عرض قصص تطوير المواهب الفنية. 3) تقديم عرض واضح ومباشر لحجوزات الزواج.`;
  }
  if (member.id === "abdullah") {
    return `خطة تطوير مواهب لـ (${requestText}): تقييم الموهبة، تدريب الأداء، إجراء بروفات مشتركة مع العازفين، وتجهيز الموهبة للمشاركات والحفلات.`;
  }
  if (
    member.id === "abdulaziz" ||
    member.id === "khaled" ||
    member.id === "noura" ||
    member.id === "muneera" ||
    member.id === "nawaf"
  ) {
    return `تجهيز لحفلات الزواج بخصوص (${requestText}): توضيح التعاقد مع أهل الحفل، توفير الفرقة الفنية والعازفين ومهندسي الصوت، وتنظيم الجدول والمتابعة.`;
  }
  if (
    member.id === "mohammed" ||
    member.id === "turki" ||
    member.id === "faisal" ||
    member.id === "sultan" ||
    member.id === "sara"
  ) {
    return `تجهيز فني وصوتي لـ (${requestText}): تنسيق العازفين والفقرات، فحص وصيانة المعدات، وضبط هندسة الصوت لضمان جودة الأداء في الحفل.`;
  }
  return `مخرج عملي من ${member.name} بخصوص (${requestText}): تجهيز خطوة واضحة ضمن ${member.department} للأنشطة الفنية وحفلات الزواج.`;
}

export default function ArtsOnlyHomePage() {
  const [selectedTrack, setSelectedTrack] = useState<ArtTrackKey>("الكل");
  const [selectedDept, setSelectedDept] = useState<DeptFilter>("الكل");
  const [chosenMemberName, setChosenMemberName] = useState<string>("لينا");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [requestInput, setRequestInput] = useState<string>("");
  const [activePillarId, setActivePillarId] =
    useState<Exclude<ArtTrackKey, "الكل">>("تعهيد حفلات الزواج");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const [decisions, setDecisions] = useState<DecisionTask[]>([
    {
      id: "d-art-1",
      title: "أفكار تسويقية لتعهد حفلات الزواج وتوفير الفرقة ومهندسي الصوت",
      owner: "لينا",
      department: "التسويق والمواهب",
      outputNote:
        "3 أفكار تسويقية تركز على سهولة التعاقد مع أهل الحفل وتوفير الفنانين والعازفين ومهندسي الصوت.",
      valueSar: 95000,
      status: "بانتظار وسام النغم",
    },
    {
      id: "d-art-2",
      title: "خطة إدارة وتطوير المواهب الفنية وتجهيزها للبروفات والحفلات",
      owner: "عبدالله",
      department: "التسويق والمواهب",
      outputNote:
        "تقييم المواهب وتطوير أدائها وربطها ببروفات الفرقة والعازفين قبل المشاركات.",
      valueSar: 110000,
      status: "قيد التنفيذ",
    },
  ]);

  const activePillar =
    artPillars.find((p) => p.id === activePillarId) || artPillars[0];

  const filteredMembers = useMemo(() => {
    if (selectedDept === "الكل") return teamMembers;
    return teamMembers.filter((m) => m.department === selectedDept);
  }, [selectedDept]);

  const filteredActivities = useMemo(() => {
    return artActivities.filter((item) => {
      const okTrack = selectedTrack === "الكل" || item.track === selectedTrack;
      const q = searchQuery.trim().toLowerCase();
      const okQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.details.toLowerCase().includes(q) ||
        item.track.toLowerCase().includes(q);
      return okTrack && okQuery;
    });
  }, [selectedTrack, searchQuery]);

  const approvedTotalSar = useMemo(() => {
    return decisions
      .filter((d) => d.status === "معتمد")
      .reduce((sum, d) => sum + d.valueSar, 320000);
  }, [decisions]);

  const sendRequest = (customText?: string, memberOverride?: string) => {
    const text = (customText ?? requestInput).trim();
    if (!text) return;

    const target =
      teamMembers.find((m) => m.name === (memberOverride ?? chosenMemberName)) ||
      teamMembers[0];

    const newItem: DecisionTask = {
      id: `req-${Date.now()}`,
      title: text,
      owner: target.name,
      department: target.department,
      outputNote: createArtOutput(target, text),
      valueSar: 120000,
      status: "بانتظار وسام النغم",
    };

    setDecisions((prev) => [newItem, ...prev]);
    if (!customText) setRequestInput("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendRequest();
  };

  const handleApprove = (id: string) => {
    setDecisions((prev) =>
      prev.map((d) => (d.id === id ? { ...d, status: "معتمد" } : d))
    );
  };

  const copyContact = async (key: string, val: string) => {
    try {
      await navigator.clipboard.writeText(val);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      setCopiedKey(null);
    }
  };

  return (
    <div
      dir="rtl"
      className="min-h-screen bg-[#06080c] text-zinc-100 selection:bg-amber-400 selection:text-zinc-950"
    >
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#06080c]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-4">
          <a href="#top" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-amber-400/40 bg-gradient-to-br from-amber-400/20 via-amber-500/10 to-emerald-500/10 font-mono text-xs font-black text-amber-300">
              WN
            </div>
            <div>
              <span className="block text-sm font-extrabold text-white">
                {brandMeta.displayName}
              </span>
              <span className="block font-mono text-[10px] text-amber-300/80">
                {brandMeta.osTag} • ARTS & WEDDINGS
              </span>
            </div>
          </a>

          <nav className="flex flex-wrap items-center gap-2">
            <a
              href="#art-activities"
              className="rounded-xl px-3.5 py-2 text-xs font-semibold text-zinc-300 transition hover:bg-white/5 hover:text-white"
            >
              الأنشطة الفنية ({artActivities.length})
            </a>
            <a
              href="#team-section"
              className="rounded-xl px-3.5 py-2 text-xs font-semibold text-zinc-300 transition hover:bg-white/5 hover:text-white"
            >
              فريق العمل ({teamMembers.length})
            </a>
            <a
              href="#requests-desk"
              className="rounded-xl px-3.5 py-2 text-xs font-semibold text-zinc-300 transition hover:bg-white/5 hover:text-white"
            >
              الأفكار والمهام
            </a>
            <Link
              href="/office"
              className="mr-1 inline-flex items-center gap-2 rounded-xl bg-gradient-to-l from-amber-400 via-amber-300 to-yellow-200 px-4 py-2.5 text-xs font-black text-zinc-950 shadow-lg shadow-amber-500/20 transition hover:scale-[1.02]"
            >
              <span className="h-2 w-2 animate-ping rounded-full bg-zinc-950" />
              دخول المكتب التفاعلي الحي
            </Link>
          </nav>
        </div>
      </header>

      <section
        id="top"
        className="relative overflow-hidden border-b border-white/10"
      >
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-1/2 top-6 h-[440px] w-[860px] -translate-x-1/2 rounded-full bg-gradient-to-r from-amber-500/15 via-amber-300/10 to-emerald-500/15 blur-[140px]" />
          <div
            className="absolute inset-0 opacity-[0.14]"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)",
              backgroundSize: "48px 48px",
            }}
          />
        </div>

        <div className="relative mx-auto flex max-w-6xl flex-col items-center px-6 py-20 text-center sm:py-28">
          <div className="mb-6 inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-1.5 text-xs font-semibold text-amber-200">
            <span className="h-2 w-2 rounded-full bg-amber-400" />
            بإشراف {brandMeta.leaderName} • الأنشطة الفنية فقط حالياً: مواهب فنية
            وحفلات زواج
          </div>

          <h1 className="bg-gradient-to-b from-white via-amber-50 to-amber-200/75 bg-clip-text text-4xl font-black tracking-tight text-transparent sm:text-6xl lg:text-7xl">
            {brandMeta.displayName}
          </h1>

          <p className="mt-4 text-base font-bold text-amber-300 sm:text-xl">
            {brandMeta.tagline}
          </p>

          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
            نركز حالياً على إدارة وتطوير المواهب الفنية، والتعاقد مع أهل
            الحفل كمتعهدي حفلات زواج بتوفير الفرقة الفنية المتكاملة من
            فنانين، عازفين، ومهندسي صوت.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/office"
              className="inline-flex items-center gap-2.5 rounded-2xl bg-gradient-to-l from-amber-400 via-amber-300 to-yellow-200 px-7 py-4 text-sm font-black text-zinc-950 shadow-xl shadow-amber-500/20 transition hover:scale-[1.03]"
            >
              المكتب التفاعلي وحركة الفريق
              <span aria-hidden="true">←</span>
            </Link>

            <a
              href="#team-section"
              className="rounded-2xl border border-amber-400/30 bg-amber-400/10 px-7 py-4 text-sm font-bold text-amber-200 transition hover:bg-amber-400/20"
            >
              أفكار ومهام الفريق
            </a>

            <a
              href="#art-activities"
              className="rounded-2xl border border-white/15 bg-white/5 px-6 py-4 text-sm font-semibold text-zinc-200 backdrop-blur transition hover:border-white/30 hover:bg-white/10"
            >
              الأنشطة الفنية ({artActivities.length})
            </a>
          </div>

          <div className="mt-14 grid w-full max-w-5xl grid-cols-2 gap-3 rounded-3xl border border-white/10 bg-zinc-900/65 p-4 backdrop-blur-xl lg:grid-cols-4">
            <div className="rounded-2xl border border-white/5 bg-black/40 p-4 text-right">
              <p className="text-[11px] text-zinc-500">قيمة العقود المعتمدة</p>
              <p className="mt-1 font-mono text-lg font-extrabold text-emerald-400">
                {approvedTotalSar.toLocaleString("ar-SA")} ر.س
              </p>
            </div>

            <div className="rounded-2xl border border-white/5 bg-black/40 p-4 text-right">
              <p className="text-[11px] text-zinc-500">النشاط الحالي</p>
              <p className="mt-1 text-lg font-extrabold text-white">
                الفني وحفلات الزواج
              </p>
            </div>

            <button
              type="button"
              onClick={() => copyContact("phone", brandMeta.phone)}
              className="group rounded-2xl border border-white/5 bg-black/40 p-4 text-right transition hover:border-amber-400/40"
            >
              <div className="flex items-center justify-between text-[11px] text-zinc-500">
                <span>رقم التواصل</span>
                <span className="text-amber-300 opacity-80 group-hover:opacity-100">
                  {copiedKey === "phone" ? "تم النسخ ✓" : "نسخ"}
                </span>
              </div>
              <p
                dir="ltr"
                className="mt-1 font-mono text-base font-extrabold text-amber-300"
              >
                {brandMeta.phone}
              </p>
            </button>

            <button
              type="button"
              onClick={() => copyContact("email", brandMeta.email)}
              className="group rounded-2xl border border-white/5 bg-black/40 p-4 text-right transition hover:border-amber-400/40"
            >
              <div className="flex items-center justify-between text-[11px] text-zinc-500">
                <span>البريد الإلكتروني</span>
                <span className="text-amber-300 opacity-80 group-hover:opacity-100">
                  {copiedKey === "email" ? "تم النسخ ✓" : "نسخ"}
                </span>
              </div>
              <p className="mt-1 truncate font-mono text-sm font-extrabold text-zinc-100">
                {brandMeta.email}
              </p>
            </button>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-7xl space-y-16 px-6 py-16">
        <section id="art-activities" className="space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="font-mono text-xs text-amber-300">
                ARTS & WEDDINGS FOCUS
              </span>
              <h2 className="mt-1 text-2xl font-black text-white sm:text-3xl">
                الأنشطة الفنية المعتمدة حالياً ({filteredActivities.length})
              </h2>
            </div>

            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ابحث في الأنشطة الفنية..."
              className="w-full rounded-xl border border-white/15 bg-zinc-900/80 px-4 py-2.5 text-xs text-white placeholder-zinc-500 focus:border-amber-400 focus:outline-none sm:w-72"
            />
          </div>

          <div className="grid gap-4 lg:grid-cols-3">
            {artPillars.map((box) => {
              const selected = activePillar.id === box.id;
              return (
                <button
                  key={box.id}
                  type="button"
                  onClick={() => setActivePillarId(box.id)}
                  className={`flex flex-col justify-between rounded-3xl border p-6 text-right transition ${
                    selected
                      ? "border-amber-400/60 bg-gradient-to-b from-amber-400/10 to-zinc-900/90"
                      : "border-white/10 bg-zinc-900/50 hover:border-white/20 hover:bg-zinc-900/80"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`rounded-lg border px-2.5 py-1 text-[11px] font-bold ${box.badgeStyle}`}
                      >
                        {box.badgeText}
                      </span>
                      {selected && (
                        <span className="text-[11px] font-bold text-amber-300">
                          ● محدد
                        </span>
                      )}
                    </div>
                    <h3 className="mt-4 text-lg font-extrabold text-white">
                      {box.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                      {box.summary}
                    </p>
                  </div>
                  <div className="mt-5 border-t border-white/10 pt-3">
                    <p className="text-[11px] text-zinc-500">المسؤولون:</p>
                    <p className="mt-1 text-xs font-semibold text-zinc-200">
                      {box.leads.join(" • ")}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-amber-400/25 bg-zinc-900/70 p-5 sm:flex-row sm:items-center">
            <div className="space-y-1">
              <p className="text-xs font-bold text-amber-300">
                المسار المحدد: {activePillar.title}
              </p>
              <p className="text-xs text-zinc-300">
                {activePillar.promptExample}
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() =>
                  sendRequest(activePillar.promptExample, activePillar.leads[0])
                }
                className="rounded-xl bg-amber-400 px-4 py-2.5 text-xs font-extrabold text-zinc-950 transition hover:bg-amber-300"
              >
                اطلب الفكرة أو الخطة الآن
              </button>
              <Link
                href="/office"
                className="rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-white/10"
              >
                شاهد الفريق في المقر ←
              </Link>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {trackFilters.map((track) => (
              <button
                key={track}
                type="button"
                onClick={() => setSelectedTrack(track)}
                className={`rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                  selectedTrack === track
                    ? "bg-amber-400 text-zinc-950"
                    : "border border-white/10 bg-zinc-900/60 text-zinc-300 hover:border-white/25"
                }`}
              >
                {track}
              </button>
            ))}
          </div>

          {filteredActivities.length === 0 ? (
            <div className="rounded-2xl border border-white/10 bg-zinc-900/40 p-8 text-center text-xs text-zinc-400">
              لا توجد أنشطة مطابقة للبحث.
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {filteredActivities.map((act) => (
                <div
                  key={act.code}
                  className="rounded-2xl border border-white/10 bg-zinc-900/45 p-5 transition hover:border-amber-400/35 hover:bg-zinc-900/75"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="rounded-lg border border-amber-400/25 bg-amber-400/10 px-2.5 py-0.5 font-mono font-bold text-amber-300">
                      {act.code}
                    </span>
                    <span className="text-[11px] text-zinc-400">
                      {act.track}
                    </span>
                  </div>
                  <h3 className="mt-3 text-base font-extrabold text-white">
                    {act.name}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-300">
                    {act.details}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>

        <section id="team-section" className="space-y-6">
          <div>
            <span className="font-mono text-xs text-amber-300">
              PRACTICAL TEAM & IDEAS
            </span>
            <h2 className="mt-1 text-2xl font-black text-white sm:text-3xl">
              فريق العمل الفني وحفلات الزواج ({filteredMembers.length})
            </h2>
            <p className="mt-1 text-xs text-zinc-400">
              أسماء مباشرة ودور واضح لكل عضو في تطوير المواهب، التعاقد مع أهل
              الحفل، توفير الفرقة الفنية، العازفين، ومهندسي الصوت.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {deptFilters.map((dept) => (
              <button
                key={dept}
                type="button"
                onClick={() => setSelectedDept(dept)}
                className={`rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                  selectedDept === dept
                    ? "bg-amber-400 text-zinc-950"
                    : "border border-white/10 bg-zinc-900/60 text-zinc-300 hover:border-white/25"
                }`}
              >
                {dept}
              </button>
            ))}
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredMembers.map((member) => {
              const active = chosenMemberName === member.name;
              return (
                <article
                  key={member.id}
                  className={`flex flex-col justify-between rounded-3xl border p-6 transition ${
                    active
                      ? "border-amber-400/60 bg-gradient-to-b from-amber-400/10 to-zinc-900/90"
                      : "border-white/10 bg-zinc-900/50 hover:border-white/20 hover:bg-zinc-900/80"
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-amber-400/30 bg-amber-400/10 text-sm font-black text-amber-300">
                          {member.badge}
                        </div>
                        <div>
                          <h3 className="text-base font-extrabold text-white">
                            {member.name}
                          </h3>
                          <p className="text-xs font-semibold text-amber-200/90">
                            {member.role}
                          </p>
                        </div>
                      </div>
                      <span className="rounded-lg border border-white/10 bg-black/40 px-2.5 py-1 text-[10px] font-semibold text-zinc-400">
                        {member.department}
                      </span>
                    </div>

                    <p className="mt-3.5 text-xs text-zinc-400">
                      <span className="text-zinc-500">يركز على: </span>
                      <span className="text-zinc-200">{member.focus}</span>
                    </p>

                    <div className="mt-3.5 rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-3.5 text-xs">
                      <span className="block font-bold text-emerald-300">
                        نموذج مخرج عملي:
                      </span>
                      <p className="mt-1 leading-relaxed text-zinc-200">
                        {member.sampleOutput}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-2 border-t border-white/10 pt-4">
                    <button
                      type="button"
                      onClick={() => {
                        setChosenMemberName(member.name);
                        sendRequest(member.quickRequest, member.name);
                      }}
                      className="rounded-xl bg-amber-400 px-3.5 py-2 text-xs font-extrabold text-zinc-950 transition hover:bg-amber-300"
                    >
                      اطلب فكرة منه
                    </button>
                    <Link
                      href="/office"
                      className="rounded-xl border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-semibold text-zinc-200 transition hover:bg-white/10"
                    >
                      شوفه في المقر
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section
          id="requests-desk"
          className="rounded-3xl border border-white/10 bg-gradient-to-b from-zinc-900/90 to-black/80 p-6 sm:p-8"
        >
          <div>
            <span className="font-mono text-xs text-amber-300">
              IDEAS & WORK QUEUE
            </span>
            <h2 className="mt-1 text-xl font-black text-white sm:text-2xl">
              اطلب فكرة أو خطة أو عرض من الفريق ({brandMeta.leaderName})
            </h2>
            <p className="mt-1 text-xs text-zinc-400">
              اختر عضو الفريق واكتب طلبك لتوليد المخرج العملي واعتماده.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="mt-5 flex flex-col gap-3 lg:flex-row"
          >
            <select
              value={chosenMemberName}
              onChange={(e) => setChosenMemberName(e.target.value)}
              aria-label="اختيار عضو الفريق"
              className="rounded-2xl border border-white/15 bg-black/60 px-4 py-3.5 text-xs font-bold text-amber-200 focus:border-amber-400 focus:outline-none lg:w-64"
            >
              {teamMembers.map((m) => (
                <option
                  key={m.id}
                  value={m.name}
                  className="bg-zinc-950 text-white"
                >
                  {m.name} — {m.role}
                </option>
              ))}
            </select>

            <input
              type="text"
              value={requestInput}
              onChange={(e) => setRequestInput(e.target.value)}
              placeholder={`مثال: عطني أفكار تسويقية لحجز الفرقة في الزواج مع ${chosenMemberName}...`}
              className="flex-1 rounded-2xl border border-white/15 bg-black/60 px-4 py-3.5 text-sm text-white placeholder-zinc-500 focus:border-amber-400 focus:outline-none"
            />
            <button
              type="submit"
              className="rounded-2xl bg-gradient-to-l from-amber-400 to-amber-300 px-7 py-3.5 text-sm font-black text-zinc-950 transition hover:brightness-110"
            >
              إرسال الطلب
            </button>
          </form>

          <div className="mt-6 space-y-3">
            {decisions.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-black/45 p-4 sm:flex-row sm:items-center"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="font-bold text-amber-300">
                      {item.owner}
                    </span>
                    <span className="text-zinc-600">•</span>
                    <span className="text-zinc-400">{item.department}</span>
                    <span className="text-zinc-600">•</span>
                    <span className="font-mono font-bold text-emerald-400">
                      {item.valueSar.toLocaleString("ar-SA")} ر.س
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-white">{item.title}</h3>
                  <p className="text-xs leading-relaxed text-zinc-300">
                    {item.outputNote}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-2.5">
                  {item.status === "بانتظار وسام النغم" ? (
                    <button
                      type="button"
                      onClick={() => handleApprove(item.id)}
                      className="rounded-xl bg-emerald-400 px-4 py-2 text-xs font-extrabold text-zinc-950 transition hover:bg-emerald-300"
                    >
                      اعتماد
                    </button>
                  ) : (
                    <span className="rounded-xl border border-emerald-500/30 bg-emerald-500/15 px-3 py-1.5 text-xs font-bold text-emerald-300">
                      {item.status}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-black/60 py-10 text-center text-xs text-zinc-400">
        <p className="text-sm font-black text-white">{brandMeta.legalName}</p>
        <p className="mt-1.5">
          بإشراف: {brandMeta.leaderName} • هاتف:{" "}
          <span dir="ltr" className="font-mono text-amber-300">
            {brandMeta.phone}
          </span>{" "}
          • البريد الإلكتروني:{" "}
          <span className="font-mono text-zinc-200">{brandMeta.email}</span>
        </p>
      </footer>
    </div>
  );
}
