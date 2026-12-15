"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type MemberState = "في اجتماع" | "يعمل على مهمة" | "يراجع ملفاً" | "يناقش فكرة";

type TeamMember = {
  id: string;
  name: string;
  role: string;
  department: string;
  focus: string;
  deliverableType: string;
  badge: string;
  badgeClass: string;
  state: MemberState;
  deskX: number;
  deskY: number;
  x: number;
  y: number;
  activeTask: string;
  bubble: string;
  latestOutput: string;
  dealValueSar: number;
};

type WorkItem = {
  id: string;
  title: string;
  owner: string;
  department: string;
  summary: string;
  valueSar: number;
  status: "بانتظار وسام النغم" | "قيد التنفيذ" | "معتمد";
};

type RoomNote = {
  id: string;
  from: string;
  area: string;
  message: string;
  when: string;
};

const initialTeam: TeamMember[] = [
  {
    id: "khaled",
    name: "خالد",
    role: "منسق الحفلات والعمليات",
    department: "تشغيل الحفلات والتعاقد",
    focus: "تنسيق حجوزات حفلات الزواج ومواعيد البروفات والوصول للموقع",
    deliverableType: "جدول تشغيل حفل ومواعيد",
    badge: "خ",
    badgeClass: "bg-sky-400 text-zinc-950 border-sky-200",
    state: "في اجتماع",
    deskX: 34,
    deskY: 22,
    x: 45,
    y: 48,
    activeTask: "ترتيب جدول وصول الفرقة ومهندسي الصوت قبل موعد الزواج",
    bubble: "نضبط جدول الحفل والمواعيد",
    latestOutput:
      "تثبيت جدول واضح للحفل: وصول مهندسي الصوت أولاً، اختبار الأجهزة، ثم بدء فقرات الفنانين والعازفين في الوقت المحدد.",
    dealValueSar: 185000,
  },
  {
    id: "noura",
    name: "نورة",
    role: "مسؤولة عقود أهل الحفل",
    department: "تشغيل الحفلات والتعاقد",
    focus: "صياغة بنود التعاقد مع أهل الحفل وتوضيح التزامات التعهيد",
    deliverableType: "مسودة عقد حفل وتفاصيل",
    badge: "ن",
    badgeClass: "bg-indigo-400 text-zinc-950 border-indigo-200",
    state: "يناقش فكرة",
    deskX: 66,
    deskY: 22,
    x: 54,
    y: 48,
    activeTask: "تجهيز بنود عقد متعهد حفلة زواج واضحة لأهل الحفل",
    bubble: "أرتب بنود عقد الحفل",
    latestOutput:
      "تضمين العقد بوضوح: عدد الفنانين والعازفين، مدة الإحياء، تجهيز الصوت، آلية التأكيد، والالتزامات المتبادلة مع أهل الحفل.",
    dealValueSar: 140000,
  },
  {
    id: "lena",
    name: "لينا",
    role: "صانعة أفكار تسويق الحفلات",
    department: "التسويق والمواهب",
    focus: "توليد أفكار تسويقية لجذب أهل الحفل وإبراز المواهب الفنية",
    deliverableType: "أفكار تسويقية ونصوص إعلانية",
    badge: "ل",
    badgeClass: "bg-pink-400 text-zinc-950 border-pink-200",
    state: "في اجتماع",
    deskX: 24,
    deskY: 14,
    x: 42,
    y: 54,
    activeTask: "توليد أفكار تسويقية لحجوزات حفلات الزواج وتطوير المواهب",
    bubble: "عندي أفكار تسويق للحفلات",
    latestOutput:
      "3 أفكار: 1) إبراز انسجام الفرقة وتوازن الصوت في الزواج. 2) ملف تعريفي مختصر للمواهب الفنية الجديدة. 3) عرض باقة متكاملة تريح أهل الحفل من التنسيق.",
    dealValueSar: 145000,
  },
  {
    id: "rakan",
    name: "راكان",
    role: "منتج مقاطع ومحتوى الحفلات",
    department: "التسويق والمواهب",
    focus: "إعداد سيناريوهات مقاطع تعريفية للفرقة والمواهب والأعمال الفنية",
    deliverableType: "سيناريو مقطع تعريفي",
    badge: "ك",
    badgeClass: "bg-violet-400 text-zinc-950 border-violet-200",
    state: "يعمل على مهمة",
    deskX: 12,
    deskY: 22,
    x: 12,
    y: 22,
    activeTask: "كتابة سيناريو مقطع تعريفي قصير للفرقة الفنية والمواهب",
    bubble: "أكتب سيناريو المقطع الفني",
    latestOutput:
      "مقطع قصير يبدأ بلقطات الأداء والعزف وضبط الصوت، ثم تعريف سريع بالمواهب الفنية وطريقة حجز الفرقة لحفلات الزواج.",
    dealValueSar: 105000,
  },
  {
    id: "abdullah",
    name: "عبدالله",
    role: "مسؤول تطوير المواهب الفنية",
    department: "التسويق والمواهب",
    focus: "اكتشاف المواهب وصقل أدائها وتجهيزها للمشاركات والحفلات",
    deliverableType: "خطة تطوير وتدريب موهبة",
    badge: "ع",
    badgeClass: "bg-emerald-400 text-zinc-950 border-emerald-200",
    state: "يعمل على مهمة",
    deskX: 16,
    deskY: 42,
    x: 16,
    y: 42,
    activeTask: "تقييم أداء المواهب الفنية وتحديد جلسات التدريب والبروفات",
    bubble: "أجهز خطة تطوير المواهب",
    latestOutput:
      "تقسيم تطوير الموهبة إلى: تقييم الأداء، بروفات مشتركة مع العازفين، وتهيئتها للظهور أمام الجمهور بثقة.",
    dealValueSar: 210000,
  },
  {
    id: "turki",
    name: "تركي",
    role: "منسق العازفين والبرنامج الفني",
    department: "الفرقة والصوت",
    focus: "تنظيم توزيع العازفين وتسلسل الفقرات الفنية في حفلات الزواج",
    deliverableType: "توزيع الفرقة وتسلسل الفقرات",
    badge: "ت",
    badgeClass: "bg-teal-400 text-zinc-950 border-teal-200",
    state: "يعمل على مهمة",
    deskX: 16,
    deskY: 62,
    x: 16,
    y: 62,
    activeTask: "تنسيق توزيع العازفين والفقرات بما يناسب أجواء حفلة الزواج",
    bubble: "أنسق العازفين والفقرات",
    latestOutput:
      "تجهيز قائمة توزيع العازفين وترتيب الفقرات حسب طلب أهل الحفل مع الحفاظ على سلاسة الانتقال بين الوصلات.",
    dealValueSar: 165000,
  },
  {
    id: "reem",
    name: "ريم",
    role: "محللة حجوزات ومواسم الحفلات",
    department: "التسويق والمواهب",
    focus: "متابعة طلبات الزواج وتحديد أكثر المواسم والباقات طلباً",
    deliverableType: "تقرير حجوزات ومواسم",
    badge: "ر",
    badgeClass: "bg-cyan-400 text-zinc-950 border-cyan-200",
    state: "يراجع ملفاً",
    deskX: 16,
    deskY: 82,
    x: 16,
    y: 82,
    activeTask: "مراجعة مواسم الحفلات ونسب الاستفسارات لتوجيه التسويق",
    bubble: "أراجع مواسم الحجوزات",
    latestOutput:
      "التركيز المبكر قبل مواسم الزواج وتوضيح تفاصيل الفرقة ومهندسي الصوت يرفع سرعة إتمام الحجز.",
    dealValueSar: 125000,
  },
  {
    id: "fahad",
    name: "فهد",
    role: "مشرف حقوق والتزامات العقود",
    department: "تشغيل الحفلات والتعاقد",
    focus: "مراجعة وضوح الشروط والالتزامات وحماية حقوق الطرفين",
    deliverableType: "مراجعة شروط والتزامات",
    badge: "ف",
    badgeClass: "bg-amber-400 text-zinc-950 border-amber-200",
    state: "يراجع ملفاً",
    deskX: 35,
    deskY: 78,
    x: 35,
    y: 78,
    activeTask: "مراجعة بنود الالتزام في عقود المواهب وعقود حفلات الزواج",
    bubble: "أدقق شروط العقود والالتزامات",
    latestOutput:
      "التأكد من وضوح المواعيد، مسؤوليات التجهيز، وآليات التعديل أو الإلغاء لتجنب أي خلاف مع أهل الحفل أو المواهب.",
    dealValueSar: 130000,
  },
  {
    id: "sara",
    name: "سارة",
    role: "مسؤولة جاهزية الموقع والصوت",
    department: "الفرقة والصوت",
    focus: "التأكد من سلامة التوصيلات وتفادي أي أعطال صوتية أثناء الحفل",
    deliverableType: "قائمة فحص قبل الحفل",
    badge: "س",
    badgeClass: "bg-orange-400 text-zinc-950 border-orange-200",
    state: "يعمل على مهمة",
    deskX: 46,
    deskY: 84,
    x: 46,
    y: 84,
    activeTask: "إعداد قائمة فحص بديلة للميكروفونات والكيابل قبل بدء الحفل",
    bubble: "أفحص الجاهزية والبدائل",
    latestOutput:
      "توفير قطع بديلة أساسية وفحص التوصيلات قبل حضور الضيوف لضمان استمرار الصوت بدون توقف.",
    dealValueSar: 95000,
  },
  {
    id: "mohammed",
    name: "محمد",
    role: "كبير مهندسي الصوت",
    department: "الفرقة والصوت",
    focus: "هندسة الصوت وتوزيع السماعات وموازنة صوت الفنانين والعازفين",
    deliverableType: "مخطط توزيع صوت وموازنة",
    badge: "م",
    badgeClass: "bg-lime-400 text-zinc-950 border-lime-200",
    state: "يعمل على مهمة",
    deskX: 60,
    deskY: 84,
    x: 60,
    y: 84,
    activeTask: "ضبط توزيع الصوت ومستويات الفنانين والعازفين لقاعة الزواج",
    bubble: "أضبط موازنة الصوت والقاعة",
    latestOutput:
      "توزيع السماعات بما يتناسب مع مساحة قاعة الزواج وموازنة صوت الفنانين مع الآلات الموسيقية بوضوح ونقاء.",
    dealValueSar: 155000,
  },
  {
    id: "faisal",
    name: "فيصل",
    role: "مهندس صوت ومعدات ميدانية",
    department: "الفرقة والصوت",
    focus: "تشغيل المكسرات والميكروفونات ومراقبة الصوت طوال الحفل",
    deliverableType: "إعداد أجهزة الصوت والمراقبة",
    badge: "ص",
    badgeClass: "bg-emerald-300 text-zinc-950 border-emerald-100",
    state: "يناقش فكرة",
    deskX: 72,
    deskY: 80,
    x: 72,
    y: 80,
    activeTask: "تجهيز قنوات الصوت للفنانين والعازفين ومتابعة الأداء المباشر",
    bubble: "أتابع قنوات الصوت والمكسرات",
    latestOutput:
      "تخصيص قنوات مستقلة لكل عازف وفنان مع مراقبة مستمرة طوال الحفل لتفادي التشويش أو التداخل.",
    dealValueSar: 120000,
  },
  {
    id: "abdulaziz",
    name: "عبدالعزيز",
    role: "مسؤول عروض وحجوزات الزواج",
    department: "تشغيل الحفلات والتعاقد",
    focus: "إعداد عروض التعاقد لأهل الحفل وإتمام الحجوزات",
    deliverableType: "عرض متعهد حفلة زواج",
    badge: "ز",
    badgeClass: "bg-green-400 text-zinc-950 border-green-200",
    state: "يعمل على مهمة",
    deskX: 85,
    deskY: 64,
    x: 85,
    y: 64,
    activeTask: "تجهيز عرض متكامل يشمل الفرقة الفنية ومهندسي الصوت لأهل الحفل",
    bubble: "أجهز عرض الحجز لأهل الحفل",
    latestOutput:
      "عرض واضح يوضح باقة الفرقة (فنانون + عازفون + مهندسو صوت)، المدة، السعر، وآلية تثبيت الموعد.",
    dealValueSar: 290000,
  },
  {
    id: "muneera",
    name: "منيرة",
    role: "مسؤولة تواصل أهل الحفل والمواهب",
    department: "تشغيل الحفلات والتعاقد",
    focus: "التواصل مع أهل الحفل لفهم طلباتهم والتنسيق مع المواهب",
    deliverableType: "ملف متطلبات أهل الحفل",
    badge: "و",
    badgeClass: "bg-fuchsia-400 text-zinc-950 border-fuchsia-200",
    state: "في اجتماع",
    deskX: 85,
    deskY: 44,
    x: 56,
    y: 54,
    activeTask: "جمع تفاصيل ذوق أهل الحفل ونوع الفقرات المطلوبة قبل التعاقد",
    bubble: "أنسق طلبات أهل الحفل",
    latestOutput:
      "تدوين رغبات أهل الحفل بدقة (نوع الفقرات، التوقيت، طبيعة المكان) لإرسالها للفنانين والعازفين ومهندسي الصوت.",
    dealValueSar: 195000,
  },
  {
    id: "sultan",
    name: "سلطان",
    role: "فني صيانة أجهزة الصوت والمعدات",
    department: "الفرقة والصوت",
    focus: "صيانة وفحص السماعات والميكروفونات والكابلات قبل وبعد الحفلات",
    deliverableType: "تقرير صيانة أجهزة الصوت",
    badge: "ط",
    badgeClass: "bg-yellow-400 text-zinc-950 border-yellow-200",
    state: "يعمل على مهمة",
    deskX: 85,
    deskY: 26,
    x: 85,
    y: 26,
    activeTask: "صيانة وفحص سماعات وميكروفونات الفرقة قبل الحفل القادم",
    bubble: "أفحص وأصين أجهزة الصوت",
    latestOutput:
      "اختبار السماعات والأسلاك والبطاريات قبل كل حفل لضمان جاهزية المعدات وخلوها من الأعطال.",
    dealValueSar: 110000,
  },
  {
    id: "nawaf",
    name: "نواف",
    role: "مسؤول متابعة الحجوزات وخدمة العملاء",
    department: "تشغيل الحفلات والتعاقد",
    focus: "متابعة استفسارات أهل الحفل وتأكيد التفاصيل حتى يوم الزواج",
    deliverableType: "قائمة متابعة الحجوزات",
    badge: "ق",
    badgeClass: "bg-rose-400 text-zinc-950 border-rose-200",
    state: "يراجع ملفاً",
    deskX: 74,
    deskY: 14,
    x: 74,
    y: 14,
    activeTask: "متابعة تأكيد المواعيد والتفاصيل مع أهل الحفل قبل موعد الزواج",
    bubble: "أتابع تأكيد حجوزات الزواج",
    latestOutput:
      "جدول متابعة يبدأ من استفسار أهل الحفل، مرور بتوقيع العقد، وحتى تأكيد الجاهزية قبل الحفل.",
    dealValueSar: 85000,
  },
];

