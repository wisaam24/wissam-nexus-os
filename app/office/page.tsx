"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type ExpertStatus = "في اجتماع" | "يعمل بتركيز" | "يراجع تقريراً" | "يناقش توصية";

type ExpertAgent = {
  id: string;
  name: string;
  title: string;
  department: string;
  expertise: string;
  style: string;
  badge: string;
  badgeClass: string;
  status: ExpertStatus;
  deskX: number;
  deskY: number;
  x: number;
  y: number;
  currentWork: string;
  bubble: string;
  lastRecommendation: string;
  salesContribution: number;
};

type AutoTask = {
  id: string;
  title: string;
  ownerName: string;
  department: string;
  budgetSar: number;
  status: "جاري التنفيذ" | "بانتظار وسام النغم" | "معتمد";
};

type DiscussionMsg = {
  id: string;
  speaker: string;
  role: string;
  text: string;
  time: string;
};

const initialExperts: ExpertAgent[] = [
  {
    id: "khaled",
    name: "د. خالد العتيبي",
    title: "الرئيس التنفيذي للعمليات (COO)",
    department: "الإدارة التنفيذية",
    expertise: "إدارة المشاريع والتحول الرقمي",
    style: "حازم ومنظم، يربط كل خطوة بمؤشرات الإنجاز والجدول الزمني",
    badge: "خ.ع",
    badgeClass: "bg-sky-400 text-zinc-950 border-sky-200",
    status: "في اجتماع",
    deskX: 34,
    deskY: 22,
    x: 45,
    y: 48,
    currentWork: "إدارة اجتماع تشغيل المشاريع وتوزيع المهام على القطاعات",
    bubble: "نراجع خطة التشغيل الآن",
    lastRecommendation:
      "البدء بمشروع مدمج يجمع الذكاء الاصطناعي وتكامل الأنظمة لعملاء الشركات.",
    salesContribution: 185000,
  },
  {
    id: "noura",
    name: "د. نورة الشمري",
    title: "المستشار الاستراتيجي",
    department: "الإدارة التنفيذية",
    expertise: "استراتيجيات الأعمال والنمو",
    style: "تحليلية استشرافية، تقيس الفرص طويلة المدى وتوازن المخاطر",
    badge: "ن.ش",
    badgeClass: "bg-indigo-400 text-zinc-950 border-indigo-200",
    status: "يناقش توصية",
    deskX: 66,
    deskY: 22,
    x: 54,
    y: 48,
    currentWork: "صياغة التوصيات الاستراتيجية لتوسع مؤسسة وسام النغم القابضة",
    bubble: "أوصي بالتركيز على العقود المتكررة",
    lastRecommendation:
      "تأسيس باقات سنوية للصيانة والاستضافة السحابية لضمان استقرار الإيرادات.",
    salesContribution: 140000,
  },
  {
    id: "abdullah",
    name: "م. عبدالله المطيري",
    title: "كبير مستشاري الذكاء الاصطناعي",
    department: "التقنية والذكاء الاصطناعي",
    expertise: "تخطيط الحلول الذكية ووكلاء AI Agents",
    style: "عملي ومعماري، يحول الأهداف التجارية إلى مسارات عمل ذكية",
    badge: "ع.م",
    badgeClass: "bg-emerald-400 text-zinc-950 border-emerald-200",
    status: "يعمل بتركيز",
    deskX: 16,
    deskY: 42,
    x: 16,
    y: 42,
    currentWork: "تصميم وكلاء ذكاء اصطناعي لأتمتة عمليات العملاء والتحليلات",
    bubble: "أبني نموذج الوكيل الذكي",
    lastRecommendation:
      "تخصيص وكيل ذكي لكل قطاع لرفع سرعة الاستجابة وتقليل الجهد التشغيلي.",
    salesContribution: 210000,
  },
  {
    id: "turki",
    name: "م. تركي الحربي",
    title: "كبير مهندسي البرمجيات",
    department: "التقنية والذكاء الاصطناعي",
    expertise: "تطوير الأنظمة والتطبيقات والواجهات",
    style: "دقيق وهندسي، يركز على قابلية التوسع وجودة الكود والواجهة",
    badge: "ت.ح",
    badgeClass: "bg-teal-400 text-zinc-950 border-teal-200",
    status: "يعمل بتركيز",
    deskX: 16,
    deskY: 62,
    x: 16,
    y: 62,
    currentWork: "تطوير البنية البرمجية والتطبيقات ومنصات تكامل الأنظمة",
    bubble: "أختبر واجهات الربط البرمجي",
    lastRecommendation:
      "اعتماد معمارية معيارية تتيح إطلاق التطبيقات والأنظمة بسرعة أعلى.",
    salesContribution: 165000,
  },
  {
    id: "reem",
    name: "د. ريم القحطاني",
    title: "خبيرة علوم البيانات والبيانات الضخمة",
    department: "التقنية والذكاء الاصطناعي",
    expertise: "التحليلات والتنبؤات والبيانات الضخمة",
    style: "مبنية على الأرقام، لا تقبل قراراً دون مؤشرات ونتائج قياس",
    badge: "ر.ق",
    badgeClass: "bg-cyan-400 text-zinc-950 border-cyan-200",
    status: "يراجع تقريراً",
    deskX: 16,
    deskY: 82,
    x: 16,
    y: 82,
    currentWork: "تحليل بيانات السوق والتنبؤ بمعدلات الطلب والربحية",
    bubble: "المؤشرات تشير لنمو قوي",
    lastRecommendation:
      "تفعيل لوحات مؤشرات تنبؤية لمتابعة المبيعات والطلب في كل قطاع.",
    salesContribution: 125000,
  },
  {
    id: "fahad",
    name: "د. فهد الزهراني",
    title: "كبير مستشاري الأمن السيبراني",
    department: "الأمن السيبراني",
    expertise: "إدارة المخاطر والحوكمة والامتثال",
    style: "وقائي وصارم في الحوكمة، يضع الضوابط الأمنية قبل الإطلاق",
    badge: "ف.ز",
    badgeClass: "bg-amber-400 text-zinc-950 border-amber-200",
    status: "يراجع تقريراً",
    deskX: 35,
    deskY: 78,
    x: 35,
    y: 78,
    currentWork: "مراجعة التقرير الأمني وحوكمة البيانات وسياسات الامتثال",
    bubble: "أدقق الضوابط والمخاطر الأمنية",
    lastRecommendation:
      "تطبيق صلاحيات صارمة وتشفير شامل وتدقيق دوري لجميع الأنظمة.",
    salesContribution: 130000,
  },
  {
    id: "sara",
    name: "م. سارة العنزي",
    title: "خبيرة اختبار الاختراق والدفاع السيبراني",
    department: "الأمن السيبراني",
    expertise: "تقييم الثغرات والحماية الاستباقية",
    style: "هجومية دفاعية، تبحث عن نقاط الضعف قبل أن يستغلها أحد",
    badge: "س.ع",
    badgeClass: "bg-orange-400 text-zinc-950 border-orange-200",
    status: "يعمل بتركيز",
    deskX: 46,
    deskY: 84,
    x: 46,
    y: 84,
    currentWork: "إجراء فحوصات الثغرات ومحاكاة الهجمات لحماية المنصات",
    bubble: "أفحص الثغرات وأرفع الحصانة",
    lastRecommendation:
      "إجراء اختبارات اختراق دورية قبل تسليم أي مشروع تقني للعملاء.",
    salesContribution: 95000,
  },
  {
    id: "mohammed",
    name: "م. محمد الدوسري",
    title: "كبير مهندسي الشبكات",
    department: "الشبكات والبنية التحتية",
    expertise: "البنية التحتية والاتصالات وتمديد الشبكات",
    style: "ميداني ومنهجي، يضمن استقرار الاتصال وتكامل التمديدات",
    badge: "م.د",
    badgeClass: "bg-lime-400 text-zinc-950 border-lime-200",
    status: "يعمل بتركيز",
    deskX: 60,
    deskY: 84,
    x: 60,
    y: 84,
    currentWork: "تخطيط شبكات الاتصالات والحواسيب والبنية التحتية للمواقع",
    bubble: "أضبط مسارات الشبكة والاتصال",
    lastRecommendation:
      "توحيد معايير التمديد والشبكات لتقليل الأعطال ورفع الكفاءة.",
    salesContribution: 155000,
  },
  {
    id: "faisal",
    name: "م. فيصل الرشيدي",
    title: "خبير الخوادم والحوسبة السحابية",
    department: "الشبكات والبنية التحتية",
    expertise: "الخوادم والاستضافة وبيئات السحابة",
    style: "موثوق وعالي الجاهزية، يركز على الاستمرارية والنسخ الاحتياطي",
    badge: "ف.ر",
    badgeClass: "bg-emerald-300 text-zinc-950 border-emerald-100",
    status: "يناقش توصية",
    deskX: 72,
    deskY: 80,
    x: 72,
    y: 80,
    currentWork: "تهيئة بيئات الاستضافة والخوادم السحابية والنسخ الاحتياطي",
    bubble: "الجاهزية السحابية 99.98%",
    lastRecommendation:
      "تفعيل النسخ الاحتياطي التلقائي متعدد المناطق للمشاريع الحرجة.",
    salesContribution: 120000,
  },
  {
    id: "abdulaziz",
    name: "أ. عبدالعزيز السبيعي",
    title: "مدير المبيعات التجارية",
    department: "التجارة والمبيعات",
    expertise: "مبيعات الجملة والتجزئة للأجهزة والأنظمة",
    style: "تجاري ومباشر، يركز على إغلاق الفرص وتحقيق العائد الفوري",
    badge: "ع.س",
    badgeClass: "bg-green-400 text-zinc-950 border-green-200",
    status: "يعمل بتركيز",
    deskX: 85,
    deskY: 64,
    x: 85,
    y: 64,
    currentWork: "متابعة فرصة بيع جديدة وتجهيز عروض الجملة والتجزئة",
    bubble: "أتابع فرصة بيع واعدة الآن",
    lastRecommendation:
      "تقديم عروض مجمعة للأجهزة والشبكات لرفع متوسط قيمة الصفقة.",
    salesContribution: 290000,
  },
  {
    id: "muneera",
    name: "أ. منيرة الحربي",
    title: "مستشار تطوير الأعمال",
    department: "التجارة والمبيعات",
    expertise: "الشراكات الاستراتيجية وبناء علاقات العملاء",
    style: "دبلوماسية واستراتيجية، تبني شراكات طويلة الأمد مع الجهات",
    badge: "م.ح",
    badgeClass: "bg-fuchsia-400 text-zinc-950 border-fuchsia-200",
    status: "في اجتماع",
    deskX: 85,
    deskY: 44,
    x: 56,
    y: 54,
    currentWork: "تطوير شراكات تجارية ومؤسسية لفتح أسواق جديدة",
    bubble: "نفتح شراكة استراتيجية جديدة",
    lastRecommendation:
      "إبرام اتفاقيات توريد وشراكة مع مزودي الحلول والجهات المستفيدة.",
    salesContribution: 195000,
  },
  {
    id: "sultan",
    name: "م. سلطان المطيري",
    title: "كبير خبراء الصيانة التقنية",
    department: "الصيانة والدعم الفني",
    expertise: "صيانة الحواسيب والطابعات والهواتف والأجهزة",
    style: "عملي وسريع التشخيص، يحول الأعطال إلى حلول جذرية",
    badge: "س.م",
    badgeClass: "bg-yellow-400 text-zinc-950 border-yellow-200",
    status: "يعمل بتركيز",
    deskX: 85,
    deskY: 26,
    x: 85,
    y: 26,
    currentWork: "وضع بروتوكول الصيانة الدورية للأجهزة والأنظمة والملحقات",
    bubble: "أفحص معايير الصيانة وجودتها",
    lastRecommendation:
      "إطلاق عقود صيانة وقائية دورية لتقليل توقف أجهزة العملاء.",
    salesContribution: 110000,
  },
  {
    id: "nawaf",
    name: "أ. نواف القحطاني",
    title: "خبير خدمة العملاء والدعم",
    department: "الصيانة والدعم الفني",
    expertise: "إدارة البلاغات والتذاكر وتجربة المستفيد",
    style: "متعاون ومنضبط بالوقت، يتابع رضا العميل حتى إغلاق التذكرة",
    badge: "ن.ق",
    badgeClass: "bg-rose-400 text-zinc-950 border-rose-200",
    status: "يراجع تقريراً",
    deskX: 74,
    deskY: 14,
    x: 74,
    y: 14,
    currentWork: "متابعة مؤشرات خدمة العملاء وسرعة إغلاق البلاغات الفنية",
    bubble: "نحافظ على سرعة استجابة عالية",
    lastRecommendation:
      "تحديد مستويات خدمة (SLA) واضحة لكل بلاغ تقني أو استفسار.",
    salesContribution: 85000,
  },
  {
    id: "lena",
    name: "أ. لينا الشمري",
    title: "المدير الإبداعي",
    department: "الإعلام والإبداع",
    expertise: "الهوية البصرية والحملات الإبداعية والفنون",
    style: "مبتكرة وجمالية، تربط الهوية البصرية برسالة العلامة التجارية",
    badge: "ل.ش",
    badgeClass: "bg-pink-400 text-zinc-950 border-pink-200",
    status: "في اجتماع",
    deskX: 24,
    deskY: 14,
    x: 42,
    y: 54,
    currentWork: "عرض حملة تسويقية وهوية بصرية متكاملة لمشاريع المؤسسة",
    bubble: "أعرض تصور الحملة الإبداعية",
    lastRecommendation:
      "توحيد الهوية البصرية والحملات الإعلانية عبر جميع المنصات.",
    salesContribution: 145000,
  },
  {
    id: "rakan",
    name: "أ. راكان العتيبي",
    title: "خبير الإنتاج الرقمي والرسوم المتحركة",
    department: "الإعلام والإبداع",
    expertise: "الموشن جرافيك والرسوم المتحركة والإنتاج الرقمي",
    style: "بصري وسردي، يحول الأفكار المعقدة إلى محتوى مرئي جذاب",
    badge: "ر.ع",
    badgeClass: "bg-violet-400 text-zinc-950 border-violet-200",
    status: "يعمل بتركيز",
    deskX: 12,
    deskY: 22,
    x: 12,
    y: 22,
    currentWork: "إنتاج مواد مرئية وموشن جرافيك تعريفية للمشاريع والخدمات",
    bubble: "أنتج المشهد التعريفي للمشروع",
    lastRecommendation:
      "إنتاج عروض مرئية قصيرة توضح حلول المؤسسة للعملاء بسرعة.",
    salesContribution: 105000,
  },
];

