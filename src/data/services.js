import {
  GraduationCap,
  Compass,
  BookOpen,
  MonitorSmartphone,
  Users,
  Briefcase,
} from "lucide-react";

const services = [
  {
    id: 1,
    icon: GraduationCap,
    category: "studentServices",
    title: {
      en: "Student Services",
      ar: "الخدمات الطلابية",
    },
    description: {
      en: "Comprehensive support for student life: registration and add/drop, orientation programs, fee payment, and access to academic and social activities.",
      ar: "دعم شامل للحياة الطلابية: التسجيل والحذف والإضافة، وبرامج التهيئة، وسداد الرسوم، والوصول إلى الأنشطة الأكاديمية والاجتماعية.",
    },
  },
  {
    id: 2,
    icon: Compass,
    category: "academicAdvising",
    title: {
      en: "Academic Advising",
      ar: "الإرشاد الأكاديمي",
    },
    description: {
      en: "Dedicated academic advisors guide students through course selection, per-program study plans, and career planning from enrollment to graduation.",
      ar: "يرشد المرشدون الأكاديميون المختصون الطلاب في اختيار المقررات والخطط الدراسية لكل برنامج والتخطيط الوظيفي من الالتحاق وحتى التخرج.",
    },
  },
  {
    id: 3,
    icon: BookOpen,
    category: "library",
    title: {
      en: "Library & Digital Resources",
      ar: "المكتبة والمصادر الرقمية",
    },
    description: {
      en: "A rich collection of textbooks, journals, and digital databases, including access to the Egyptian Knowledge Bank, to support research and self-learning.",
      ar: "مجموعة غنية من الكتب والدوريات وقواعد البيانات الرقمية، بما في ذلك الوصول إلى بنك المعرفة المصري، لدعم البحث والتعلم الذاتي.",
    },
  },
  {
    id: 4,
    icon: MonitorSmartphone,
    category: "itServices",
    title: {
      en: "IT & Lab Services",
      ar: "خدمات تكنولوجيا المعلومات والمعامل",
    },
    description: {
      en: "Modern computer labs, high-speed internet, official university email creation, and technical support for all students and staff.",
      ar: "معامل حاسبات حديثة وإنترنت عالي السرعة وخدمة إنشاء البريد الإلكتروني الجامعي الرسمي ودعم فني لجميع الطلاب والموظفين.",
    },
  },
  {
    id: 5,
    icon: Users,
    category: "studentAffairs",
    title: {
      en: "Student Affairs",
      ar: "شؤون الطلاب",
    },
    description: {
      en: "Handles official documents, certificates, complaints and withdrawal requests, exam schedules, results, and the CGPA calculator to make every student's journey smooth.",
      ar: "تتولى إدارة المستندات الرسمية والشهادات وطلبات الشكاوى والانسحاب وجداول الامتحانات والنتائج وخدمة حساب المعدل التراكمي ليكون مسار الطالب سلسًا.",
    },
  },
  {
    id: 6,
    icon: Briefcase,
    category: "training",
    title: {
      en: "Training & Career Services",
      ar: "الخدمات التدريبية والوظيفية",
    },
    description: {
      en: "Internship placements, technical workshops, and career guidance that connect students with leading companies and institutions in the labor market.",
      ar: "فرص التدريب العملي وورش العمل التقنية والإرشاد الوظيفي التي تربط الطلاب بكبرى الشركات والمؤسسات في سوق العمل.",
    },
  },
];

export default services;