const floorZones = [
  {
    label: "العقود والحجوزات",
    x: 50,
    y: 20,
    tone: "border-sky-500/30 bg-sky-500/5 text-sky-300",
  },
  {
    label: "المواهب والعازفون",
    x: 18,
    y: 60,
    tone: "border-emerald-500/30 bg-emerald-500/5 text-emerald-300",
  },
  {
    label: "غرفة الاجتماعات",
    x: 50,
    y: 51,
    tone: "border-amber-400/50 bg-amber-400/10 text-amber-200",
  },
  {
    label: "هندسة الصوت والمعدات",
    x: 52,
    y: 82,
    tone: "border-cyan-500/30 bg-cyan-500/5 text-cyan-300",
  },
  {
    label: "تعاقد أهل الحفل",
    x: 84,
    y: 45,
    tone: "border-purple-500/30 bg-purple-500/5 text-purple-300",
  },
  {
    label: "تسويق الحفلات",
    x: 18,
    y: 18,
    tone: "border-pink-500/30 bg-pink-500/5 text-pink-300",
  },
];

const practicalTaskPool = [
  {
    title: "أفكار تسويقية لجذب أهل الحفل لحجز الفرقة الفنية",
    owner: "لينا",
    department: "التسويق والمواهب",
    summary:
      "تجهيز زوايا إعلانية تبرز انسجام الفنانين والعازفين وجودة الصوت في حفلات الزواج.",
    valueSar: 85000,
  },
  {
    title: "إعداد عرض تعهد حفلة زواج لأهل الحفل",
    owner: "عبدالعزيز",
    department: "تشغيل الحفلات والتعاقد",
    summary:
      "تجهيز عرض واضح يشمل توفير الفرقة الفنية ومهندسي الصوت والعازفين والتوقيت.",
    valueSar: 140000,
  },
  {
    title: "خطة تطوير وتدريب موهبة فنية جديدة",
    owner: "عبدالله",
    department: "التسويق والمواهب",
    summary:
      "تحديد جلسات الأداء والبروفات مع الفرقة لتجهيز الموهبة للمشاركات والحفلات.",
    valueSar: 75000,
  },
  {
    title: "مخطط توزيع الصوت وموازنة الفرقة للقاعة",
    owner: "محمد",
    department: "الفرقة والصوت",
    summary:
      "تحديد نقاط السماعات وموازنة صوت الفنانين والعازفين قبل بدء الحفل.",
    valueSar: 90000,
  },
  {
    title: "جدول تشغيل حفل ومواعيد البروفات والوصول",
    owner: "خالد",
    department: "تشغيل الحفلات والتعاقد",
    summary:
      "تنسيق مواعيد وصول مهندسي الصوت والعازفين والفنانين وتنفيذ الفقرات.",
    valueSar: 95000,
  },
];

