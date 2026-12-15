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
    role: "مدير العمليات والمشاريع",
    department: "الإدارة والعمليات",
    focus: "تحويل التوجيهات إلى خطوات وجداول تنفيذ واضحة",
    deliverableType: "خطة عمل وتشغيل",
    badge: "خ",
    badgeClass: "bg-sky-400 text-zinc-950 border-sky-200",
    state: "في اجتماع",
    deskX: 34,
    deskY: 22,
    x: 45,
    y: 48,
    activeTask: "ترتيب أولويات التنفيذ بين التسويق والتقنية والمبيعات",
    bubble: "نحدد أولويات التنفيذ",
    latestOutput:
      "تقسيم الإطلاق إلى 3 مراحل: تجهيز العرض، إطلاق الحملة التسويقية، ثم المتابعة والبيع.",
    dealValueSar: 185000,
  },
  {
    id: "noura",
    name: "نورة",
    role: "مستشارة النمو والخطط",
    department: "الإدارة والعمليات",
    focus: "تحديد الشرائح المستهدفة ونماذج الاشتراك والعقود",
    deliverableType: "خطة نمو وعروض",
    badge: "ن",
    badgeClass: "bg-indigo-400 text-zinc-950 border-indigo-200",
    state: "يناقش فكرة",
    deskX: 66,
    deskY: 22,
    x: 54,
    y: 48,
    activeTask: "بناء باقات خدمات شهرية وسنوية لعملاء الشركات",
    bubble: "فكرة باقة اشتراك سنوية",
    latestOutput:
      "طرح باقة تأسيسية للشركات تشمل التجهيز والدعم الفني، تليها باقة تشغيل شهرية ثابتة.",
    dealValueSar: 140000,
  },
  {
    id: "abdullah",
    name: "عبدالله",
    role: "مطور حلول وأتمتة الذكاء الاصطناعي",
    department: "التقنية والذكاء الاصطناعي",
    focus: "بناء أدوات ووكلاء ذكاء اصطناعي تخدم العملاء وتسرّع العمل",
    deliverableType: "تصور حل ذكي وأتمتة",
    badge: "ع",
    badgeClass: "bg-emerald-400 text-zinc-950 border-emerald-200",
    state: "يعمل على مهمة",
    deskX: 16,
    deskY: 42,
    x: 16,
    y: 42,
    activeTask: "تجهيز مساعد ذكي يرد على استفسارات العملاء ويجمع بيانات الطلب",
    bubble: "أجهز تدفق الأتمتة للعملاء",
    latestOutput:
      "ربط نموذج استقبال طلبات العملاء بأتمتة تلخيص المتطلبات وإرسالها لفريق المبيعات فوراً.",
    dealValueSar: 210000,
  },
  {
    id: "turki",
    name: "تركي",
    role: "مهندس أنظمة وتطبيقات",
    department: "التقنية والذكاء الاصطناعي",
    focus: "بناء المواقع والأنظمة وربط الخدمات البرمجية",
    deliverableType: "مواصفات تنفيذ وبناء",
    badge: "ت",
    badgeClass: "bg-teal-400 text-zinc-950 border-teal-200",
    state: "يعمل على مهمة",
    deskX: 16,
    deskY: 62,
    x: 16,
    y: 62,
    activeTask: "هيكلة صفحات الخدمة ونماذج استقبال العملاء بدون تعقيد",
    bubble: "أضبط مسارات الصفحات والربط",
    latestOutput:
      "جعل صفحة الهبوط تركز على عرض الخدمة بوضوح وزر تواصل أو طلب عرض سعر مباشر.",
    dealValueSar: 165000,
  },
  {
    id: "reem",
    name: "ريم",
    role: "محللة بيانات وسوق",
    department: "التقنية والذكاء الاصطناعي",
    focus: "قراءة سلوك العملاء وتحديد أكثر الخدمات طلباً",
    deliverableType: "تحليل سوق ومؤشرات",
    badge: "ر",
    badgeClass: "bg-cyan-400 text-zinc-950 border-cyan-200",
    state: "يراجع ملفاً",
    deskX: 16,
    deskY: 82,
    x: 16,
    y: 82,
    activeTask: "مقارنة الطلب بين خدمات التقنية، الشبكات، والتوريد التجاري",
    bubble: "أراجع أرقام الطلب والفرص",
    latestOutput:
      "التركيز في الإعلانات على حل مشكلة واضحة (مثل تعطّل الشبكات أو أتمتة المبيعات) يعطي نتائج أعلى.",
    dealValueSar: 125000,
  },
  {
    id: "fahad",
    name: "فهد",
    role: "مختص حوكمة وأمن معلومات",
    department: "الأمن السيبراني",
    focus: "حماية بيانات العملاء وضبط الصلاحيات والنسخ الاحتياطي",
    deliverableType: "قائمة فحص أمني وحماية",
    badge: "ف",
    badgeClass: "bg-amber-400 text-zinc-950 border-amber-200",
    state: "يراجع ملفاً",
    deskX: 35,
    deskY: 78,
    x: 35,
    y: 78,
    activeTask: "مراجعة أمان النماذج والبيانات قبل نشر أي خدمة جديدة",
    bubble: "أفحص أمان البيانات والصلاحيات",
    latestOutput:
      "تحديد الحد الأدنى من البيانات المطلوبة في نماذج التواصل وتفعيل النسخ الاحتياطي الدوري.",
    dealValueSar: 130000,
  },
  {
    id: "sara",
    name: "سارة",
    role: "مختصة فحص الثغرات والحماية",
    department: "الأمن السيبراني",
    focus: "اختبار الجاهزية وسد الثغرات قبل التسليم للعملاء",
    deliverableType: "تقرير فحص ومعالجة",
    badge: "س",
    badgeClass: "bg-orange-400 text-zinc-950 border-orange-200",
    state: "يعمل على مهمة",
    deskX: 46,
    deskY: 84,
    x: 46,
    y: 84,
    activeTask: "فحص نقاط الدخول والتأكد من عدم تسرب مفاتيح أو إعدادات",
    bubble: "أختبر الجاهزية والثغرات",
    latestOutput:
      "التحقق من صلاحيات الوصول وعزل إعدادات البيئة التشغيلية قبل إطلاق أي حملة أو منتج.",
    dealValueSar: 95000,
  },
  {
    id: "mohammed",
    name: "محمد",
    role: "مهندس شبكات وتمديدات",
    department: "الشبكات والبنية التحتية",
    focus: "تجهيز الشبكات والاتصالات والبنية الميدانية للمواقع",
    deliverableType: "مخطط شبكة وتنفيذ ميداني",
    badge: "م",
    badgeClass: "bg-lime-400 text-zinc-950 border-lime-200",
    state: "يعمل على مهمة",
    deskX: 60,
    deskY: 84,
    x: 60,
    y: 84,
    activeTask: "تجهيز عرض فني لتمديد الشبكات والاتصالات للمكاتب والمنشآت",
    bubble: "أجهز مخطط الشبكة والتمديد",
    latestOutput:
      "تقديم عرض واضح يشمل الكابلات، نقاط التوزيع، واختبار السرعة والاستقرار بعد التركيب.",
    dealValueSar: 155000,
  },
  {
    id: "faisal",
    name: "فيصل",
    role: "مختص خوادم واستضافة سحابية",
    department: "الشبكات والبنية التحتية",
    focus: "تشغيل المواقع والأنظمة السحابية واستقرارها",
    deliverableType: "إعداد استضافة واستمرارية",
    badge: "ص",
    badgeClass: "bg-emerald-300 text-zinc-950 border-emerald-100",
    state: "يناقش فكرة",
    deskX: 72,
    deskY: 80,
    x: 72,
    y: 80,
    activeTask: "ضبط سرعة الاستجابة والاستضافة للحملات التسويقية",
    bubble: "أضمن جاهزية الاستضافة للضغط",
    latestOutput:
      "تجهيز بيئة استضافة مستقرة مع مراقبة الأداء حتى لا يتأثر الموقع وقت الحملات.",
    dealValueSar: 120000,
  },
  {
    id: "abdulaziz",
    name: "عبدالعزيز",
    role: "مسؤول مبيعات وعروض تجارية",
    department: "التجارة والمبيعات",
    focus: "تحويل الاستفسارات إلى عروض أسعار وصفقات فعلية",
    deliverableType: "عرض سعر وخطاب متابعة",
    badge: "ز",
    badgeClass: "bg-green-400 text-zinc-950 border-green-200",
    state: "يعمل على مهمة",
    deskX: 85,
    deskY: 64,
    x: 85,
    y: 64,
    activeTask: "صياغة عرض تجاري لتوريد الأجهزة والأنظمة للعملاء الجدد",
    bubble: "أجهز عرض السعر للعميل",
    latestOutput:
      "إعداد عرض سعر منظم يوضح السعر، مدة التسليم، والضمان، مع رسالة متابعة خلال 24 ساعة.",
    dealValueSar: 290000,
  },
  {
    id: "muneera",
    name: "منيرة",
    role: "مسؤولة شراكات وعملاء",
    department: "التجارة والمبيعات",
    focus: "التواصل مع العملاء والشركاء وبناء علاقات مستمرة",
    deliverableType: "قائمة عملاء ورسائل تواصل",
    badge: "و",
    badgeClass: "bg-fuchsia-400 text-zinc-950 border-fuchsia-200",
    state: "في اجتماع",
    deskX: 85,
    deskY: 44,
    x: 56,
    y: 54,
    activeTask: "تجهيز رسالة تعريفية مختصرة للتواصل مع الجهات والشركات",
    bubble: "أرتب خطة التواصل مع العملاء",
    latestOutput:
      "رسالة تعريفية مباشرة توضح كيف نساعد العميل خلال دقائق من القراءة وتنتهي بدعوة لاجتماع قصير.",
    dealValueSar: 195000,
  },
  {
    id: "sultan",
    name: "سلطان",
    role: "فني صيانة ودعم أجهزة",
    department: "الصيانة والدعم الفني",
    focus: "صيانة الحواسيب والطابعات والهواتف وتقديم حلول سريعة",
    deliverableType: "خطوات تشخيص وصيانة",
    badge: "ط",
    badgeClass: "bg-yellow-400 text-zinc-950 border-yellow-200",
    state: "يعمل على مهمة",
    deskX: 85,
    deskY: 26,
    x: 85,
    y: 26,
    activeTask: "تجهيز قائمة فحص وصيانة دورية للأجهزة المكتبية",
    bubble: "أجهز قائمة فحص الأجهزة",
    latestOutput:
      "فحص الحرارة والتخزين والتعريفات والطباعة بشكل دوري يقلل الأعطال المفاجئة في المكاتب.",
    dealValueSar: 110000,
  },
  {
    id: "nawaf",
    name: "نواف",
    role: "مسؤول خدمة العملاء والبلاغات",
    department: "الصيانة والدعم الفني",
    focus: "متابعة طلبات العملاء وبلاغات الدعم حتى الإغلاق",
    deliverableType: "نموذج متابعة وخدمة عملاء",
    badge: "ق",
    badgeClass: "bg-rose-400 text-zinc-950 border-rose-200",
    state: "يراجع ملفاً",
    deskX: 74,
    deskY: 14,
    x: 74,
    y: 14,
    activeTask: "تنظيم استقبال البلاغات وتحديد أوقات الرد لكل نوع طلب",
    bubble: "أنظم متابعة طلبات العملاء",
    latestOutput:
      "تصنيف الطلبات إلى عاجل وعادي مع تحديث العميل بحالة طلبه حتى إتمامه وتقييم التجربة.",
    dealValueSar: 85000,
  },
  {
    id: "lena",
    name: "لينا",
    role: "صانعة أفكار وحملات تسويقية",
    department: "التسويق والإبداع",
    focus: "توليد أفكار تسويقية، زوايا إعلانية، ونصوص حملات",
    deliverableType: "أفكار تسويقية ونصوص إعلانية",
    badge: "ل",
    badgeClass: "bg-pink-400 text-zinc-950 border-pink-200",
    state: "في اجتماع",
    deskX: 24,
    deskY: 14,
    x: 42,
    y: 54,
    activeTask: "توليد 3 أفكار حملات تسويقية لخدمات وسام النغم القابضة",
    bubble: "عندي أفكار حملات تسويقية جديدة",
    latestOutput:
      "فكرة 1: سلسلة منشورات 'قبل وبعد' لحل مشاكل الشبكات والصيانة. فكرة 2: عرض إطلاق حلول ذكاء اصطناعي للشركات. فكرة 3: فيديو قصير يوضح سرعة التنفيذ.",
    dealValueSar: 145000,
  },
  {
    id: "rakan",
    name: "راكان",
    role: "منتج محتوى مرئي وموشن",
    department: "التسويق والإبداع",
    focus: "تحويل الأفكار التسويقية إلى سيناريوهات فيديو ومحتوى بصري",
    deliverableType: "سيناريو فيديو ومحتوى بصري",
    badge: "ك",
    badgeClass: "bg-violet-400 text-zinc-950 border-violet-200",
    state: "يعمل على مهمة",
    deskX: 12,
    deskY: 22,
    x: 12,
    y: 22,
    activeTask: "كتابة سيناريو مقطع تعريفي قصير (30 ثانية) للحملة التسويقية",
    bubble: "أكتب سيناريو المقطع الترويجي",
    latestOutput:
      "افتتاحية جذابة خلال أول 3 ثوانٍ تعرض المشكلة، ثم الحل العملي، وتنتهي بدعوة واضحة للتواصل.",
    dealValueSar: 105000,
  },
];

