"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

type SectorKey =
  | "الكل"
  | "البرمجيات والـ AI"
  | "البنية التحتية والصيانة"
  | "التجزئة والجملة"
  | "الفنون والإنتاج";

type DeptFilter =
  | "الكل"
  | "الإدارة والعمليات"
  | "التقنية والذكاء الاصطناعي"
  | "الأمن السيبراني"
  | "الشبكات والبنية التحتية"
  | "التجارة والمبيعات"
  | "الصيانة والدعم الفني"
  | "التسويق والإبداع";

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

type ActivityItem = {
  code: string;
  name: string;
  sector: Exclude<SectorKey, "الكل">;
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

type SectorBox = {
  id: Exclude<SectorKey, "الكل">;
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
  tagline: "منظومة أعمال وفريق عمل يولد أفكاراً وخططاً وحلولاً عملية",
  phone: "0534999409",
  email: "info@wissam.sa",
  osTag: "WissamNexusOS",
};

const teamMembers: MemberCard[] = [
  {
    id: "lena",
    name: "لينا",
    role: "صانعة أفكار وحملات تسويقية",
    department: "التسويق والإبداع",
    focus: "توليد أفكار تسويقية، زوايا إعلانية، ونصوص تشد العميل",
    sampleOutput:
      "فكرة حملة: ابدأ بمنشور يطرح مشكلة شائعة يواجهها العميل، ثم قدّم حلاً واضحاً في 3 نقاط، واختم بدعوة مباشرة للتواصل أو طلب عرض.",
    quickRequest:
      "عطني 3 أفكار حملات تسويقية لخدمات وسام النغم القابضة مع نص إعلاني قصير",
    badge: "ل",
  },
  {
    id: "rakan",
    name: "راكان",
    role: "منتج محتوى مرئي وموشن",
    department: "التسويق والإبداع",
    focus: "تحويل الأفكار التسويقية إلى سيناريو مقطع قصير ومحتوى بصري",
    sampleOutput:
      "سيناريو 25 ثانية: ثانية 1-4 لقطة المشكلة، ثانية 5-18 عرض الحل والخدمة، ثانية 19-25 رقم التواصل وسام النغم القابضة.",
    quickRequest:
      "اكتب سيناريو مقطع فيديو قصير يوضح خدماتنا للعملاء بأسلوب بسيط وجذاب",
    badge: "ك",
  },
  {
    id: "abdulaziz",
    name: "عبدالعزيز",
    role: "مسؤول مبيعات وعروض تجارية",
    department: "التجارة والمبيعات",
    focus: "صياغة عروض الأسعار ومتابعة الفرص لتحويلها إلى بيع فعلي",
    sampleOutput:
      "نموذج عرض سعر: نطاق التنفيذ، مدة التسليم، السعر الإجمالي، وما يحصل عليه العميل بعد الاعتماد، مع رسالة متابعة بعد 24 ساعة.",
    quickRequest:
      "جهز مسودة عرض سعر ورسالة متابعة لعميل مهتم بالأجهزة والشبكات",
    badge: "ز",
  },
  {
    id: "muneera",
    name: "منيرة",
    role: "مسؤولة شراكات وعملاء",
    department: "التجارة والمبيعات",
    focus: "فتح باب التواصل مع العملاء والجهات وبناء شراكات عمل",
    sampleOutput:
      "رسالة تواصل مختصرة تركز على منفعة الطرف الآخر وتقترح مكالمة أو اجتماعاً قصيراً لتحديد الاحتياج.",
    quickRequest:
      "اكتب رسالة تعريفية قصيرة للتواصل مع شركات ومؤسسات لعرض خدماتنا",
    badge: "و",
  },
  {
    id: "abdullah",
    name: "عبدالله",
    role: "مطور حلول وأتمتة الذكاء الاصطناعي",
    department: "التقنية والذكاء الاصطناعي",
    focus: "أتمتة استقبال العملاء وتلخيص الطلبات وتوفير الوقت",
    sampleOutput:
      "فكرة أتمتة: استقبال استفسار العميل، تحديد نوع الخدمة المطلوبة تلقائياً، وتجهيز ملخص واضح لفريق المبيعات أو الدعم.",
    quickRequest:
      "اقترح فكرة أتمتة بالذكاء الاصطناعي لتسريع الرد على العملاء وتنظيم الطلبات",
    badge: "ع",
  },
  {
    id: "turki",
    name: "تركي",
    role: "مهندس أنظمة وتطبيقات",
    department: "التقنية والذكاء الاصطناعي",
    focus: "بناء المواقع والأنظمة وتجربة المستخدم الواضحة",
    sampleOutput:
      "تحسين تجربة الزائر: وضع الزر الأهم في الأعلى، توضيح الخدمة في سطرين، وتسهيل إرسال الطلب في أقل من 30 ثانية.",
    quickRequest:
      "اقترح خطوات عملية لتحسين واجهة الموقع وزيادة نسبة تواصل العملاء",
    badge: "ت",
  },
  {
    id: "reem",
    name: "ريم",
    role: "محللة بيانات وسوق",
    department: "التقنية والذكاء الاصطناعي",
    focus: "قياس النتائج ومعرفة أي فكرة أو خدمة تجيب تفاعلاً أعلى",
    sampleOutput:
      "مقارنة الأداء: تتبع عدد الاستفسارات لكل فكرة تسويقية ومدة الرد ونسبة التحويل إلى عرض سعر قبل التوسع في الإنفاق.",
    quickRequest:
      "حدد أهم المؤشرات التي نراقبها لقياس نجاح الحملات التسويقية والمبيعات",
    badge: "ر",
  },
  {
    id: "khaled",
    name: "خالد",
    role: "مدير العمليات والمشاريع",
    department: "الإدارة والعمليات",
    focus: "ترتيب الخطوات وتوزيع المهام ومتابعة التسليم في موعده",
    sampleOutput:
      "خطة تنفيذ: تحديد الهدف، تقسيمه إلى 3 خطوات واضحة، تعيين مسؤول لكل خطوة، ومراجعة النتيجة نهاية الأسبوع.",
    quickRequest:
      "رتب خطة عمل عملية لإطلاق حملة تسويقية ومتابعة نتائجها مع الفريق",
    badge: "خ",
  },
  {
    id: "noura",
    name: "نورة",
    role: "مستشارة النمو والخطط",
    department: "الإدارة والعمليات",
    focus: "بناء باقات خدمات وعروض مستمرة للعملاء",
    sampleOutput:
      "فكرة باقة: تقديم خدمة أساسية واضحة بسعر واضح، مع خيار إضافي للمتابعة أو الصيانة الدورية.",
    quickRequest:
      "اقترح فكرة باقة خدمات جذابة للعملاء الجدد مع طريقة تسعير واضحة",
    badge: "ن",
  },
  {
    id: "fahad",
    name: "فهد",
    role: "مختص حوكمة وأمن معلومات",
    department: "الأمن السيبراني",
    focus: "حماية بيانات العملاء وضبط الصلاحيات والنسخ الاحتياطي",
    sampleOutput:
      "ضبط الحماية: جمع البيانات الضرورية فقط في النماذج، تقييد الصلاحيات، والاحتفاظ بنسخة احتياطية للملفات المهمة.",
    quickRequest:
      "أعطني قائمة سريعة لضمان أمان بيانات العملاء وحسابات العمل",
    badge: "ف",
  },
  {
    id: "sara",
    name: "سارة",
    role: "مختصة فحص الثغرات والحماية",
    department: "الأمن السيبراني",
    focus: "فحص الجاهزية وسد الثغرات قبل إطلاق أي خدمة",
    sampleOutput:
      "فحص قبل الإطلاق: مراجعة الروابط، النماذج، وصلاحيات الوصول للتأكد من عدم وجود خطأ يوقف الخدمة وقت الحملة.",
    quickRequest:
      "ما أهم الفحوصات السريعة التي نعملها قبل إطلاق أي صفحة أو حملة جديدة؟",
    badge: "س",
  },
  {
    id: "mohammed",
    name: "محمد",
    role: "مهندس شبكات وتمديدات",
    department: "الشبكات والبنية التحتية",
    focus: "تجهيز الشبكات والاتصالات والبنية الميدانية للعملاء",
    sampleOutput:
      "عرض شبكة عملي: معاينة الموقع، تحديد مسار التمديد، تركيب النقاط والأجهزة، واختبار الاتصال قبل التسليم.",
    quickRequest:
      "جهز خطوات عرض وتنفيذ خدمة تمديد الشبكات والاتصالات لعميل تجاري",
    badge: "م",
  },
  {
    id: "faisal",
    name: "فيصل",
    role: "مختص خوادم واستضافة سحابية",
    department: "الشبكات والبنية التحتية",
    focus: "استقرار الاستضافة وسرعة تحميل المواقع والأنظمة",
    sampleOutput:
      "استقرار التشغيل: مراقبة سرعة الاستجابة والجاهزية خاصة عند إطلاق حملة تسويقية تجلب زيارات مفاجئة.",
    quickRequest:
      "كيف نضمن جاهزية الموقع واستقراره وقت إطلاق حملة إعلانية؟",
    badge: "ص",
  },
  {
    id: "sultan",
    name: "سلطان",
    role: "فني صيانة ودعم أجهزة",
    department: "الصيانة والدعم الفني",
    focus: "صيانة الحواسيب والطابعات والهواتف وتقديم حلول سريعة",
    sampleOutput:
      "خدمة صيانة عملية: تشخيص سريع للعطل، توضيح التكلفة قبل الإصلاح، وفحص شامل للجهاز بعد الصيانة.",
    quickRequest:
      "صغ عرض خدمة صيانة دورية للحواسيب والطابعات وأجهزة المكاتب",
    badge: "ط",
  },
  {
    id: "nawaf",
    name: "نواف",
    role: "مسؤول خدمة العملاء والبلاغات",
    department: "الصيانة والدعم الفني",
    focus: "متابعة استفسارات وطلبات العملاء حتى إغلاقها بنجاح",
    sampleOutput:
      "تجربة عميل واضحة: تأكيد استلام الطلب فوراً، تحديد وقت الرد، والمتابعة حتى يتأكد العميل من حل طلبه.",
    quickRequest:
      "اكتب خطوات متابعة طلبات العملاء من لحظة التواصل حتى إغلاق الطلب",
    badge: "ق",
  },
];

const deptFilters: DeptFilter[] = [
  "الكل",
  "التسويق والإبداع",
  "التجارة والمبيعات",
  "التقنية والذكاء الاصطناعي",
  "الإدارة والعمليات",
  "الأمن السيبراني",
  "الشبكات والبنية التحتية",
  "الصيانة والدعم الفني",
];

const sectorBoxes: SectorBox[] = [
  {
    id: "البرمجيات والـ AI",
    title: "الذكاء الاصطناعي والبرمجيات",
    summary:
      "تطوير التطبيقات، الأتمتة، تكامل الأنظمة، الأمن السيبراني، والبيانات.",
    leads: ["لينا", "عبدالله", "تركي"],
    badgeText: "16 نشاطاً",
    badgeStyle: "bg-emerald-500/15 text-emerald-300 border-emerald-400/30",
    promptExample:
      "أفكار تسويقية ونصوص إعلانية للتعريف بحلول الأتمتة وتطوير التطبيقات",
  },
  {
    id: "البنية التحتية والصيانة",
    title: "الشبكات والبنية التحتية والصيانة",
    summary:
      "تمديد الشبكات والاتصالات، الحواسيب المركزية، الاستضافة، وصيانة الأجهزة.",
    leads: ["محمد", "سلطان", "فيصل"],
    badgeText: "15 نشاطاً",
    badgeStyle: "bg-cyan-500/15 text-cyan-300 border-cyan-400/30",
    promptExample:
      "فكرة عرض وعرض تسويقي لخدمات تمديد الشبكات وصيانة الأجهزة للمكاتب",
  },
  {
    id: "التجزئة والجملة",
    title: "التجارة والجملة والتجزئة",
    summary:
      "توريد وبيع الحواسيب، الهواتف، الكاميرات، الإكسسوارات، وقطع الغيار.",
    leads: ["عبدالعزيز", "منيرة", "لينا"],
    badgeText: "8 أنشطة",
    badgeStyle: "bg-amber-400/15 text-amber-300 border-amber-400/30",
    promptExample:
      "أفكار عروض وحملات لمبيعات الجملة والتجزئة للأجهزة والملحقات",
  },
  {
    id: "الفنون والإنتاج",
    title: "الإعلام والفنون والإنتاج",
    summary:
      "إدارة المواهب، الإنتاج المسرحي والفنون الأدائية، الفنون البصرية، والموسيقى.",
    leads: ["لينا", "راكان", "نورة"],
    badgeText: "6 أنشطة",
    badgeStyle: "bg-purple-500/15 text-purple-300 border-purple-400/30",
    promptExample:
      "أفكار حملات ومحتوى مرئي لإبراز أنشطة الإنتاج الفني والمواهب والفعاليات",
  },
];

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
  { code: "465971", name: "البيع بالجملة للمعدات وأدوات التحكم بالحواسيب", sector: "التجزئة والجملة" },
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

const sectorFilters: SectorKey[] = [
  "الكل",
  "البرمجيات والـ AI",
  "البنية التحتية والصيانة",
  "التجزئة والجملة",
  "الفنون والإنتاج",
];

function createOutputText(member: MemberCard, requestText: string): string {
  if (member.id === "lena") {
    return `أفكار تسويقية لـ (${requestText}): 1) فكرة تستهدف ألم العميل وتعرض حلاً واضحاً في 3 نقاط. 2) فكرة مقارنة قبل وبعد الخدمة. 3) فكرة عرض أو تواصل مباشر لاختبار التفاعل.`;
  }
  if (member.id === "rakan") {
    return `سيناريو مقترح لـ (${requestText}): بداية سريعة تلفت الانتباه، ثم توضيح الخدمة بشكل عملي، وختام بدعوة واضحة للتواصل.`;
  }
  if (member.id === "abdulaziz") {
    return `مسودة عرض وعمل لـ (${requestText}): تحديد نطاق التنفيذ، المدة المتوقعة، السعر، وخطوة متابعة مباشرة مع العميل.`;
  }
  return `مخرج عملي من ${member.name} بخصوص (${requestText}): تجهيز خطوات واضحة ضمن ${member.department} جاهزة للمراجعة والاعتماد.`;
}

export default function PracticalHomePage() {
  const [selectedSector, setSelectedSector] = useState<SectorKey>("الكل");
  const [selectedDept, setSelectedDept] = useState<DeptFilter>("الكل");
  const [chosenMemberName, setChosenMemberName] = useState<string>("لينا");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [requestInput, setRequestInput] = useState<string>("");
  const [activeSectorId, setActiveSectorId] =
    useState<Exclude<SectorKey, "الكل">>("البرمجيات والـ AI");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const [decisions, setDecisions] = useState<DecisionTask[]>([
    {
      id: "d-init-1",
      title: "تجهيز أفكار حملات تسويقية لخدمات وسام النغم القابضة",
      owner: "لينا",
      department: "التسويق والإبداع",
      outputNote:
        "3 زوايا تسويقية: حل المشكلة بسرعة، مقارنة قبل وبعد، ودعوة مباشرة للتواصل أو طلب عرض.",
      valueSar: 95000,
      status: "بانتظار وسام النغم",
    },
    {
      id: "d-init-2",
      title: "ترتيب خطة المتابعة والعروض التجارية للعملاء",
      owner: "عبدالعزيز",
      department: "التجارة والمبيعات",
      outputNote:
        "تجهيز عرض سعر واضح وسريع مع خطة متابعة خلال 24 ساعة لتحويل الاستفسارات إلى طلبات.",
      valueSar: 140000,
      status: "قيد التنفيذ",
    },
  ]);

  const activeSector =
    sectorBoxes.find((s) => s.id === activeSectorId) || sectorBoxes[0];

  const filteredMembers = useMemo(() => {
    if (selectedDept === "الكل") return teamMembers;
    return teamMembers.filter((m) => m.department === selectedDept);
  }, [selectedDept]);

  const filteredActivities = useMemo(() => {
    return activities.filter((item) => {
      const okSector =
        selectedSector === "الكل" || item.sector === selectedSector;
      const q = searchQuery.trim().toLowerCase();
      const okQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.code.toLowerCase().includes(q) ||
        item.sector.toLowerCase().includes(q);
      return okSector && okQuery;
    });
  }, [selectedSector, searchQuery]);

  const approvedTotalSar = useMemo(() => {
    return decisions
      .filter((d) => d.status === "معتمد")
      .reduce((sum, d) => sum + d.valueSar, 420000);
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
      outputNote: createOutputText(target, text),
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
                {brandMeta.osTag} • PRACTICAL WORKSPACE
              </span>
            </div>
          </a>

          <nav className="flex flex-wrap items-center gap-2">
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
            <a
              href="#activities-list"
              className="rounded-xl px-3.5 py-2 text-xs font-semibold text-zinc-300 transition hover:bg-white/5 hover:text-white"
            >
              الأنشطة ({activities.length})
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
            بإشراف {brandMeta.leaderName} • أفكار تسويقية، خطط، وعروض عملية
          </div>

          <h1 className="bg-gradient-to-b from-white via-amber-50 to-amber-200/75 bg-clip-text text-4xl font-black tracking-tight text-transparent sm:text-6xl lg:text-7xl">
            {brandMeta.displayName}
          </h1>

          <p className="mt-4 text-base font-bold text-amber-300 sm:text-xl">
            {brandMeta.tagline}
          </p>

          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
            منصة تجمع أنشطة {brandMeta.displayName} مع فريق عمل يولّد لك أفكاراً
            تسويقية، نصوصاً إعلانية، عروضاً، وخطط تنفيذ تقدر تراجعها وتعتمدها
            وتتابع حركتهم في المقر.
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
              href="#activities-list"
              className="rounded-2xl border border-white/15 bg-white/5 px-6 py-4 text-sm font-semibold text-zinc-200 backdrop-blur transition hover:border-white/30 hover:bg-white/10"
            >
              الأنشطة التجارية ({activities.length})
            </a>
          </div>

          <div className="mt-14 grid w-full max-w-5xl grid-cols-2 gap-3 rounded-3xl border border-white/10 bg-zinc-900/65 p-4 backdrop-blur-xl lg:grid-cols-4">
            <div className="rounded-2xl border border-white/5 bg-black/40 p-4 text-right">
              <p className="text-[11px] text-zinc-500">قيمة الأعمال المعتمدة</p>
              <p className="mt-1 font-mono text-lg font-extrabold text-emerald-400">
                {approvedTotalSar.toLocaleString("ar-SA")} ر.س
              </p>
            </div>

            <div className="rounded-2xl border border-white/5 bg-black/40 p-4 text-right">
              <p className="text-[11px] text-zinc-500">الأنشطة التجارية</p>
              <p className="mt-1 text-lg font-extrabold text-white">
                {activities.length} نشاطاً • 4 قطاعات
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
        <section className="space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="font-mono text-xs text-amber-300">
                BUSINESS SECTORS
              </span>
              <h2 className="mt-1 text-2xl font-black text-white sm:text-3xl">
                قطاعات {brandMeta.displayName}
              </h2>
            </div>
            <p className="text-xs text-zinc-400">
              اختر قطاعاً لتوليد فكرة أو خطة عمل سريعة له
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {sectorBoxes.map((box) => {
              const selected = activeSector.id === box.id;
              return (
                <button
                  key={box.id}
                  type="button"
                  onClick={() => setActiveSectorId(box.id)}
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
                القطاع المحدد: {activeSector.title}
              </p>
              <p className="text-xs text-zinc-300">
                {activeSector.promptExample}
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() =>
                  sendRequest(activeSector.promptExample, activeSector.leads[0])
                }
                className="rounded-xl bg-amber-400 px-4 py-2.5 text-xs font-extrabold text-zinc-950 transition hover:bg-amber-300"
              >
                اطلب الفكرة الآن
              </button>
              <Link
                href="/office"
                className="rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-white/10"
              >
                شاهد الفريق في المقر ←
              </Link>
            </div>
          </div>
        </section>

        <section id="team-section" className="space-y-6">
          <div>
            <span className="font-mono text-xs text-amber-300">
              PRACTICAL TEAM & IDEAS
            </span>
            <h2 className="mt-1 text-2xl font-black text-white sm:text-3xl">
              فريق العمل والأفكار العملية ({filteredMembers.length})
            </h2>
            <p className="mt-1 text-xs text-zinc-400">
              أسماء مباشرة ودور واضح لكل عضو: أفكار تسويقية، سيناريوهات،
              عروض أسعار، أتمتة، ومتابعة.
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
              اطلب فكرة أو مهمة من الفريق ({brandMeta.leaderName})
            </h2>
            <p className="mt-1 text-xs text-zinc-400">
              اختر الشخص المطلوب واكتب الفكرة التسويقية أو المهمة اللي تبيها
              لتظهر في السجل وتقدر تعتمدها.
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
              placeholder={`مثال: عطني أفكار تسويقية ونص إعلاني لـ ${chosenMemberName}...`}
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

        <section id="activities-list" className="space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="font-mono text-xs text-amber-300">
                COMMERCIAL ACTIVITIES
              </span>
              <h2 className="mt-1 text-2xl font-black text-white">
                الأنشطة التجارية المعتمدة ({filteredActivities.length})
              </h2>
            </div>

            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ابحث باسم النشاط أو الكود..."
              className="w-full rounded-xl border border-white/15 bg-zinc-900/80 px-4 py-2.5 text-xs text-white placeholder-zinc-500 focus:border-amber-400 focus:outline-none sm:w-72"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {sectorFilters.map((sector) => (
              <button
                key={sector}
                type="button"
                onClick={() => setSelectedSector(sector)}
                className={`rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                  selectedSector === sector
                    ? "bg-amber-400 text-zinc-950"
                    : "border border-white/10 bg-zinc-900/60 text-zinc-300 hover:border-white/25"
                }`}
              >
                {sector}
              </button>
            ))}
          </div>

          {filteredActivities.length === 0 ? (
            <div className="rounded-2xl border border-white/10 bg-zinc-900/40 p-8 text-center text-xs text-zinc-400">
              لا توجد أنشطة مطابقة للبحث.
            </div>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {filteredActivities.map((act) => (
                <div
                  key={`${act.code}-${act.name}`}
                  className="rounded-2xl border border-white/10 bg-zinc-900/45 p-4 transition hover:border-amber-400/35 hover:bg-zinc-900/75"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="rounded-lg border border-amber-400/25 bg-amber-400/10 px-2.5 py-0.5 font-mono font-bold text-amber-300">
                      {act.code}
                    </span>
                    <span className="text-[11px] text-zinc-400">
                      {act.sector}
                    </span>
                  </div>
                  <p className="mt-2.5 text-sm font-semibold leading-relaxed text-zinc-100">
                    {act.name}
                  </p>
                </div>
              ))}
            </div>
          )}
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