function buildPracticalOutput(member: TeamMember, brief: string): string {
  const cleanBrief = brief.trim();
  if (member.id === "lena") {
    return `أفكار تسويقية لـ (${cleanBrief}): 1) إبراز تكامل الفرقة من فنانين وعازفين ومهندسي صوت. 2) عرض تجربة حفل زواج متكاملة تريح أهل الحفل. 3) تقديم ملف تعريفي للمواهب الفنية.`;
  }
  if (member.id === "abdullah") {
    return `خطة تطوير مواهب لـ (${cleanBrief}): تقييم مستوى الموهبة، تدريبها على الأداء والانسجام مع العازفين، وتجهيزها للمشاركات والحفلات.`;
  }
  if (member.id === "abdulaziz" || member.id === "noura") {
    return `تجهيز تعاقد وعرض لأهل الحفل بخصوص (${cleanBrief}): توضيح الفرقة الفنية، العازفين، مهندسي الصوت، المواعيد، وبنود الاتفاق بوضوح.`;
  }
  if (member.id === "mohammed" || member.id === "faisal" || member.id === "sultan") {
    return `تجهيز صوتي وميداني لـ (${cleanBrief}): فحص المعدات، ضبط موازنة الصوت بين الفنانين والعازفين، وضمان استقرار التشغيل طوال الحفل.`;
  }
  return `مخرج عملي من ${member.name} بخصوص (${cleanBrief}): تجهيز خطوة تنفيذ واضحة ضمن ${member.department} للأنشطة الفنية وحفلات الزواج.`;
}