const floorZones = [
  {
    label: "الإدارة والخطط",
    x: 50,
    y: 20,
    tone: "border-sky-500/30 bg-sky-500/5 text-sky-300",
  },
  {
    label: "التقنية والبيانات",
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
    label: "الأمن والشبكات",
    x: 52,
    y: 82,
    tone: "border-cyan-500/30 bg-cyan-500/5 text-cyan-300",
  },
  {
    label: "المبيعات والصيانة",
    x: 84,
    y: 45,
    tone: "border-purple-500/30 bg-purple-500/5 text-purple-300",
  },
  {
    label: "التسويق والمحتوى",
    x: 18,
    y: 18,
    tone: "border-pink-500/30 bg-pink-500/5 text-pink-300",
  },
];

const practicalTaskPool = [
  {
    title: "تجهيز 3 أفكار حملات تسويقية ونصوص إعلانية قصيرة",
    owner: "لينا",
    department: "التسويق والإبداع",
    summary:
      "صياغة زوايا إعلانية تركز على فائدة العميل المباشرة مع عبارة دعوة واضحة للتواصل.",
    valueSar: 75000,
  },
  {
    title: "إعداد مسودة عرض سعر لعميل شركة",
    owner: "عبدالعزيز",
    department: "التجارة والمبيعات",
    summary:
      "تجهيز بنود العرض، مدة التنفيذ، وشروط الدفع والمتابعة لإرسالها للعميل.",
    valueSar: 140000,
  },
  {
    title: "كتابة سيناريو فيديو ترويجي للخدمة",
    owner: "راكان",
    department: "التسويق والإبداع",
    summary:
      "تقسيم المشاهد واللقطات والنص الصوتي لمقطع قصير مناسب للمنصات الاجتماعية.",
    valueSar: 60000,
  },
  {
    title: "تحديد خطوات أتمتة استقبال العملاء",
    owner: "عبدالله",
    department: "التقنية والذكاء الاصطناعي",
    summary:
      "تصميم مسار تلقائي لجمع تفاصيل طلب العميل وتوجيهه للقسم المختص بسرعة.",
    valueSar: 95000,
  },
  {
    title: "تجهيز خطة عمل أسبوعية للتنفيذ",
    owner: "خالد",
    department: "الإدارة والعمليات",
    summary:
      "توزيع المهام اليومية وتحديد مسؤول كل خطوة وموعد تسليمها.",
    valueSar: 85000,
  },
];

