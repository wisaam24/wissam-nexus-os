"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

type SectorKey =
  | "الكل"
  | "البرمجيات والـ AI"
  | "البنية التحتية والصيانة"
  | "التجزئة والجملة"
  | "الفنون والإنتاج";

type DepartmentFilter =
  | "الكل"
  | "الإدارة التنفيذية"
  | "التقنية والذكاء الاصطناعي"
  | "الأمن السيبراني"
  | "الشبكات والبنية التحتية"
  | "التجارة والمبيعات"
  | "الصيانة والدعم الفني"
  | "الإعلام والإبداع";

type ExpertProfile = {
  id: string;
  name: string;
  role: string;
  department: Exclude<DepartmentFilter, "الكل">;
  expertise: string;
  style: string;
  bio: string;
  recommendation: string;
  badge: string;
};

type ActivityItem = {
  code: string;
  name: string;
  sector: Exclude<SectorKey, "الكل">;
};

type TaskItem = {
  id: string;
  title: string;
  leadExpert: string;
  department: string;
  impactSar: number;
  status: "بانتظار موافقة وسام النغم" | "معتمد" | "قيد التنفيذ";
};

type SectorPillar = {
  id: Exclude<SectorKey, "الكل">;
  title: string;
  subtitle: string;
  leads: string[];
  highlight: string;
  badgeClass: string;
  borderClass: string;
  quickPrompt: string;
};

const companyBrand = {
  displayName: "وسام النغم القابضة",
  legalName: "مؤسسة وسام النغم القابضة",
  ceoName: "وسام النغم",
  slogan: "فخامة الإدارة المؤسسية وقوة الذكاء الاصطناعي",
  phone: "0534999409",
  email: "info@wissam.sa",
  osLabel: "WissamNexusOS",
};

