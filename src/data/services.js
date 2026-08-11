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
      en: "Comprehensive support for student life, including registration, orientation programs, and access to academic and social activities.",
      ar: "دعم شامل للحياة الطلابية، بما في ذلك التسجيل وبرامج التهيئة والوصول إلى الأنشطة الأكاديمية والاجتماعية.",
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
      en: "Dedicated advisors guide students through course selection, study plans, and career planning from enrollment to graduation.",
      ar: "يوجه المستشارون المختصون الطلاب في اختيار المقررات والخطط الدراسية والتخطيط الوظيفي من الالتحاق وحتى التخرج.",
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
      en: "A rich collection of textbooks, journals, and digital databases available to support research and self-learning.",
      ar: "مجموعة غنية من الكتب والدوريات وقواعد البيانات الرقمية المتاحة لدعم البحث والتعلم الذاتي.",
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
      en: "Modern computer labs, high-speed internet, email accounts, and technical support for all students and staff.",
      ar: "معامل حاسبات حديثة وإنترنت عالي السرعة وحسابات بريد إلكتروني ودعم فني لجميع الطلاب والموظفين.",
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
      en: "Handles official documents, certificates, housing, and inquiries to make every student's academic journey smooth.",
      ar: "تتولى إدارة المستندات الرسمية والشهادات والإسكان والاستفسارات ليكون مسار الطالب الأكاديمي سلسًا.",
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
      en: "Internship placements, workshops, and career guidance that connect students with leading companies and institutions.",
      ar: "فرص التدريب العملي وورش العمل والإرشاد الوظيفي التي تربط الطلاب بكبرى الشركات والمؤسسات.",
    },
  },
];

export default services;