function buildPracticalOutput(member: TeamMember, brief: string): string {
  const cleanBrief = brief.trim();
  if (member.id === "lena") {
    return `أفكار تسويقية لـ (${cleanBrief}): 1) زاوية حل المشكلة بسرعة مع مثال واقعي. 2) زاوية مقارنة قبل وبعد الخدمة. 3) عرض تجريبي أو استشارة أولية مباشرة.`;
  }
  if (member.id === "rakan") {
    return `سيناريو مرئي لـ (${cleanBrief}): مشهد افتتاحي يطرح السؤال الذي يهم العميل، يليه عرض سريع للحل العملي خلال 20 ثانية، ثم دعوة مباشرة للتواصل.`;
  }
  if (member.id === "abdulaziz") {
    return `مسودة عرض تجاري لـ (${cleanBrief}): تقسيم العرض إلى نطاق العمل، المدة المتوقعة، السعر، وخطوة متابعة مباشرة مع العميل.`;
  }
  if (member.id === "abdullah") {
    return `تصور تنفيذ ذكي لـ (${cleanBrief}): أتمتة استقبال الطلب، تصنيفه تلقائياً، وتجهيز رد أولي أو ملخص للفريق.`;
  }
  return `مخرج عملي من ${member.name} بخصوص (${cleanBrief}): إعداد خطوة تنفيذ واضحة ضمن ${member.department} وجاهزة للمراجعة والاعتماد.`;
}