const expertsList: ExpertProfile[] = [
  {
    id: "khaled",
    name: "د. خالد العتيبي",
    role: "الرئيس التنفيذي للعمليات (COO)",
    department: "الإدارة التنفيذية",
    expertise: "إدارة المشاريع والتحول الرقمي وتشغيل الشركات",
    style: "حازم ومنظم، يربط المبادرات بالجدول الزمني ومؤشرات الإنجاز",
    bio: "يقود التنسيق التشغيلي بين القطاعات المختلفة ويضمن تحويل قرارات مجلس الإدارة إلى خطط تنفيذية منضبطة.",
    recommendation:
      "البدء بمشروع مدمج يجمع الذكاء الاصطناعي وتكامل الأنظمة لعملاء الشركات.",
    badge: "خ.ع",
  },
  {
    id: "noura",
    name: "د. نورة الشمري",
    role: "المستشار الاستراتيجي",
    department: "الإدارة التنفيذية",
    expertise: "استراتيجيات الأعمال والنمو وبناء المزايا التنافسية",
    style: "تحليلية استشرافية، تقيس الفرص طويلة المدى وتوازن المخاطر",
    bio: "تقدم توصيات استراتيجية مبنية على دراسة الأسواق والفرص التجارية لتعظيم قيمة المؤسسة ونموها المستدام.",
    recommendation:
      "تأسيس باقات سنوية للصيانة والاستضافة السحابية لضمان استقرار الإيرادات.",
    badge: "ن.ش",
  },
  {
    id: "abdullah",
    name: "م. عبدالله المطيري",
    role: "كبير مستشاري الذكاء الاصطناعي",
    department: "التقنية والذكاء الاصطناعي",
    expertise: "تخطيط الحلول الذكية ووكلاء AI Agents",
    style: "عملي ومعماري، يحول الأهداف التجارية إلى مسارات عمل ذكية",
    bio: "يصمم الأنظمة الذكية والوكلاء الآليين لأتمتة العمليات وتحسين سرعة ودقة القرارات التشغيلية.",
    recommendation:
      "تخصيص وكيل ذكي لكل قطاع لرفع سرعة الاستجابة وتقليل الجهد التشغيلي.",
    badge: "ع.م",
  },
  {
    id: "turki",
    name: "م. تركي الحربي",
    role: "كبير مهندسي البرمجيات",
    department: "التقنية والذكاء الاصطناعي",
    expertise: "تطوير الأنظمة والتطبيقات وتكامل الأنظمة",
    style: "دقيق وهندسي، يركز على قابلية التوسع وجودة الكود والواجهة",
    bio: "يشرف على بناء التطبيقات والمنصات البرمجية وتكامل الأنظمة وفق أعلى معايير الأداء والاعتمادية.",
    recommendation:
      "اعتماد معمارية معيارية تتيح إطلاق التطبيقات والأنظمة بسرعة أعلى.",
    badge: "ت.ح",
  },
  {
    id: "reem",
    name: "د. ريم القحطاني",
    role: "خبيرة علوم البيانات والبيانات الضخمة",
    department: "التقنية والذكاء الاصطناعي",
    expertise: "التحليلات المتقدمة والتنبؤات والبيانات الضخمة",
    style: "مبنية على الأرقام، لا تقبل قراراً دون مؤشرات ونتائج قياس",
    bio: "تحلل البيانات التشغيلية والسوقية وتبني نماذج تنبؤية لدعم المبيعات وتخطيط الموارد.",
    recommendation:
      "تفعيل لوحات مؤشرات تنبؤية لمتابعة المبيعات والطلب في كل قطاع.",
    badge: "ر.ق",
  },
  {
    id: "fahad",
    name: "د. فهد الزهراني",
    role: "كبير مستشاري الأمن السيبراني",
    department: "الأمن السيبراني",
    expertise: "إدارة المخاطر والحوكمة والامتثال الأمني",
    style: "وقائي وصارم في الحوكمة، يضع الضوابط الأمنية قبل الإطلاق",
    bio: "يضع أطر الحوكمة والامتثال وإدارة المخاطر السيبرانية لحماية بيانات وأصول المؤسسة وعملائها.",
    recommendation:
      "تطبيق صلاحيات صارمة وتشفير شامل وتدقيق دوري لجميع الأنظمة.",
    badge: "ف.ز",
  },
  {
    id: "sara",
    name: "م. سارة العنزي",
    role: "خبيرة اختبار الاختراق والدفاع السيبراني",
    department: "الأمن السيبراني",
    expertise: "تقييم الثغرات والحماية الاستباقية",
    style: "هجومية دفاعية، تبحث عن نقاط الضعف قبل أن يستغلها أحد",
    bio: "تنفذ اختبارات الاختراق وتقييم الثغرات لضمان جاهزية البنية الرقمية والتطبيقات أمام التهديدات.",
    recommendation:
      "إجراء اختبارات اختراق دورية قبل تسليم أي مشروع تقني للعملاء.",
    badge: "س.ع",
  },
  {
    id: "mohammed",
    name: "م. محمد الدوسري",
    role: "كبير مهندسي الشبكات",
    department: "الشبكات والبنية التحتية",
    expertise: "البنية التحتية والاتصالات وتمديد الشبكات",
    style: "ميداني ومنهجي، يضمن استقرار الاتصال وتكامل التمديدات",
    bio: "يخطط ويشرف على شبكات الكمبيوتر والاتصالات والحواسيب المركزية وفق المعايير الهندسية المعتمدة.",
    recommendation:
      "توحيد معايير التمديد والشبكات لتقليل الأعطال ورفع الكفاءة.",
    badge: "م.د",
  },
  {
    id: "faisal",
    name: "م. فيصل الرشيدي",
    role: "خبير الخوادم والحوسبة السحابية",
    department: "الشبكات والبنية التحتية",
    expertise: "الخوادم والاستضافة وبيئات السحابة",
    style: "موثوق وعالي الجاهزية، يركز على الاستمرارية والنسخ الاحتياطي",
    bio: "يدير بيئات الاستضافة والخوادم السحابية لضمان استمرارية الأعمال والجاهزية العالية للتطبيقات.",
    recommendation:
      "تفعيل النسخ الاحتياطي التلقائي متعدد المناطق للمشاريع الحرجة.",
    badge: "ف.ر",
  },
  {
    id: "abdulaziz",
    name: "أ. عبدالعزيز السبيعي",
    role: "مدير المبيعات التجارية",
    department: "التجارة والمبيعات",
    expertise: "مبيعات الجملة والتجزئة للأجهزة والأنظمة",
    style: "تجاري ومباشر، يركز على إغلاق الفرص وتحقيق العائد الفوري",
    bio: "يقود المبيعات التجارية والتوريد للأجهزة والملحقات والأنظمة ويعمل على تنمية الإيرادات والفرص.",
    recommendation:
      "تقديم عروض مجمعة للأجهزة والشبكات لرفع متوسط قيمة الصفقة.",
    badge: "ع.س",
  },
  {
    id: "muneera",
    name: "أ. منيرة الحربي",
    role: "مستشار تطوير الأعمال",
    department: "التجارة والمبيعات",
    expertise: "الشراكات الاستراتيجية وبناء علاقات العملاء",
    style: "دبلوماسية واستراتيجية، تبني شراكات طويلة الأمد مع الجهات",
    bio: "تطور الشراكات التجارية وتفتح قنوات جديدة مع العملاء والجهات لتوسيع نطاق أعمال المؤسسة.",
    recommendation:
      "إبرام اتفاقيات توريد وشراكة مع مزودي الحلول والجهات المستفيدة.",
    badge: "م.ح",
  },
  {
    id: "sultan",
    name: "م. سلطان المطيري",
    role: "كبير خبراء الصيانة التقنية",
    department: "الصيانة والدعم الفني",
    expertise: "صيانة الحواسيب والطابعات والهواتف والأجهزة",
    style: "عملي وسريع التشخيص، يحول الأعطال إلى حلول جذرية",
    bio: "يقود فرق الصيانة والدعم الفني للأجهزة والمعدات والملحقات لضمان سرعة الإصلاح واستقرار التشغيل.",
    recommendation:
      "إطلاق عقود صيانة وقائية دورية لتقليل توقف أجهزة العملاء.",
    badge: "س.م",
  },
  {
    id: "nawaf",
    name: "أ. نواف القحطاني",
    role: "خبير خدمة العملاء والدعم",
    department: "الصيانة والدعم الفني",
    expertise: "إدارة البلاغات والتذاكر وتجربة المستفيد",
    style: "متعاون ومنضبط بالوقت، يتابع رضا العميل حتى إغلاق التذكرة",
    bio: "يشرف على تجربة العملاء ومعالجة البلاغات والتذاكر بكفاءة عالية ووضوح في المتابعة.",
    recommendation:
      "تحديد مستويات خدمة (SLA) واضحة لكل بلاغ تقني أو استفسار.",
    badge: "ن.ق",
  },
  {
    id: "lena",
    name: "أ. لينا الشمري",
    role: "المدير الإبداعي",
    department: "الإعلام والإبداع",
    expertise: "الهوية البصرية والحملات الإبداعية والفنون",
    style: "مبتكرة وجمالية، تربط الهوية البصرية برسالة العلامة التجارية",
    bio: "تصوغ الرؤية الإبداعية والهوية البصرية والحملات التسويقية والفنية بما يعكس مكانة المؤسسة.",
    recommendation:
      "توحيد الهوية البصرية والحملات الإعلانية عبر جميع المنصات.",
    badge: "ل.ش",
  },
  {
    id: "rakan",
    name: "أ. راكان العتيبي",
    role: "خبير الإنتاج الرقمي والرسوم المتحركة",
    department: "الإعلام والإبداع",
    expertise: "الموشن جرافيك والرسوم المتحركة والإنتاج الرقمي",
    style: "بصري وسردي، يحول الأفكار المعقدة إلى محتوى مرئي جذاب",
    bio: "ينتج المحتوى البصري والرسوم المتحركة والموشن جرافيك لإبراز المشاريع والخدمات بأسلوب حديث.",
    recommendation:
      "إنتاج عروض مرئية قصيرة توضح حلول المؤسسة للعملاء بسرعة.",
    badge: "ر.ع",
  },
];

