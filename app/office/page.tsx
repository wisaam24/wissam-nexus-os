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
    name: "