export default function PracticalOfficePage() {
  const [team, setTeam] = useState<TeamMember[]>(initialTeam);
  const [selectedId, setSelectedId] = useState<string>("lena");
  const [simRunning, setSimRunning] = useState<boolean>(true);
  const [activeProjects, setActiveProjects] = useState<number>(5);
  const [addedDealsSar, setAddedDealsSar] = useState<number>(0);
  const [briefInput, setBriefInput] = useState<string>("");

  const [workItems, setWorkItems] = useState<WorkItem[]>([
    {
      id: "w-1",
      title: "أفكار حملات تسويقية وعروض إطلاق خدمات المؤسسة",
      owner: "لينا",
      department: "التسويق والإبداع",
      summary:
        "تجهيز أفكار إعلانية ونصوص مختصرة لاختبار أكثر رسالة تجذب العملاء.",
      valueSar: 90000,
      status: "بانتظار وسام النغم",
    },
    {
      id: "w-2",
      title: "ترتيب خطة التنفيذ والمتابعة الأسبوعية",
      owner: "خالد",
      department: "الإدارة والعمليات",
      summary: "تحديد المهام العاجلة وتوزيعها بين التسويق والتقنية والمبيعات.",
      valueSar: 120000,
      status: "قيد التنفيذ",
    },
  ]);

  const [notes, setNotes] = useState<RoomNote[]>([
    {
      id: "n-1",
      from: "لينا",
      area: "التسويق والمحتوى",
      message:
        "جهزت أفكار تسويقية عملية تبدأ بعرض المشكلة والحل المباشر للعميل.",
      when: "الآن",
    },
    {
      id: "n-2",
      from: "عبدالعزيز",
      area: "المبيعات",
      message:
        "أي فكرة تسويقية تجيب استفسارات نجهز لها عرض سعر ورد سريع خلال نفس اليوم.",
      when: "قبل دقيقة",
    },
    {
      id: "n-3",
      from: "خالد",
      area: "العمليات",
      message: "ننسق في غرفة الاجتماعات لتحويل الأفكار إلى مهام قابلة للتنفيذ.",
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
            message: `يناقش ${second.name} حول (${first.activeTask}) لتجهيز خطوة عملية.`,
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
                : "ينجز المهمة في قسمه",
            };
          }
          if (idx === j) {
            return {
              ...person,
              x: 46 + (idx % 4) * 4,
              y: 49 + (idx % 3) * 4,
              state: "يناقش فكرة",
              bubble: "يضيف فكرة عملية",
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
          "دعوة الفريق إلى غرفة الاجتماعات لمناقشة الأفكار والخطط العملية.",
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
                وسام النغم القابضة — المقر التفاعلي والعمل اليومي
              </h1>
            </div>
            <p className="mt-1 text-xs text-zinc-400">
              المسؤول: <strong className="text-amber-300">وسام النغم</strong> •
              فريق عمل يولد أفكاراً وخططاً وعروضاً عملية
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
            <p className="text-xs text-zinc-400">قيمة الفرص والمبيعات</p>
            <p className="mt-1.5 font-mono text-2xl font-extrabold text-emerald-400">
              {totalSalesSar.toLocaleString("ar-SA")} ر.س
            </p>
            <p className="mt-1 text-[11px] text-zinc-500">
              تتحدث مع المهام والاعتمادات
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-zinc-900/60 p-4">
            <p className="text-xs text-zinc-400">المشاريع والملفات الجارية</p>
            <p className="mt-1.5 text-2xl font-extrabold text-amber-300">
              {activeProjects} ملفات
            </p>
            <p className="mt-1 text-[11px] text-zinc-500">
              موزعة بين التسويق والتقنية والمبيعات
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-zinc-900/60 p-4">
            <p className="text-xs text-zinc-400">أعضاء الفريق</p>
            <p className="mt-1.5 text-2xl font-extrabold text-white">
              {team.length} أعضاء
            </p>
            <p className="mt-1 text-[11px] text-zinc-500">
              في اجتماع: {team.filter((m) => m.state === "في اجتماع").length} •
              يعملون: {team.filter((m) => m.state !== "في اجتماع").length}
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-zinc-900/60 p-4">
            <p className="text-xs text-zinc-400">المخرجات والمهام المسجلة</p>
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
                      {person.bubble}
                    </div>
                    <div
                      className={`mx-auto flex h-10 w-10 items-center justify-center rounded-full border-2 text-xs font-black shadow-lg transition-transform group-hover:scale-110 ${
                        person.badgeClass
                      } ${isSelected ? "scale-110 ring-4 ring-white/50" : ""}`}
                    >
                      {person.badge}
                    </div>
                    <span className="mt-1 block whitespace-nowrap rounded-md bg-zinc-950/90 px-2 py-0.5 text-[10px] font-bold text-white">
                      {person.name}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="rounded-3xl border border-white/10 bg-zinc-900/60 p-5">
              <div className="mb-3 flex items-center justify-between">
                <h2 className="text-sm font-extrabold text-amber-300">
                  نقاشات الفريق وتبادل الأفكار
                </h2>
                <span className="text-xs text-zinc-400">تحديث مباشر</span>
              </div>
              <div className="max-h-56 space-y-2 overflow-y-auto pr-1">
                {notes.map((n) => (
                  <div
                    key={n.id}
                    className="rounded-2xl border border-white/5 bg-black/40 p-3 text-xs"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-white">
                        {n.from}{" "}
                        <span className="font-normal text-amber-300/80">
                          • {n.area}
                        </span>
                      </span>
                      <span className="font-mono text-[10px] text-zinc-500">
                        {n.when}
                      </span>
                    </div>
                    <p className="mt-1 leading-relaxed text-zinc-300">
                      {n.message}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <aside className="flex flex-col justify-between space-y-5 rounded-3xl border border-white/10 bg-zinc-900/70 p-5 lg:col-span-4">
            <div className="space-y-4">
              <div className="border-b border-white/10 pb-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] text-amber-300">
                    TEAM WORKSTATION
                  </span>
                  <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300">
                    {selectedMember.state}
                  </span>
                </div>
                <h2 className="mt-2 text-xl font-extrabold text-white">
                  {selectedMember.name}
                </h2>
                <p className="text-xs font-semibold text-amber-200/90">
                  {selectedMember.role}
                </p>
                <p className="mt-0.5 text-xs text-zinc-400">
                  {selectedMember.department} • يخرج:{" "}
                  <span className="text-zinc-200">
                    {selectedMember.deliverableType}
                  </span>
                </p>
              </div>

              <div className="space-y-2.5 rounded-2xl border border-white/10 bg-black/40 p-4 text-xs">
                <p>
                  <span className="text-zinc-500">دوره العملي: </span>
                  <span className="text-zinc-100">{selectedMember.focus}</span>
                </p>
                <p>
                  <span className="text-zinc-500">المهمة الحالية: </span>
                  <span className="text-emerald-300">
                    {selectedMember.activeTask}
                  </span>
                </p>
              </div>

              <div className="rounded-2xl border border-amber-400/25 bg-amber-400/5 p-4 text-xs">
                <p className="font-bold text-amber-300">
                  أحدث فكرة / مخرج عملي من {selectedMember.name}:
                </p>
                <p className="mt-1.5 leading-relaxed text-zinc-200">
                  {selectedMember.latestOutput}
                </p>
              </div>
            </div>

            <form
              onSubmit={handleAssignWork}
              className="space-y-2.5 border-t border-white/10 pt-4"
            >
              <label className="block text-xs font-bold text-white">
                اطلب فكرة أو خطة أو عرض من {selectedMember.name}:
              </label>
              <input
                type="text"
                value={briefInput}
                onChange={(e) => setBriefInput(e.target.value)}
                placeholder="مثال: عطني أفكار تسويقية لجذب شركات تحتاج شبكات وصيانة..."
                className="w-full rounded-xl border border-white/15 bg-black/50 px-3.5 py-2.5 text-xs text-white placeholder-zinc-500 focus:border-amber-400 focus:outline-none"
              />
              <button
                type="submit"
                className="w-full rounded-xl bg-amber-400 py-2.5 text-xs font-extrabold text-zinc-950 transition hover:bg-amber-300"
              >
                توليد المخرج وتسجيل المهمة
              </button>
            </form>
          </aside>
        </section>

        <section className="rounded-3xl border border-white/10 bg-zinc-900/60 p-6">
          <h2 className="mb-4 text-base font-extrabold text-white">
            الأفكار والمهام والمخرجات العملية
          </h2>
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {workItems.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between gap-3 rounded-2xl border border-white/10 bg-black/40 p-4"
              >
                <div>
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-bold text-amber-300">
                      {item.owner} • {item.department}
                    </span>
                    <span className="font-mono text-emerald-400">
                      {item.valueSar.toLocaleString("ar-SA")} ر.س
                    </span>
                  </div>
                  <h3 className="mt-2 text-xs font-extrabold leading-relaxed text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-300">
                    {item.summary}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <span className="rounded-lg bg-white/5 px-2.5 py-1 text-[11px] text-zinc-300">
                    {item.status}
                  </span>
                  {item.status !== "معتمد" && (
                    <button
                      type="button"
                      onClick={() => approveWork(item.id)}
                      className="rounded-lg bg-emerald-500 px-3 py-1 text-[11px] font-bold text-zinc-950 transition hover:bg-emerald-400"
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