const sectorZones = [
  {
    label: "الإدارة التنفيذية",
    x: 50,
    y: 20,
    tone: "border-sky-500/30 bg-sky-500/5 text-sky-300",
  },
  {
    label: "التقنية والذكاء الاصطناعي",
    x: 18,
    y: 60,
    tone: "border-emerald-500/30 bg-emerald-500/5 text-emerald-300",
  },
  {
    label: "غرفة الاجتماعات الرئيسية",
    x: 50,
    y: 51,
    tone: "border-amber-400/50 bg-amber-400/10 text-amber-200",
  },
  {
    label: "الأمن السيبراني والشبكات",
    x: 52,
    y: 82,
    tone: "border-cyan-500/30 bg-cyan-500/5 text-cyan-300",
  },
  {
    label: "التجارة والمبيعات والصيانة",
    x: 84,
    y: 45,
    tone: "border-purple-500/30 bg-purple-500/5 text-purple-300",
  },
  {
    label: "الإعلام والإبداع",
    x: 18,
    y: 18,
    tone: "border-pink-500/30 bg-pink-500/5 text-pink-300",
  },
];

const generatedTaskTemplates = [
  {
    title: "تصميم وكيل ذكاء اصطناعي لأتمتة عمليات العملاء",
    ownerName: "م. عبدالله المطيري",
    department: "التقنية والذكاء الاصطناعي",
    budgetSar: 95000,
  },
  {
    title: "مراجعة أمنية شاملة واختبار ثغرات للأنظمة السحابية",
    ownerName: "د. فهد الزهراني",
    department: "الأمن السيبراني",
    budgetSar: 75000,
  },
  {
    title: "إعداد عرض تجاري لتوريد أجهزة وشبكات المؤسسات",
    ownerName: "أ. عبدالعزيز السبيعي",
    department: "التجارة والمبيعات",
    budgetSar: 160000,
  },
  {
    title: "إطلاق حملة بصرية وموشن جرافيك تعريفية للمشروع",
    ownerName: "أ. لينا الشمري",
    department: "الإعلام والإبداع",
    budgetSar: 65000,
  },
  {
    title: "بناء نموذج تنبؤي للمبيعات والطلب التشغيلي",
    ownerName: "د. ريم القحطاني",
    department: "التقنية والذكاء الاصطناعي",
    budgetSar: 80000,
  },
  {
    title: "اعتماد خطة الصيانة الدورية ومستويات الدعم الفني",
    ownerName: "م. سلطان المطيري",
    department: "الصيانة والدعم الفني",
    budgetSar: 55000,
  },
];