const departmentFilters: DepartmentFilter[] = [
  "الكل",
  "الإدارة التنفيذية",
  "التقنية والذكاء الاصطناعي",
  "الأمن السيبراني",
  "الشبكات والبنية التحتية",
  "التجارة والمبيعات",
  "الصيانة والدعم الفني",
  "الإعلام والإبداع",
];

const sectorPillars: SectorPillar[] = [
  {
    id: "البرمجيات والـ AI",
    title: "الذكاء الاصطناعي والبرمجيات",
    subtitle:
      "تطوير التطبيقات، وكلاء الذكاء الاصطناعي، تكامل الأنظمة، الأمن السيبراني، والبيانات الضخمة.",
    leads: ["م. عبدالله المطيري", "م. تركي الحربي", "د. فهد الزهراني"],
    highlight: "16 نشاطاً متخصصاً",
    badgeClass: "bg-emerald-500/15 text-emerald-300 border-emerald-400/30",
    borderClass: "hover:border-emerald-400/40",
    quickPrompt:
      "إطلاق منصة ذكاء اصطناعي وتكامل أنظمة مع حوكمة أمن سيبراني لعملاء الشركات",
  },
  {
    id: "البنية التحتية والصيانة",
    title: "البنية التحتية والشبكات والصيانة",
    subtitle:
      "تركيب الحواسيب المركزية، تمديد الشبكات والاتصالات، الاستضافة السحابية، وصيانة الأجهزة.",
    leads: ["م. محمد الدوسري", "م. فيصل الرشيدي", "م. سلطان المطيري"],
    highlight: "15 نشاطاً متخصصاً",
    badgeClass: "bg-cyan-500/15 text-cyan-300 border-cyan-400/30",
    borderClass: "hover:border-cyan-400/40",
    quickPrompt:
      "تجهيز بنية تحتية وشبكات متكاملة مع عقود صيانة واستضافة سحابية عالية الجاهزية",
  },
  {
    id: "التجزئة والجملة",
    title: "التجارة والجملة والتجزئة",
    subtitle:
      "البيع بالجملة والتجزئة للحواسيب، الهواتف الذكية، الكاميرات، الإكسسوارات، وقطع الغيار.",
    leads: ["أ. عبدالعزيز السبيعي", "أ. منيرة الحربي", "أ. نواف القحطاني"],
    highlight: "8 أنشطة تجارية",
    badgeClass: "bg-amber-400/15 text-amber-300 border-amber-400/30",
    borderClass: "hover:border-amber-400/40",
    quickPrompt:
      "إطلاق خط توريد جملة وتجزئة للأجهزة التقنية والملحقات مع شراكات تجارية موسعة",
  },
  {
    id: "الفنون والإنتاج",
    title: "الإعلام والفنون والإنتاج",
    subtitle:
      "إدارة المواهب، الإنتاج المسرحي والفنون الأدائية، الفنون البصرية، والفرق الموسيقية.",
    leads: ["أ. لينا الشمري", "أ. راكان العتيبي", "د. نورة الشمري"],
    highlight: "6 أنشطة إبداعية",
    badgeClass: "bg-purple-500/15 text-purple-300 border-purple-400/30",
    borderClass: "hover:border-purple-400/40",
    quickPrompt:
      "إطلاق إنتاج فني وبصري متكامل وإدارة مواهب وحملات إبداعية لوسام النغم القابضة",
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
  { code: "465208", name: "البيع بالجملة لأجهزة الخرائط الرقمية", sector: "التجزئة والجملة" },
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

export default function LuxuryHomePage() {
  const [selectedSector, setSelectedSector] = useState<SectorKey>("الكل");
  const [selectedDept, setSelectedDept] = useState<DepartmentFilter>("الكل");
  const [chosenExpertName, setChosenExpertName] =
    useState<string>("د. خالد العتيبي");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [directiveInput, setDirectiveInput] = useState<string>("");
  const [activePillarId, setActivePillarId] =
    useState<Exclude<SectorKey, "الكل">>("البرمجيات والـ AI");
  const [copiedContact, setCopiedContact] = useState<string | null>(null);

  const [tasks, setTasks] = useState<TaskItem[]>([
    {
      id: "t-init-1",
      title: `اعتماد المقر الرقمي والهوية المؤسسية لـ ${companyBrand.displayName}`,
      leadExpert: "د. خالد العتيبي",
      department: "الإدارة التنفيذية",
      impactSar: 250000,
      status: "بانتظار موافقة وسام النغم",
    },
    {
      id: "t-init-2",
      title: "دراسة الفرص الاستراتيجية وتوسيع العقود المؤسسية",
      leadExpert: "د. نورة الشمري",
      department: "الإدارة التنفيذية",
      impactSar: 180000,
      status: "قيد التنفيذ",
    },
  ]);

  const activePillar =
    sectorPillars.find((p) => p.id === activePillarId) || sectorPillars[0];

  const filteredExperts = useMemo(() => {
    if (selectedDept === "الكل") return expertsList;
    return expertsList.filter((exp) => exp.department === selectedDept);
  }, [selectedDept]);

  const filteredActivities = useMemo(() => {
    return activities.filter((item) => {
      const matchesSector =
        selectedSector === "الكل" || item.sector === selectedSector;
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.code.toLowerCase().includes(q) ||
        item.sector.toLowerCase().includes(q);
      return matchesSector && matchesQuery;
    });
  }, [selectedSector, searchQuery]);

  const approvedVolumeSar = useMemo(() => {
    return tasks
      .filter((t) => t.status === "معتمد")
      .reduce((acc, t) => acc + t.impactSar, 420000);
  }, [tasks]);

  const submitDirective = (textToSend?: string, expertOverride?: string) => {
    const finalText = (textToSend ?? directiveInput).trim();
    if (!finalText) return;

    const targetExpert =
      expertsList.find((e) => e.name === (expertOverride ?? chosenExpertName)) ||
      expertsList[0];

    const newTask: TaskItem = {
      id: `task-${Date.now()}`,
      title: finalText,
      leadExpert: targetExpert.name,
      department: targetExpert.department,
      impactSar: 165000,
      status: "بانتظار موافقة وسام النغم",
    };

    setTasks((prev) => [newTask, ...prev]);
    if (!textToSend) setDirectiveInput("");
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitDirective();
  };

  const handleApprove = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, status: "معتمد" } : t))
    );
  };

  const copyValue = async (label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedContact(label);
      setTimeout(() => setCopiedContact(null), 2000);
    } catch {
      setCopiedContact(null);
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
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-amber-400/40 bg-gradient-to-br from-amber-400/20 via-amber-500/10 to-emerald-500/10 font-mono text-xs font-black text-amber-300 shadow-inner">
              WN
            </div>
            <div>
              <span className="block text-sm font-extrabold text-white">
                {companyBrand.displayName}
              </span>
              <span className="block font-mono text-[10px] text-amber-300/80">
                {companyBrand.osLabel} • EXECUTIVE SUITE
              </span>
            </div>
          </a>

          <nav className="flex flex-wrap items-center gap-2">
            <a
              href="#pillars"
              className="rounded-xl px-3.5 py-2 text-xs font-semibold text-zinc-300 transition hover:bg-white/5 hover:text-white"
            >
              القطاعات
            </a>
            <a
              href="#advisory-board"
              className="rounded-xl px-3.5 py-2 text-xs font-semibold text-zinc-300 transition hover:bg-white/5 hover:text-white"
            >
              الخبراء ({expertsList.length})
            </a>
            <a
              href="#executive-desk"
              className="rounded-xl px-3.5 py-2 text-xs font-semibold text-zinc-300 transition hover:bg-white/5 hover:text-white"
            >
              غرفة القرار
            </a>
            <a
              href="#registry"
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
            الرئيس التنفيذي: {companyBrand.ceoName} • منظومة أعمال ذكية متكاملة
          </div>

          <h1 className="bg-gradient-to-b from-white via-amber-50 to-amber-200/75 bg-clip-text text-4xl font-black tracking-tight text-transparent sm:text-6xl lg:text-7xl">
            {companyBrand.displayName}
          </h1>

          <p className="mt-4 text-base font-bold text-amber-300 sm:text-xl">
            {companyBrand.slogan}
          </p>

          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
            منصة قيادة وتشغيل رقمية تجمع بين الذكاء الاصطناعي والبرمجيات،
            البنية التحتية والشبكات، التوريد التجاري، والإنتاج الفني ضمن تجربة
            تفاعلية حية.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/office"
              className="inline-flex items-center gap-2.5 rounded-2xl bg-gradient-to-l from-amber-400 via-amber-300 to-yellow-200 px-7 py-4 text-sm font-black text-zinc-950 shadow-xl shadow-amber-500/20 transition hover:scale-[1.03]"
            >
              المكتب التفاعلي وحركة الوكلاء
              <span aria-hidden="true">←</span>
            </Link>

            <a
              href="#advisory-board"
              className="rounded-2xl border border-amber-400/30 bg-amber-400/10 px-7 py-4 text-sm font-bold text-amber-200 transition hover:bg-amber-400/20"
            >
              سير الخبراء والمستشارين
            </a>

            <a
              href="#executive-desk"
              className="rounded-2xl border border-white/15 bg-white/5 px-6 py-4 text-sm font-semibold text-zinc-200 backdrop-blur transition hover:border-white/30 hover:bg-white/10"
            >
              غرفة القرار التنفيذي
            </a>
          </div>

          <div className="mt-14 grid w-full max-w-5xl grid-cols-2 gap-3 rounded-3xl border border-white/10 bg-zinc-900/65 p-4 backdrop-blur-xl lg:grid-cols-4">
            <div className="rounded-2xl border border-white/5 bg-black/40 p-4 text-right">
              <p className="text-[11px] text-zinc-500">حجم المشاريع المعتمدة</p>
              <p className="mt-1 font-mono text-lg font-extrabold text-emerald-400">
                {approvedVolumeSar.toLocaleString("ar-SA")} ر.س
              </p>
            </div>

            <div className="rounded-2xl border border-white/5 bg-black/40 p-4 text-right">
              <p className="text-[11px] text-zinc-500">السجل التجاري المعتمد</p>
              <p className="mt-1 text-lg font-extrabold text-white">
                {activities.length} نشاطاً • 4 قطاعات
              </p>
            </div>

            <button
              type="button"
              onClick={() => copyValue("phone", companyBrand.phone)}
              className="group rounded-2xl border border-white/5 bg-black/40 p-4 text-right transition hover:border-amber-400/40"
            >
              <div className="flex items-center justify-between text-[11px] text-zinc-500">
                <span>رقم التواصل الرسمي</span>
                <span className="text-amber-300 opacity-80 group-hover:opacity-100">
                  {copiedContact === "phone" ? "تم النسخ ✓" : "نسخ"}
                </span>
              </div>
              <p
                dir="ltr"
                className="mt-1 font-mono text-base font-extrabold text-amber-300"
              >
                {companyBrand.phone}
              </p>
            </button>

            <button
              type="button"
              onClick={() => copyValue("email", companyBrand.email)}
              className="group rounded-2xl border border-white/5 bg-black/40 p-4 text-right transition hover:border-amber-400/40"
            >
              <div className="flex items-center justify-between text-[11px] text-zinc-500">
                <span>البريد الإلكتروني</span>
                <span className="text-amber-300 opacity-80 group-hover:opacity-100">
                  {copiedContact === "email" ? "تم النسخ ✓" : "نسخ"}
                </span>
              </div>
              <p className="mt-1 truncate font-mono text-sm font-extrabold text-zinc-100">
                {companyBrand.email}
              </p>
            </button>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-7xl space-y-16 px-6 py-16">
        <section id="pillars" className="space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="font-mono text-xs text-amber-300">
                INTERACTIVE SECTORS
              </span>
              <h2 className="mt-1 text-2xl font-black text-white sm:text-3xl">
                قطاعات {companyBrand.displayName}
              </h2>
            </div>
            <p className="text-xs text-zinc-400">
              اختر قطاعاً لتجهيز توجيه فوري أو متابعة خبرائه
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {sectorPillars.map((pillar) => {
              const isSelected = activePillar.id === pillar.id;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => setActivePillarId(pillar.id)}
                  className={`flex flex-col justify-between rounded-3xl border p-6 text-right transition ${
                    pillar.borderClass
                  } ${
                    isSelected
                      ? "border-amber-400/60 bg-gradient-to-b from-amber-400/10 to-zinc-900/90 shadow-lg shadow-amber-500/10"
                      : "border-white/10 bg-zinc-900/50 hover:bg-zinc-900/80"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`rounded-lg border px-2.5 py-1 text-[11px] font-bold ${pillar.badgeClass}`}
                      >
                        {pillar.highlight}
                      </span>
                      {isSelected && (
                        <span className="text-[11px] font-bold text-amber-300">
                          ● محدد
                        </span>
                      )}
                    </div>

                    <h3 className="mt-4 text-lg font-extrabold text-white">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                      {pillar.subtitle}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-white/10 pt-3">
                    <p className="text-[11px] text-zinc-500">أبرز الخبراء:</p>
                    <p className="mt-1 text-xs font-semibold text-zinc-200">
                      {pillar.leads.join(" • ")}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-amber-400/25 bg-zinc-900/70 p-5 sm:flex-row sm:items-center">
            <div className="space-y-1">
              <p className="text-xs font-bold text-amber-300">
                المسار النشط: {activePillar.title}
              </p>
              <p className="text-xs text-zinc-300">{activePillar.quickPrompt}</p>
            </div>
            <div className="flex shrink-0 flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() =>
                  submitDirective(activePillar.quickPrompt, activePillar.leads[0])
                }
                className="rounded-xl bg-amber-400 px-4 py-2.5 text-xs font-extrabold text-zinc-950 transition hover:bg-amber-300"
              >
                إطلاق مهمة في هذا القطاع
              </button>
              <Link
                href="/office"
                className="rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-white/10"
              >
                مشاهدة الخبراء في المقر ←
              </Link>
            </div>
          </div>
        </section>

        <section id="advisory-board" className="space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="font-mono text-xs text-amber-300">
                ADVISORY & EXECUTIVE PROFILES
              </span>
              <h2 className="mt-1 text-2xl font-black text-white sm:text-3xl">
                سير الخبراء والمستشارين ({filteredExperts.length})
              </h2>
              <p className="mt-1 text-xs text-zinc-400">
                كل مستشار في {companyBrand.displayName} يمتلك تخصصاً دقيقاً
                وأسلوب عمل وتوصية مستقلة للرئيس التنفيذي {companyBrand.ceoName}.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {departmentFilters.map((dept) => (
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
            {filteredExperts.map((exp) => {
              const isChosen = chosenExpertName === exp.name;
              return (
                <article
                  key={exp.id}
                  className={`flex flex-col justify-between rounded-3xl border p-6 transition ${
                    isChosen
                      ? "border-amber-400/60 bg-gradient-to-b from-amber-400/10 to-zinc-900/90"
                      : "border-white/10 bg-zinc-900/50 hover:border-white/20 hover:bg-zinc-900/80"
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-amber-400/30 bg-amber-400/10 font-mono text-xs font-black text-amber-300">
                          {exp.badge}
                        </div>
                        <div>
                          <h3 className="text-base font-extrabold text-white">
                            {exp.name}
                          </h3>
                          <p className="text-xs font-semibold text-amber-200/90">
                            {exp.role}
                          </p>
                        </div>
                      </div>
                      <span className="rounded-lg border border-white/10 bg-black/40 px-2.5 py-1 text-[10px] font-semibold text-zinc-400">
                        {exp.department}
                      </span>
                    </div>

                    <p className="mt-4 text-xs leading-relaxed text-zinc-300">
                      {exp.bio}
                    </p>

                    <div className="mt-4 space-y-2 rounded-2xl border border-white/5 bg-black/40 p-3.5 text-xs">
                      <p>
                        <span className="text-zinc-500">مجال الخبرة: </span>
                        <span className="text-zinc-100">{exp.expertise}</span>
                      </p>
                      <p>
                        <span className="text-zinc-500">أسلوب العمل: </span>
                        <span className="text-zinc-300">{exp.style}</span>
                      </p>
                    </div>

                    <div className="mt-3 rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-3.5 text-xs">
                      <span className="block font-bold text-emerald-300">
                        توصية مستقلة:
                      </span>
                      <p className="mt-1 leading-relaxed text-zinc-200">
                        “{exp.recommendation}”
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-2 border-t border-white/10 pt-4">
                    <a
                      href="#executive-desk"
                      onClick={() => setChosenExpertName(exp.name)}
                      className="rounded-xl bg-amber-400 px-3.5 py-2 text-xs font-extrabold text-zinc-950 transition hover:bg-amber-300"
                    >
                      توجيه أمر مباشر
                    </a>
                    <Link
                      href="/office"
                      className="rounded-xl border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-semibold text-zinc-200 transition hover:bg-white/10"
                    >
                      متابعة في المقر
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section
          id="executive-desk"
          className="rounded-3xl border border-white/10 bg-gradient-to-b from-zinc-900/90 to-black/80 p-6 sm:p-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="font-mono text-xs text-amber-300">
                CEO DECISION DESK
              </span>
              <h2 className="mt-1 text-xl font-black text-white sm:text-2xl">
                غرفة قرارات {companyBrand.ceoName} — {companyBrand.displayName}
              </h2>
              <p className="mt-1 text-xs text-zinc-400">
                اختر المستشار المسؤول وأصدر توجيهك الاستراتيجي ليتم تسجيله وتحديث
                المؤشرات.
              </p>
            </div>
          </div>

          <form
            onSubmit={handleFormSubmit}
            className="mt-5 flex flex-col gap-3 lg:flex-row"
          >
            <select
              value={chosenExpertName}
              onChange={(e) => setChosenExpertName(e.target.value)}
              aria-label="اختيار الخبير المسؤول"
              className="rounded-2xl border border-white/15 bg-black/60 px-4 py-3.5 text-xs font-bold text-amber-200 focus:border-amber-400 focus:outline-none lg:w-64"
            >
              {expertsList.map((exp) => (
                <option
                  key={exp.id}
                  value={exp.name}
                  className="bg-zinc-950 text-white"
                >
                  {exp.name} — {exp.department}
                </option>
              ))}
            </select>

            <input
              type="text"
              value={directiveInput}
              onChange={(e) => setDirectiveInput(e.target.value)}
              placeholder={`اكتب توجيه ${companyBrand.ceoName} إلى ${chosenExpertName}...`}
              className="flex-1 rounded-2xl border border-white/15 bg-black/60 px-4 py-3.5 text-sm text-white placeholder-zinc-500 focus:border-amber-400 focus:outline-none"
            />
            <button
              type="submit"
              className="rounded-2xl bg-gradient-to-l from-amber-400 to-amber-300 px-7 py-3.5 text-sm font-black text-zinc-950 transition hover:brightness-110"
            >
              إرسال القرار
            </button>
          </form>

          <div className="mt-6 space-y-3">
            {tasks.map((task) => (
              <div
                key={task.id}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-black/45 p-4 sm:flex-row sm:items-center"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="font-bold text-amber-300">
                      {task.leadExpert}
                    </span>
                    <span className="text-zinc-600">•</span>
                    <span className="text-zinc-400">{task.department}</span>
                    <span className="text-zinc-600">•</span>
                    <span className="font-mono font-bold text-emerald-400">
                      {task.impactSar.toLocaleString("ar-SA")} ر.س
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-white">{task.title}</h3>
                </div>

                <div className="flex shrink-0 items-center gap-2.5">
                  {task.status === "بانتظار موافقة وسام النغم" ? (
                    <button
                      type="button"
                      onClick={() => handleApprove(task.id)}
                      className="rounded-xl bg-emerald-400 px-4 py-2 text-xs font-extrabold text-zinc-950 transition hover:bg-emerald-300"
                    >
                      اعتماد القرار
                    </button>
                  ) : (
                    <span className="rounded-xl border border-emerald-500/30 bg-emerald-500/15 px-3 py-1.5 text-xs font-bold text-emerald-300">
                      {task.status}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="registry" className="space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="font-mono text-xs text-amber-300">
                COMMERCIAL ACTIVITIES DIRECTORY
              </span>
              <h2 className="mt-1 text-2xl font-black text-white">
                الأنشطة التجارية المعتمدة ({filteredActivities.length})
              </h2>
            </div>

            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ابحث باسم النشاط أو الكود الرقمي..."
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
              لا توجد أنشطة مطابقة لمعايير البحث الحالية.
            </div>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {filteredActivities.map((item) => (
                <div
                  key={`${item.code}-${item.name}`}
                  className="rounded-2xl border border-white/10 bg-zinc-900/45 p-4 transition hover:border-amber-400/35 hover:bg-zinc-900/75"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="rounded-lg border border-amber-400/25 bg-amber-400/10 px-2.5 py-0.5 font-mono font-bold text-amber-300">
                      {item.code}
                    </span>
                    <span className="text-[11px] text-zinc-400">
                      {item.sector}
                    </span>
                  </div>
                  <p className="mt-2.5 text-sm font-semibold leading-relaxed text-zinc-100">
                    {item.name}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>

      <footer className="border-t border-white/10 bg-black/60 py-10 text-center text-xs text-zinc-400">
        <p className="text-sm font-black text-white">
          {companyBrand.legalName}
        </p>
        <p className="mt-1.5">
          الرئيس التنفيذي: {companyBrand.ceoName} • هاتف:{" "}
          <span dir="ltr" className="font-mono text-amber-300">
            {companyBrand.phone}
          </span>{" "}
          • البريد الإلكتروني:{" "}
          <span className="font-mono text-zinc-200">{companyBrand.email}</span>
        </p>
      </footer>
    </div>
  );
}