export default function PracticalOfficePage() {
  const [team, setTeam] = useState<TeamMember[]>(initialTeam);
  const [selectedId, setSelectedId] = useState<string>("lena");
  const [simRunning, setSimRunning] = useState<boolean>(true);
  const [activeProjects, setActiveProjects] = useState<number>(4);
  const [addedDealsSar, setAddedDealsSar] = useState<number>(0);
  const [briefInput, setBriefInput] = useState<string>("");

  const [workItems, setWorkItems] = useState<WorkItem[]>([
    {
      id: "w-1",
      title: "أفكار تسويقية لحجوزات حفلات الزواج وتطوير المواهب الفنية",
      owner: "لينا",
      department: "التسويق والمواهب",
      summary:
        "تجهيز أفكار إعلانية ونصوص تبرز تعهد الحفلات وتوفير الفرقة الفنية ومهندسي الصوت والعازفين.",
      valueSar: 95000,
      status: "بانتظار وسام النغم",
    },
    {
      id: "w-2",
      title: "تجهيز نموذج التعاقد مع أهل الحفل وجدول تشغيل الفرقة",
      owner: "خالد",
      department: "تشغيل الحفلات والتعاقد",
      summary:
        "تنسيق مواعيد مهندسي الصوت والعازفين والفنانين وتوضيح بنود الاتفاق مع أهل الحفل.",
      valueSar: 120000,
      status: "قيد التنفيذ",
    },
  ]);

  const [notes, setNotes] = useState<RoomNote[]>([
    {
      id: "n-1",
      from: "لينا",
      area: "تسويق الحفلات",
      message:
        "جهزت أفكار تسويقية تركز على راحة أهل الحفل بتوفير الفرقة الفنية الكاملة ومهندسي الصوت والعازفين.",
      when: "الآن",
    },
    {
      id: "n-2",
      from: "محمد",
      area: "هندسة الصوت",
      message:
        "نضبط توزيع الصوت وموازنة صوت الفنانين مع العازفين قبل بدء حفل الزواج بوقت كافٍ.",
      when: "قبل دقيقة",
    },
    {
      id: "n-3",
      from: "عبدالله",
      area: "تطوير المواهب",
      message:
        "نتابع تطوير المواهب الفنية وتدريبها لتكون جاهزة للمشاركات والحفلات.",
      when: "قبل دقيقتين",
    },
  ]);

  const selectedMember = team.find((m) => m.id === selectedId) || team[0];
  const totalSalesSar =
    team.reduce((acc, m) => acc + m.dealValueSar, 0) + addedDealsSar;

  useEffect(() => {
    if (!simRunning) return;

    const timer = setInterval(() => {
      setTeam((prev) => {
        const i = Math.floor(Math.random() * prev.length);
        let j = Math.floor(Math.random() * prev.length);
        if (j === i) j = (i + 1) % prev.length;

        const first = prev[i];
        const second = prev[j];

        setNotes((old) => [
          {
            id: `note-${Date.now()}-${i}`,
            from: first.name,
            area: first.department,
            message: `يناقش ${second.name} حول (${first.activeTask}) لتنفيذ العمل الفني بسلاسة.`,
            when: "الآن",
          },
          ...old.slice(0, 7),
        ]);

        if (Math.random() > 0.45) {
          const picked =
            practicalTaskPool[
              Math.floor(Math.random() * practicalTaskPool.length)
            ];
          setWorkItems((oldTasks) => [
            {
              id: `wk-${Date.now()}-${j}`,
              title: picked.title,
              owner: picked.owner,
              department: picked.department,
              summary: picked.summary,
              valueSar: picked.valueSar,
              status: "قيد التنفيذ",
            },
            ...oldTasks.slice(0, 8),
          ]);
          setAddedDealsSar((s) => s + 15000);
        }

        return prev.map((person, idx) => {
          if (idx === i) {
            const toRoom = Math.random() > 0.45;
            return {
              ...person,
              x: toRoom ? 44 + (idx % 4) * 4 : person.deskX,
              y: toRoom ? 47 + (idx % 3) * 4 : person.deskY,
              state: toRoom ? "في اجتماع" : "يعمل على مهمة",
              bubble: toRoom
                ? `يناقش ${second.name} في الاجتماع`
                : "ينجز المهمة الفنية",
            };
          }
          if (idx === j) {
            return {
              ...person,
              x: 46 + (idx % 4) * 4,
              y: 49 + (idx % 3) * 4,
              state: "يناقش فكرة",
              bubble: "يضيف فكرة للحفلات والمواهب",
            };
          }
          return person;
        });
      });
    }, 4200);

    return () => clearInterval(timer);
  }, [simRunning]);

  const callMeeting = () => {
    setSimRunning(false);
    setTeam((prev) =>
      prev.map((person, idx) => ({
        ...person,
        x: 38 + (idx % 5) * 6,
        y: 45 + Math.floor(idx / 5) * 7,
        state: "في اجتماع",
        bubble: "حاضر في غرفة الاجتماعات",
      }))
    );
    setNotes((old) => [
      {
        id: `meet-${Date.now()}`,
        from: "وسام النغم",
        area: "الإدارة",
        message:
          "دعوة الفريق إلى غرفة الاجتماعات لمناقشة حجوزات الزواج والمواهب الفنية.",
        when: "الآن",
      },
      ...old.slice(0, 7),
    ]);
  };

  const returnToDesks = () => {
    setTeam((prev) =>
      prev.map((person) => ({
        ...person,
        x: person.deskX,
        y: person.deskY,
        state: "يعمل على مهمة",
        bubble: "يكمل العمل في قسمه",
      }))
    );
    setSimRunning(true);
  };

  const handleAssignWork = (e: React.FormEvent) => {
    e.preventDefault();
    if (!briefInput.trim()) return;
    const text = briefInput.trim();
    const generatedOutput = buildPracticalOutput(selectedMember, text);

    setActiveProjects((p) => p + 1);
    setAddedDealsSar((s) => s + 35000);

    setTeam((prev) =>
      prev.map((person, idx) => {
        if (person.id === selectedMember.id || idx === 0) {
          return {
            ...person,
            x: 47 + idx * 5,
            y: 48,
            state: "يناقش فكرة",
            bubble: `يجهز: ${text.slice(0, 18)}...`,
            activeTask: text,
            latestOutput: generatedOutput,
          };
        }
        return person;
      })
    );

    setWorkItems((prev) => [
      {
        id: `assign-${Date.now()}`,
        title: text,
        owner: selectedMember.name,
        department: selectedMember.department,
        summary: generatedOutput,
        valueSar: 110000,
        status: "بانتظار وسام النغم",
      },
      ...prev.slice(0, 8),
    ]);

    setNotes((prev) => [
      {
        id: `ceo-${Date.now()}`,
        from: "وسام النغم",
        area: "توجيه مباشر",
        message: `طلب من ${selectedMember.name}: "${text}"`,
        when: "الآن",
      },
      {
        id: `rep-${Date.now() + 1}`,
        from: selectedMember.name,
        area: selectedMember.deliverableType,
        message: generatedOutput,
        when: "الآن",
      },
      ...prev.slice(0, 6),
    ]);

    setBriefInput("");
  };

  const approveWork = (id: string) => {
    setWorkItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status: "معتمد" } : item))
    );
    setAddedDealsSar((s) => s + 25000);
  };

  return (
    <div dir="rtl" className="min-h-screen bg-[#07090d] text-zinc-100">
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#07090d]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="rounded-lg border border-amber-400/30 bg-amber-400/10 px-2.5 py-0.5 font-mono text-xs font-bold text-amber-300">
                WISSAM NEXUS HQ
              </span>
              <h1 className="text-lg font-extrabold text-white">
                وسام النغم القابضة — المقر الفني وحفلات الزواج
              </h1>
            </div>
            <p className="mt-1 text-xs text-zinc-400">
              المسؤول: <strong className="text-amber-300">وسام النغم</strong> •
              إدارة وتطوير المواهب الفنية ومتعهدي حفلات الزواج (فنانون، عازفون،
              مهندسو صوت)
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={callMeeting}
              className="rounded-xl bg-amber-400 px-3.5 py-2 text-xs font-extrabold text-zinc-950 transition hover:bg-amber-300"
            >
              اجتماع الفريق
            </button>
            <button
              type="button"
              onClick={returnToDesks}
              className="rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-white/10"
            >
              توزيع على الأقسام
            </button>
            <button
              type="button"
              onClick={() => setSimRunning((s) => !s)}
              className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2 text-xs font-bold text-emerald-300 transition hover:bg-emerald-500/20"
            >
              {simRunning ? "● الحركة نشطة" : "▶ تشغيل الحركة"}
            </button>
            <Link
              href="/"
              className="rounded-xl border border-white/15 bg-zinc-900 px-3.5 py-2 text-xs font-semibold text-zinc-200 transition hover:bg-zinc-800"
            >
              الرئيسية ←
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-6 px-6 py-6">
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-white/10 bg-zinc-900/60 p-4">
            <p className="text-xs text-zinc-400">قيمة العقود والحجوزات</p>
            <p className="mt-1.5 font-mono text-2xl font-extrabold text-emerald-400">
              {totalSalesSar.toLocaleString("ar-SA")} ر.س
            </p>
            <p className="mt-1 text-[11px] text-zinc-500">
              تتحدث مع المهام والاعتمادات
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-zinc-900/60 p-4">
            <p className="text-xs text-zinc-400">ملفات الحفلات والمواهب</p>
            <p className="mt-1.5 text-2xl font-extrabold text-amber-300">
              {activeProjects} ملفات
            </p>
            <p className="mt-1 text-[11px] text-zinc-500">
              تعاقدات زواج، تطوير مواهب، وهندسة صوت
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-zinc-900/60 p-4">
            <p className="text-xs text-zinc-400">فريق العمل</p>
            <p className="mt-1.5 text-2xl font-extrabold text-white">
              {team.length} أعضاء
            </p>
            <p className="mt-1 text-[11px] text-zinc-500">
              في اجتماع: {team.filter((m) => m.state === "في اجتماع").length} •
              يعملون: {team.filter((m) => m.state !== "في اجتماع").length}
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-zinc-900/60 p-4">
            <p className="text-xs text-zinc-400">المخرجات والمهام الفنية</p>
            <p className="mt-1.5 text-2xl font-extrabold text-sky-300">
              {workItems.length} مخرجات
            </p>
            <p className="mt-1 text-[11px] text-zinc-500">
              بانتظار اعتماد وسام النغم:{" "}
              {workItems.filter((w) => w.status === "بانتظار وسام النغم").length}
            </p>
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-8">
            <div className="relative h-[560px] w-full overflow-hidden rounded-3xl border border-white/10 bg-zinc-900/70 shadow-2xl">
              <div
                className="pointer-events-none absolute inset-0 opacity-15"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, #3f3f46 1px, transparent 1px), linear-gradient(to bottom, #3f3f46 1px, transparent 1px)",
                  backgroundSize: "36px 36px",
                }}
              />

              {floorZones.map((zone) => (
                <div
                  key={zone.label}
                  style={{ left: `${zone.x}%`, top: `${zone.y}%` }}
                  className={`pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-2xl border px-3.5 py-2 text-center backdrop-blur-sm ${zone.tone}`}
                >
                  <span className="text-[11px] font-bold">{zone.label}</span>
                </div>
              ))}

              <div
                style={{ left: "50%", top: "51%" }}
                className="pointer-events-none absolute flex h-24 w-56 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-amber-400/50 bg-amber-500/10 shadow-inner"
              >
                <span className="font-mono text-[10px] font-bold text-amber-200">
                  MEETING ROOM • غرفة الاجتماعات
                </span>
              </div>

              {team.map((person) => {
                const isSelected = person.id === selectedMember.id;
                return (
                  <button
                    key={person.id}
                    type="button"
                    onClick={() => setSelectedId(person.id)}
                    style={{ left: `${person.x}%`, top: `${person.y}%` }}
                    className="group absolute z-10 -translate-x-1/2 -translate-y-1/2 transition-all duration-1000 ease-in-out focus:outline-none"
                  >
                    <div className="mb-1 max-w-[145px] truncate rounded-full border border-white/15 bg-zinc-950/95 px-2 py-0.5 text-[10px] text-zinc-200 shadow">
                      {person.bubble