export default function HoldingDigitalOffice() {
  const [experts, setExperts] = useState<ExpertAgent[]>(initialExperts);
  const [selectedExpertId, setSelectedExpertId] = useState<string>("khaled");
  const [simulationActive, setSimulationActive] = useState<boolean>(true);
  const [activeProjectsCount, setActiveProjectsCount] = useState<number>(6);
  const [extraSalesSar, setExtraSalesSar] = useState<number>(0);
  const [ceoDirective, setCeoDirective] = useState<string>("");

  const [tasks, setTasks] = useState<AutoTask[]>([
    {
      id: "task-1",
      title: "اجتماع تشغيل المشاريع ومواءمة خطط القطاعات",
      ownerName: "د. خالد العتيبي",
      department: "الإدارة التنفيذية",
      budgetSar: 140000,
      status: "جاري التنفيذ",
    },
    {
      id: "task-2",
      title: "مراجعة التقرير الأمني وحوكمة البيانات",
      ownerName: "د. فهد الزهراني",
      department: "الأمن السيبراني",
      budgetSar: 85000,
      status: "بانتظار وسام النغم",
    },
    {
      id: "task-3",
      title: "عرض حملة تسويقية وهوية بصرية متكاملة",
      ownerName: "أ. لينا الشمري",
      department: "الإعلام والإبداع",
      budgetSar: 70000,
      status: "جاري التنفيذ",
    },
  ]);

  const [discussions, setDiscussions] = useState<DiscussionMsg[]>([
    {
      id: "d-1",
      speaker: "د. خالد العتيبي",
      role: "COO",
      text: "نرحب بتوجيهات وسام النغم؛ ننسق الآن بين التقنية والمبيعات والإبداع لإطلاق المرحلة الحالية بكفاءة.",
      time: "الآن",
    },
    {
      id: "d-2",
      speaker: "م. عبدالله المطيري",
      role: "كبير مستشاري AI",
      text: "أقترح ربط وكلاء الذكاء الاصطناعي بتحليلات البيانات التي تعدها د. ريم لتسريع اتخاذ القرار.",
      time: "قبل دقيقة",
    },
    {
      id: "d-3",
      speaker: "أ. عبدالعزيز السبيعي",
      role: "مدير المبيعات",
      text: "لدينا فرصة بيع نشطة تتطلب تنسيقاً سريعاً بين الشبكات والصيانة وتجهيز العرض المالي.",
      time: "قبل دقيقتين",
    },
  ]);

  const selectedExpert =
    experts.find((e) => e.id === selectedExpertId) || experts[0];

  const baseSales = experts.reduce((sum, e) => sum + e.salesContribution, 0);
  const totalSalesSar = baseSales + extraSalesSar;

  useEffect(() => {
    if (!simulationActive) return;

    const interval = setInterval(() => {
      setExperts((prev) => {
        const idxA = Math.floor(Math.random() * prev.length);
        let idxB = Math.floor(Math.random() * prev.length);
        if (idxB === idxA) idxB = (idxA + 1) % prev.length;

        const targetA = prev[idxA];
        const targetB = prev[idxB];

        setDiscussions((old) => [
          {
            id: `disc-${Date.now()}-${idxA}`,
            speaker: targetA.name,
            role: targetA.department,
            text: `أنسق مع ${targetB.name} بخصوص (${targetA.currentWork}) لتسريع المخرجات.`,
            time: "الآن",
          },
          ...old.slice(0, 7),
        ]);

        if (Math.random() > 0.45) {
          const tpl =
            generatedTaskTemplates[
              Math.floor(Math.random() * generatedTaskTemplates.length)
            ];
          setTasks((oldTasks) => [
            {
              id: `auto-${Date.now()}-${idxB}`,
              title: tpl.title,
              ownerName: tpl.ownerName,
              department: tpl.department,
              budgetSar: tpl.budgetSar,
              status: "جاري التنفيذ",
            },
            ...oldTasks.slice(0, 8),
          ]);
          setExtraSalesSar((s) => s + 15000);
        }

        return prev.map((agent, index) => {
          if (index === idxA) {
            const goMeeting = Math.random() > 0.45;
            return {
              ...agent,
              x: goMeeting ? 44 + (index % 4) * 4 : agent.deskX,
              y: goMeeting ? 47 + (index % 3) * 4 : agent.deskY,
              status: goMeeting ? "في اجتماع" : "يعمل بتركيز",
              bubble: goMeeting
                ? `أناقش ${targetB.name.split(" ")[1]} في الاجتماع`
                : "أنجز المهمة في قسمي",
            };
          }
          if (index === idxB) {
            return {
              ...agent,
              x: 46 + (index % 4) * 4,
              y: 49 + (index % 3) * 4,
              status: "يناقش توصية",
              bubble: "أقدم توصيتي للمجموعة",
            };
          }
          return agent;
        });
      });
    }, 4200);

    return () => clearInterval(interval);
  }, [simulationActive]);

  const conveneBoardMeeting = () => {
    setSimulationActive(false);
    setExperts((prev) =>
      prev.map((agent, idx) => ({
        ...agent,
        x: 38 + (idx % 5) * 6,
        y: 45 + Math.floor(idx / 5) * 7,
        status: "في اجتماع",
        bubble: "حاضر في غرفة الاجتماعات",
      }))
    );
    setDiscussions((old) => [
      {
        id: `meet-${Date.now()}`,
        speaker: "وسام النغم (الرئيس التنفيذي)",
        role: "مجلس الإدارة",
        text: "تم استدعاء جميع الخبراء والمستشارين إلى غرفة الاجتماعات الرئيسية لمراجعة الأداء والفرص.",
        time: "الآن",
      },
      ...old.slice(0, 7),
    ]);
  };

  const deployToDepartments = () => {
    setExperts((prev) =>
      prev.map((agent) => ({
        ...agent,
        x: agent.deskX,
        y: agent.deskY,
        status: "يعمل بتركيز",
        bubble: "أواصل التنفيذ في مكتبي",
      }))
    );
    setSimulationActive(true);
  };

  const handleCeoCommand = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ceoDirective.trim()) return;
    const text = ceoDirective.trim();

    setActiveProjectsCount((c) => c + 1);
    setExtraSalesSar((s) => s + 45000);

    setExperts((prev) =>
      prev.map((agent, idx) => {
        if (agent.id === selectedExpert.id || idx === 0) {
          return {
            ...agent,
            x: 47 + idx * 5,
            y: 48,
            status: "في اجتماع",
            bubble: `أبدأ تنفيذ: ${text.slice(0, 18)}...`,
            currentWork: `تنفيذ توجيه وسام النغم: ${text}`,
          };
        }
        return agent;
      })
    );

    setTasks((prev) => [
      {
        id: `ceo-${Date.now()}`,
        title: `توجيه الرئيس التنفيذي: ${text}`,
        ownerName: selectedExpert.name,
        department: selectedExpert.department,
        budgetSar: 120000,
        status: "جاري التنفيذ",
      },
      ...prev.slice(0, 8),
    ]);

    setDiscussions((prev) => [
      {
        id: `ceo-msg-${Date.now()}`,
        speaker: "وسام النغم (الرئيس التنفيذي)",
        role: "صاحب القرار النهائي",
        text: `توجيه رسمي إلى ${selectedExpert.name} والفريق: "${text}"`,
        time: "الآن",
      },
      {
        id: `ceo-rep-${Date.now() + 1}`,
        speaker: selectedExpert.name,
        role: selectedExpert.title,
        text: `تم استلام التوجيه وسنبدأ التنسيق الفوري ضمن (${selectedExpert.department}).`,
        time: "الآن",
      },
      ...prev.slice(0, 6),
    ]);

    setCeoDirective("");
  };

  const approveTask = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, status: "معتمد" } : t))
    );
    setExtraSalesSar((s) => s + 25000);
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
                مؤسسة وسام النغم القابضة — المقر الرقمي التفاعلي
              </h1>
            </div>
            <p className="mt-1 text-xs text-zinc-400">
              الرئيس التنفيذي:{" "}
              <strong className="text-amber-300">وسام النغم</strong> • 15 شخصية
              قيادية واستشارية حية
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={conveneBoardMeeting}
              className="rounded-xl bg-amber-400 px-3.5 py-2 text-xs font-extrabold text-zinc-950 transition hover:bg-amber-300"
            >
              اجتماع غرفة الاجتماعات
            </button>
            <button
              type="button"
              onClick={deployToDepartments}
              className="rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-white/10"
            >
              توزيع على الأقسام
            </button>
            <button
              type="button"
              onClick={() => setSimulationActive((s) => !s)}
              className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2 text-xs font-bold text-emerald-300 transition hover:bg-emerald-500/20"
            >
              {simulationActive ? "● المحاكاة تعمل" : "▶ تشغيل المحاكاة"}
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
            <p className="text-xs text-zinc-400">إجمالي المبيعات والفرص المحققة</p>
            <p className="mt-1.5 font-mono text-2xl font-extrabold text-emerald-400">
              {totalSalesSar.toLocaleString("ar-SA")} ر.س
            </p>
            <p className="mt-1 text-[11px] text-zinc-500">
              يتحدث تلقائياً مع إنجاز المهام والمشاريع
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-zinc-900/60 p-4">
            <p className="text-xs text-zinc-400">المشاريع النشطة في المؤسسة</p>
            <p className="mt-1.5 text-2xl font-extrabold text-amber-300">
              {activeProjectsCount} مشاريع
            </p>
            <p className="mt-1 text-[11px] text-zinc-500">
              موزعة على القطاعات والاستشارات
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-zinc-900/60 p-4">
            <p className="text-xs text-zinc-400">الخبراء والمستشارون في الخدمة</p>
            <p className="mt-1.5 text-2xl font-extrabold text-white">
              {experts.length} خبراء AI
            </p>
            <p className="mt-1 text-[11px] text-zinc-500">
              في اجتماع: {experts.filter((e) => e.status === "في اجتماع").length}{" "}
              • يعملون:{" "}
              {experts.filter((e) => e.status !== "في اجتماع").length}
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-zinc-900/60 p-4">
            <p className="text-xs text-zinc-400">المهام المولدة تلقائياً</p>
            <p className="mt-1.5 text-2xl font-extrabold text-sky-300">
              {tasks.length} مهام
            </p>
            <p className="mt-1 text-[11px] text-zinc-500">
              بانتظار اعتماد وسام النغم:{" "}
              {tasks.filter((t) => t.status === "بانتظار وسام النغم").length}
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

              {sectorZones.map((zone) => (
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
                  BOARDROOM • غرفة الاجتماعات
                </span>
              </div>

              {experts.map((expert) => {
                const isSelected = expert.id === selectedExpert.id;
                return (
                  <button
                    key={expert.id}
                    type="button"
                    onClick={() => setSelectedExpertId(expert.id)}
                    style={{ left: `${expert.x}%`, top: `${expert.y}%` }}
                    className="group absolute z-10 -translate-x-1/2 -translate-y-1/2 transition-all duration-1000 ease-in-out focus:outline-none"
                  >
                    <div className="mb-1 max-w-[140px] truncate rounded-full border border-white/15 bg-zinc-950/95 px-2 py-0.5 text-[10px] text-zinc-200 shadow">
                      {expert.bubble}
                    </div>
                    <div
                      className={`mx-auto flex h-10 w-10 items-center justify-center rounded-full border-2 text-[11px] font-black shadow-lg transition-transform group-hover:scale-110 ${
                        expert.badgeClass
                      } ${isSelected ? "scale-110 ring-4 ring-white/50" : ""}`}
                    >
                      {expert.badge}
                    </div>
                    <span className="mt-1 block whitespace-nowrap rounded-md bg-zinc-950/90 px-2 py-0.5 text-[10px] font-bold text-white">
                      {expert.name}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="rounded-3xl border border-white/10 bg-zinc-900/60 p-5">
              <div className="mb-3 flex items-center justify-between">
                <h2 className="text-sm font-extrabold text-amber-300">
                  غرفة الاجتماعات والنقاشات الحية بين المستشارين
                </h2>
                <span className="text-xs text-zinc-400">
                  حوارات وتوصيات فورية
                </span>
              </div>
              <div className="max-h-56 space-y-2 overflow-y-auto pr-1">
                {discussions.map((msg) => (
                  <div
                    key={msg.id}
                    className="rounded-2xl border border-white/5 bg-black/40 p-3 text-xs"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-white">
                        {msg.speaker}{" "}
                        <span className="font-normal text-amber-300/80">
                          • {msg.role}
                        </span>
                      </span>
                      <span className="font-mono text-[10px] text-zinc-500">
                        {msg.time}
                      </span>
                    </div>
                    <p className="mt-1 leading-relaxed text-zinc-300">
                      {msg.text}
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
                    CONSULTANT PROFILE
                  </span>
                  <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300">
                    {selectedExpert.status}
                  </span>
                </div>
                <h2 className="mt-2 text-xl font-extrabold text-white">
                  {selectedExpert.name}
                </h2>
                <p className="text-xs font-semibold text-amber-200/90">
                  {selectedExpert.title}
                </p>
                <p className="mt-0.5 text-xs text-zinc-400">
                  {selectedExpert.department}
                </p>
              </div>

              <div className="space-y-2.5 rounded-2xl border border-white/10 bg-black/40 p-4 text-xs">
                <p>
                  <span className="text-zinc-500">مجال الخبرة: </span>
                  <span className="text-zinc-100">
                    {selectedExpert.expertise}
                  </span>
                </p>
                <p>
                  <span className="text-zinc-500">أسلوب العمل: </span>
                  <span className="text-zinc-300">{selectedExpert.style}</span>
                </p>
                <p>
                  <span className="text-zinc-500">العمل الجاري الآن: </span>
                  <span className="text-emerald-300">
                    {selectedExpert.currentWork}
                  </span>
                </p>
              </div>

              <div className="rounded-2xl border border-amber-400/25 bg-amber-400/5 p-4 text-xs">
                <p className="font-bold text-amber-300">
                  توصية مستقلة للرئيس التنفيذي:
                </p>
                <p className="mt-1 leading-relaxed text-zinc-200">
                  “{selectedExpert.lastRecommendation}”
                </p>
              </div>
            </div>

            <form
              onSubmit={handleCeoCommand}
              className="space-y-2.5 border-t border-white/10 pt-4"
            >
              <label className="block text-xs font-bold text-white">
                توجيه من وسام النغم إلى {selectedExpert.name}:
              </label>
              <input
                type="text"
                value={ceoDirective}
                onChange={(e) => setCeoDirective(e.target.value)}
                placeholder="مثال: جهز خطة إطلاق وعرض مالي لهذا النشاط..."
                className="w-full rounded-xl border border-white/15 bg-black/50 px-3.5 py-2.5 text-xs text-white placeholder-zinc-500 focus:border-amber-400 focus:outline-none"
              />
              <button
                type="submit"
                className="w-full rounded-xl bg-amber-400 py-2.5 text-xs font-extrabold text-zinc-950 transition hover:bg-amber-300"
              >
                إصدار التوجيه وتوليد المهمة
              </button>
            </form>
          </aside>
        </section>

        <section className="rounded-3xl border border-white/10 bg-zinc-900/60 p-6">
          <h2 className="mb-4 text-base font-extrabold text-white">
            سجل المهام المولدة تلقائياً وموافقات الرئيس التنفيذي (وسام النغم)
          </h2>
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {tasks.map((task) => (
              <div
                key={task.id}
                className="flex flex-col justify-between gap-3 rounded-2xl border border-white/10 bg-black/40 p-4"
              >
                <div>
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-bold text-amber-300">
                      {task.ownerName}
                    </span>
                    <span className="font-mono text-emerald-400">
                      {task.budgetSar.toLocaleString("ar-SA")} ر.س
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11px] text-zinc-500">
                    {task.department}
                  </p>
                  <h3 className="mt-2 text-xs font-bold leading-relaxed text-white">
                    {task.title}
                  </h3>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <span className="rounded-lg bg-white/5 px-2.5 py-1 text-[11px] text-zinc-300">
                    {task.status}
                  </span>
                  {task.status !== "معتمد" && (
                    <button
                      type="button"
                      onClick={() => approveTask(task.id)}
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
