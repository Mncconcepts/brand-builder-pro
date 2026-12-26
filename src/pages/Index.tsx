import { Link, useNavigate } from "react-router-dom";
import {
  motion,
  useReducedMotion,
  AnimatePresence,
  type Variants,
} from "framer-motion";
import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import TestimonialsCarousel from "@/components/TestimonialsCarousel";
import BookCallSheet from "@/components/BookCallSheet";
import HeroSection from "@/components/HeroSection";
import {
  CompanyAndServices,
  ProcessAndWork,
  Training,
  Faq,
  Heading,
} from "@/components/HomeSections";
import {
  Calendar as CalendarIcon,
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  Star,
  Clock,
  FolderCheck,
  CheckCircle2,
  X,
  Palette,
  Layout,
  Eye,
  BellRing,
} from "lucide-react";

/* ═════════════ Motion presets ═════════════ */
const EASE = [0.22, 1, 0.36, 1] as const;

const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
};
const rise: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ═════════════ Small building blocks ═════════════ */
const SkeletonImage = ({
  src,
  alt,
  className = "",
}: {
  src: string;
  alt: string;
  className?: string;
}) => {
  const [loaded, setLoaded] = useState(false);
  return (
    <div className={`relative overflow-hidden bg-muted/30 ${className}`}>
      {!loaded && (
        <div className="absolute inset-0 animate-pulse bg-muted/40" />
      )}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        onLoad={() => setLoaded(true)}
        className={`h-full w-full object-cover transition-opacity duration-700 ${
          loaded ? "opacity-100" : "opacity-0"
        }`}
      />
    </div>
  );
};

const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.39 1.26 4.86L2 22l5.34-1.4a9.9 9.9 0 0 0 4.7 1.2h.01c5.46 0 9.9-4.45 9.9-9.91 0-2.65-1.03-5.14-2.9-7.01A9.87 9.87 0 0 0 12.04 2zm0 1.67c2.14 0 4.15.83 5.66 2.35a7.95 7.95 0 0 1 2.34 5.66c0 4.42-3.6 8.02-8.02 8.02a8 8 0 0 1-4.07-1.11l-.29-.17-2.98.78.8-2.9-.19-.3a7.93 7.93 0 0 1-1.22-4.28c0-4.42 3.6-8.02 8.02-8.02zm-3.6 4.5c-.16 0-.42.06-.64.31-.22.25-.85.83-.85 2.02 0 1.19.87 2.34.99 2.5.12.16 1.7 2.71 4.19 3.7 2.07.83 2.49.66 2.94.62.45-.04 1.45-.59 1.66-1.16.2-.57.2-1.06.14-1.16-.06-.1-.22-.16-.46-.28-.24-.12-1.45-.72-1.68-.8-.22-.08-.39-.12-.55.12-.16.24-.63.8-.78.96-.14.16-.28.18-.52.06-.24-.12-1.02-.38-1.94-1.2-.72-.64-1.2-1.43-1.35-1.67-.14-.24-.02-.37.11-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.55-1.34-.76-1.83-.2-.48-.4-.42-.55-.42h-.47z" />
  </svg>
);

function Modal({
  open,
  onClose,
  label,
  maxWidth = "sm:max-w-lg",
  children,
}: {
  open: boolean;
  onClose: () => void;
  label: string;
  maxWidth?: string;
  children: ReactNode;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-end justify-center sm:items-center"
        >
          <div
            onClick={onClose}
            className="absolute inset-0 bg-foreground/50 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, y: 48, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={{ duration: 0.4, ease: EASE }}
            role="dialog"
            aria-modal="true"
            aria-label={label}
            className={`relative flex max-h-[92vh] w-full flex-col overflow-hidden rounded-t-3xl border border-border bg-card shadow-lg sm:rounded-3xl ${maxWidth}`}
          >
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function ModalHeader({
  kicker,
  title,
  onClose,
}: {
  kicker: string;
  title: string;
  onClose: () => void;
}) {
  return (
    <div className="flex shrink-0 items-start justify-between gap-4 border-b border-border px-6 py-5">
      <div className="min-w-0">
        <p className="mb-1 text-xs font-semibold text-primary">{kicker}</p>
        <h3 className="font-display text-xl font-bold text-foreground">
          {title}
        </h3>
      </div>
      <button
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-foreground/40 hover:text-foreground"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}

/* Infinite right-to-left marquee */
function Marquee({ items }: { items: string[] }) {
  const reduce = useReducedMotion();
  const loop = [...items, ...items];
  return (
    <div
      className="group relative overflow-hidden"
      style={{
        maskImage:
          "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
        WebkitMaskImage:
          "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
      }}
    >
      <motion.div
        className="flex w-max items-center"
        animate={reduce ? undefined : { x: ["0%", "-50%"] }}
        transition={{ duration: 32, ease: "linear", repeat: Infinity }}
      >
        {loop.map((name, i) => (
          <div key={name + i} className="flex items-center">
            <span className="whitespace-nowrap px-8 font-display text-xl font-bold tracking-tight text-foreground/60 transition-colors hover:text-foreground sm:px-12 sm:text-2xl">
              {name}
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-primary/50" />
          </div>
        ))}
      </motion.div>
    </div>
  );
}

/* Vertical sliding column (seamless loop, faded top & bottom edges) */
function VerticalMarqueeColumn({
  images,
  direction,
  duration,
}: {
  images: { src: string; alt: string }[];
  direction: "up" | "down";
  duration: number;
}) {
  const reduce = useReducedMotion();
  // Duplicate the list so translating by -50% loops seamlessly
  const loop = [...images, ...images];

  return (
    <div
      className="relative h-full overflow-hidden"
      style={{
        maskImage:
          "linear-gradient(to bottom, transparent 0%, black 16%, black 84%, transparent 100%)",
        WebkitMaskImage:
          "linear-gradient(to bottom, transparent 0%, black 16%, black 84%, transparent 100%)",
      }}
    >
      <motion.div
        className="flex flex-col will-change-transform"
        animate={
          reduce
            ? undefined
            : { y: direction === "up" ? ["0%", "-50%"] : ["-50%", "0%"] }
        }
        transition={{ duration, ease: "linear", repeat: Infinity }}
      >
        {loop.map((img, i) => (
          // padding (not gap) keeps the -50% loop perfectly seamless
          <div key={img.src + i} className="pb-4">
            <div className="aspect-[1/1.1] overflow-hidden rounded-2xl border border-border/60 shadow-sm">
              <SkeletonImage
                src={img.src}
                alt={img.alt}
                className="h-full w-full"
              />
            </div>
          </div>
        ))}
      </motion.div>
    </div>
  );
}

function HeroGallery() {
  return (
    <div className="grid h-[640px] grid-cols-3 gap-4">
      {heroColumns.map((col, i) => (
        <VerticalMarqueeColumn key={i} {...col} />
      ))}
    </div>
  );
}

/* ═════════════ Data ═════════════ */
const WHATSAPP_NUMBER = "2349020495756";

const trustedAvatars = [
  { src: "/cc1.png", name: "Client 1" },
  { src: "/cc3.png", name: "Client 1" },
  { src: "/cc2.png", name: "Client 2" },
];

const heroColumns = [
  {
    direction: "up" as const,
    duration: 38,
    images: [
      { src: "/proj-pearlz-store.png", alt: "Pearlz store project" },
      { src: "/post-2dap.png", alt: "Design post" },
      { src: "/xerai.jpg", alt: "Supersonic Dynamic Services project" },
      { src: "/visaguard.jpg", alt: "Visa Guard Africa project" },
      { src: "/logoo11.jpg", alt: "quickboost logo" },
    ],
  },
  {
    direction: "down" as const,
    duration: 46,
    images: [
      { src: "/proj-storeapp22.png", alt: "CVMP store app" },
      { src: "/logoo0.jpg", alt: "logo quickboost" },
      { src: "/post-2dap.png", alt: "Design post" },
      { src: "/proj-oma.png", alt: "OMA project" },
      { src: "/logoo11.jpg", alt: "logo quickboost" },
    ],
  },
  {
    direction: "up" as const,
    duration: 42,
    images: [
      { src: "/proj-oma.png", alt: "OMA project" },
      { src: "/sds000.jpeg", alt: "Supersonic Dynamic Services project" },
      { src: "/proj-pearlz-store.png", alt: "Pearlz store project" },
      { src: "/proj-storeapp22.png", alt: "CVMP store app" },
      { src: "/visaguard.jpg", alt: "Visa Guard Africa project" },
    ],
  },
];

const trustedBy = [
  "SUPERSONIC DYNAMIC SERVICES B.V.",
  "VISA GUARD AFRICA",
  "OONSA EVENTS",
  "CV MARKETPLACE",
  "DAPSVERSE",
  "OMA",
];

const featuredServices = [
  {
    number: "01",
    title: "Web & App Development",
    desc: "Fast, scalable websites and applications built with modern technology.",
    image: "/proj-pearlz-store.png",
    bullets: [
      "React / Next.js applications",
      "React Native / Flutter-Dart",
      "TypeScript & clean architecture",
      "API & third-party integrations",
    ],
  },
  {
    number: "02",
    title: "Product Design",
    desc: "User-centered design that drives engagement and business results.",
    image: "/proj-oma.png",
    bullets: [
      "End-to-end UX research",
      "Wireframing & prototyping",
      "High-fidelity UI design",
      "Usability testing",
    ],
  },
  {
    number: "03",
    title: "UI/UX Design",
    desc: "Clear interfaces and smooth experiences across every device.",
    image: "/post-2dap.png",
    bullets: [
      "Interface & interaction design",
      "Design systems & component libraries",
      "Responsive & accessible layouts",
      "Brand-aligned visual language",
    ],
  },
];

const testimonials = [
  {
    quote:
      "Working with this team was a game-changer for our product. Their attention to detail, technical expertise, and commitment to delivering high-quality results exceeded our expectations at every stage of the project. From the initial planning to the final implementation, they demonstrated a clear understanding.",
    name: "John Chukwudi Eze",
    role: "FOUNDER, Visa Guard Africa",
  },
  {
    quote:
      "Delivered a stunning website that perfectly captures our brand identity and communicates our vision effectively. The team demonstrated exceptional professionalism, creativity, and technical expertise throughout the entire process.",
    name: "Oonsa",
    role: "Founder, Oonsa Event WebApp",
  },
  {
    quote:
      "Working with this team was a great experience. They understood our vision for Supersonic Dynamic Services and translated it into a professional, modern website that reflects our brand, services, and commitment to excellence. Their attention to detail and dedication throughout the project were impressive.",
    name: "Eng. Hillary Nweze",
    role: "Founder, Supersonic Dynamic Services B.V.NL",
  },
];

const scopeTiers = [
  {
    id: "starter",
    label: "Starter",
    timeline: "4-5 weeks",
    blurb: "Best for an MVP or a single, focused flow you need live fast.",
  },
  {
    id: "growth",
    label: "Growth",
    timeline: "8-10 weeks",
    blurb: "Best for a full product with several features working together.",
  },
  {
    id: "custom",
    label: "Custom",
    timeline: "10+ weeks",
    blurb: "Best for complex, multi-phase builds with their own roadmap.",
  },
];

const courses = [
  {
    icon: Palette,
    title: "Product Design",
    level: "Beginner → Advanced",
    duration: "8 weeks",
    image: "/course2.jpeg",
    desc: "A guided, project-based track covering research, wireframing, prototyping and high-fidelity UI, taught the way we work with clients.",
    bullets: [
      "User research & personas",
      "Wireframes to high-fidelity UI",
      "Design systems & handoff",
      "Portfolio-ready case study",
    ],
    overview:
      "Over eight weeks you will design one real product from the first user interview to the final developer handoff. You learn the same process we use on paid client work: understand the problem, structure the solution, design it, test it and hand it over. You finish with a portfolio-ready case study you can show to employers or clients.",
    audience:
      "Beginners, career switchers and designers who want a client-ready process.",
    format: "Project-based, taught step by step with feedback on your work.",
    curriculum: [
      {
        weeks: "Weeks 1-2",
        topic: "Research & problem framing",
        detail: "User interviews, personas and journey maps.",
      },
      {
        weeks: "Weeks 3-4",
        topic: "Structure & wireframes",
        detail:
          "User flows, information architecture and low-fidelity screens.",
      },
      {
        weeks: "Weeks 5-6",
        topic: "High-fidelity UI & prototyping",
        detail: "Typography, colour, components and interactive prototypes.",
      },
      {
        weeks: "Week 7",
        topic: "Design systems & handoff",
        detail: "Reusable components and clean specs for developers.",
      },
      {
        weeks: "Week 8",
        topic: "Testing & case study",
        detail: "Usability testing and a portfolio-ready write-up.",
      },
    ],
    goals: [
      "Start a design career",
      "Build a stronger portfolio",
      "Design my own product",
      "Upskill for my current job",
    ],
  },
  {
    icon: Layout,
    title: "Frontend Development",
    level: "Intermediate → Advanced",
    duration: "8 weeks",
    image: "/course1.jpeg",
    desc: "Go deep on React, state management and the interaction details that separate good frontend work from great frontend work.",
    bullets: [
      "React, Vite, TypeScript & hooks",
      "State management patterns",
      "Animation & micro-interactions",
      "Performance & accessibility",
    ],
    overview:
      "This course takes you past tutorials and into how production frontends are really built. You work with React and TypeScript, structure state properly, add polished motion and make your apps fast and accessible. You finish by shipping a capstone application you can put in your portfolio.",
    audience:
      "Developers who already know HTML, CSS and basic JavaScript and want to level up.",
    format:
      "Project-based, taught step by step with code reviews on your work.",
    curriculum: [
      {
        weeks: "Weeks 1-2",
        topic: "React & TypeScript foundations",
        detail: "Components, hooks and typing patterns that scale.",
      },
      {
        weeks: "Weeks 3-4",
        topic: "State & data fetching",
        detail: "State management patterns and working with APIs.",
      },
      {
        weeks: "Weeks 5-6",
        topic: "Animation & micro-interactions",
        detail:
          "Motion, transitions and interaction details that feel polished.",
      },
      {
        weeks: "Week 7",
        topic: "Performance & accessibility",
        detail: "Faster load times and interfaces everyone can use.",
      },
      {
        weeks: "Week 8",
        topic: "Capstone project",
        detail: "Build and ship a production-style application.",
      },
    ],
    goals: [
      "Land a frontend role",
      "Build my own product",
      "Level up at my current job",
      "Freelance with confidence",
    ],
  },
];

type Course = (typeof courses)[number];

type CourseQuestion = {
  id: string;
  short: string;
  label: string;
  helper?: string;
  kind: "text" | "choice" | "note";
  options?: string[];
  placeholder?: string;
  required: boolean;
};

const buildCourseQuestions = (course: Course): CourseQuestion[] => [
  {
    id: "name",
    short: "Name",
    label: "What's your name?",
    helper: "So we know who we're talking to on WhatsApp.",
    kind: "text",
    placeholder: "Your full name",
    required: true,
  },
  {
    id: "level",
    short: "Experience",
    label: `What's your current level in ${course.title}?`,
    helper: "Be honest, this helps us place you correctly.",
    kind: "choice",
    options: [
      "Complete beginner",
      "I know the basics",
      "Intermediate",
      "Advanced",
    ],
    required: true,
  },
  {
    id: "goal",
    short: "Goal",
    label: "What do you want out of this course?",
    kind: "choice",
    options: course.goals,
    required: true,
  },
  {
    id: "hours",
    short: "Weekly time",
    label: "How many hours a week can you commit?",
    helper: "Most students do best with at least 6 hours.",
    kind: "choice",
    options: ["3-5 hours", "6-10 hours", "10+ hours"],
    required: true,
  },
  {
    id: "device",
    short: "Equipment",
    label: "Do you have a laptop and stable internet?",
    kind: "choice",
    options: [
      "Yes, both",
      "Laptop, but internet is unstable",
      "Internet only, no laptop yet",
      "Not yet",
    ],
    required: true,
  },
  {
    id: "note",
    short: "Notes",
    label: "Anything else we should know?",
    helper: "Optional. Questions, preferred start date, special requests.",
    kind: "note",
    placeholder: "Type here...",
    required: false,
  },
];

const Index = () => {
  const navigate = useNavigate();

  /* Service modal */
  const [activeService, setActiveService] = useState<number | null>(null);
  const [selectedTier, setSelectedTier] = useState("growth");
  const [inquiryNote, setInquiryNote] = useState("");
  const [isSubmittingInquiry, setIsSubmittingInquiry] = useState(false);

  /* Course modal */
  const [activeCourse, setActiveCourse] = useState<number | null>(null);
  const [courseStep, setCourseStep] = useState(0);
  const [courseDir, setCourseDir] = useState(1);
  const [courseAnswers, setCourseAnswers] = useState<Record<string, string>>(
    {},
  );
  const [isOpeningWhatsApp, setIsOpeningWhatsApp] = useState(false);

  const openServiceModal = (i: number) => {
    setActiveService(i);
    setSelectedTier("growth");
    setInquiryNote("");
    setIsSubmittingInquiry(false);
  };
  const closeServiceModal = () => {
    setActiveService(null);
    setIsSubmittingInquiry(false);
  };

  const handleContinueToContact = () => {
    if (activeService === null) return;
    setIsSubmittingInquiry(true);
    const service = featuredServices[activeService];
    const tier = scopeTiers.find((t) => t.id === selectedTier);
    const params = new URLSearchParams({
      service: service.title,
      scope: tier?.label ?? "",
      timeline: tier?.timeline ?? "",
    });
    if (inquiryNote.trim()) params.set("notes", inquiryNote.trim());
    window.setTimeout(() => navigate(`/contact?${params.toString()}`), 550);
  };

  const handleCourseWhatsApp = (course: Course) => {
    const text = encodeURIComponent(
      `Hi! I'm interested in the ${course.title} course. Can you share more details?`,
    );
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`,
      "_blank",
      "noopener,noreferrer",
    );
  };

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "Hi! I'd like to discuss a project with you.",
  )}`;

  const activeCourseData = activeCourse !== null ? courses[activeCourse] : null;
  const courseQuestions = activeCourseData
    ? buildCourseQuestions(activeCourseData)
    : [];
  const reviewStep = courseQuestions.length + 1;
  const totalCourseSteps = courseQuestions.length + 2;
  const currentQuestion =
    courseStep >= 1 && courseStep <= courseQuestions.length
      ? courseQuestions[courseStep - 1]
      : null;

  const canContinueCourse = () => {
    if (courseStep === 0 || courseStep === reviewStep) return true;
    if (!currentQuestion) return false;
    if (!currentQuestion.required) return true;
    return (courseAnswers[currentQuestion.id] ?? "").trim().length > 0;
  };

  const openCourseModal = (i: number) => {
    setActiveCourse(i);
    setCourseStep(0);
    setCourseDir(1);
    setCourseAnswers({});
    setIsOpeningWhatsApp(false);
  };
  const closeCourseModal = () => {
    setActiveCourse(null);
    setIsOpeningWhatsApp(false);
  };
  const setCourseAnswer = (id: string, value: string) =>
    setCourseAnswers((prev) => ({ ...prev, [id]: value }));

  const goNextCourseStep = () => {
    if (!canContinueCourse() || courseStep >= reviewStep) return;
    setCourseDir(1);
    setCourseStep((s) => s + 1);
  };
  const goBackCourseStep = () => {
    if (courseStep <= 0) return;
    setCourseDir(-1);
    setCourseStep((s) => s - 1);
  };

  const handleCourseEnroll = () => {
    if (!activeCourseData) return;
    setIsOpeningWhatsApp(true);
    const lines = [
      `Hi! I'd like to enroll in the ${activeCourseData.title} course (${activeCourseData.duration}).`,
      "",
      ...courseQuestions
        .filter((q) => (courseAnswers[q.id] ?? "").trim())
        .map((q) => `${q.short}: ${courseAnswers[q.id].trim()}`),
      "",
      "Please share the next steps. Thank you!",
    ];
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
    window.setTimeout(() => {
      window.open(url, "_blank", "noopener,noreferrer");
      setIsOpeningWhatsApp(false);
      closeCourseModal();
    }, 500);
  };

  const primaryBtn =
    "inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-sm active:scale-[0.98]";
  const ghostBtn =
    "inline-flex items-center justify-center gap-2 rounded-xl border border-border px-7 py-3.5 text-sm font-semibold text-foreground transition-all duration-300 hover:-translate-y-0.5 hover:bg-secondary active:scale-[0.98]";

  const headlineWords = [
    "Digital",
    "products",
    "that",
    "work",
    "for",
    "your",
    "business.",
  ];

  return (
    <div className="min-h-screen overflow-x-clip bg-background">
      <Navbar />

      <HeroSection gallery={<HeroGallery />} avatars={trustedAvatars} />

      {/* ═══════════ CLIENT MARQUEE ═══════════ */}
      <section
        aria-label="Companies we've worked with"
        className="border-y border-border bg-secondary/30 py-8 sm:py-10"
      >
        {/* <p className="mb-2 text-center text-xs font-medium text-muted-foreground">
          Trusted by growing teams and brands
        </p> */}
        <Marquee items={trustedBy} />
      </section>

      <CompanyAndServices
        services={featuredServices}
        tiers={scopeTiers}
        onBook={openServiceModal}
      />
      <ProcessAndWork />
      <Training
        courses={courses}
        onDetails={openCourseModal}
        onChat={(i) => handleCourseWhatsApp(courses[i])}
      />

      <section className="pb-20 sm:pb-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          <Heading
            title="What our clients say."
            text="Founders and teams who trusted us with their product."
          />
          <TestimonialsCarousel items={testimonials} />
        </div>
      </section>
      <Faq />

      {/* ═══════════ FINAL CTA ═══════════ */}
      <section className="relative mx-3 mb-5 overflow-hidden rounded-3xl bg-foreground py-20 text-background sm:mx-5 sm:py-28">
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--background))_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--background))_1px,transparent_1px)] bg-[size:64px_64px] opacity-[0.06] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_50%,black,transparent)]" />
        <div className="pointer-events-none absolute -top-20 -left-20 h-72 w-72 rounded-full bg-background/10 blur-3xl" />
        <div className="pointer-events-none absolute -right-20 -bottom-20 h-96 w-96 rounded-full bg-background/10 blur-3xl" />

        <div className="relative mx-auto max-w-3xl px-5 text-center sm:px-6">
          <Reveal>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-background/20 bg-background/5 px-4 py-1.5 backdrop-blur">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span className="text-sm font-medium text-background/85">
                Available for new projects
              </span>
            </div>
            <h2 className="font-display text-balance text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
              Let's build something real.
            </h2>
            <p className="mx-auto mt-5 mb-10 max-w-md text-base leading-relaxed text-background/70">
              Interested in working with us? Send a message and we'll reply
              within 24 hours with a clear path forward.
            </p>
            <div className="flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                to="/contact"
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-background px-8 py-3.5 text-sm font-bold text-foreground transition-all hover:-translate-y-0.5 hover:opacity-90 hover:shadow-sm active:scale-[0.98]"
              >
                Get in touch
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <BookCallSheet
                trigger={
                  <button
                    type="button"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl border-2 border-background/30 px-8 py-3.5 text-sm font-bold text-background transition-all hover:-translate-y-0.5 hover:border-background/60 hover:bg-background/10 active:scale-[0.98] sm:w-auto"
                  >
                    <CalendarIcon className="h-4 w-4" /> Book a call
                  </button>
                }
              />
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-background/30 px-8 py-3.5 text-sm font-bold text-background transition-all hover:-translate-y-0.5 hover:border-background/60 hover:bg-background/10 active:scale-[0.98]"
              >
                <WhatsAppIcon className="h-4 w-4" /> WhatsApp
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <Footer />

      {/* ═══════════ SERVICE MODAL ═══════════ */}
      <Modal
        open={activeService !== null}
        onClose={closeServiceModal}
        label="Configure service"
      >
        {activeService !== null && (
          <>
            <ModalHeader
              kicker="Configure your project"
              title={featuredServices[activeService].title}
              onClose={closeServiceModal}
            />
            <div className="space-y-6 overflow-y-auto px-6 py-6">
              <div>
                <p className="mb-3 text-sm font-semibold text-foreground">
                  Choose your scope
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {scopeTiers.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setSelectedTier(t.id)}
                      className={`rounded-xl border px-3 py-3 text-left transition-all duration-200 ${
                        selectedTier === t.id
                          ? "border-primary/50 bg-primary/10"
                          : "border-border hover:border-primary/25"
                      }`}
                    >
                      <p
                        className={`text-sm font-bold ${selectedTier === t.id ? "text-primary" : "text-foreground"}`}
                      >
                        {t.label}
                      </p>
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        {t.timeline}
                      </p>
                    </button>
                  ))}
                </div>
                <AnimatePresence mode="wait">
                  <motion.p
                    key={selectedTier}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.2 }}
                    className="mt-3 text-sm leading-relaxed text-muted-foreground"
                  >
                    {scopeTiers.find((t) => t.id === selectedTier)?.blurb}
                  </motion.p>
                </AnimatePresence>
              </div>

              <div>
                <p className="mb-3 text-sm font-semibold text-foreground">
                  What's included
                </p>
                <ul className="space-y-2.5">
                  {featuredServices[activeService].bullets.map((b) => (
                    <li
                      key={b}
                      className="flex items-start gap-2.5 text-sm text-muted-foreground"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <label
                  htmlFor="inquiry-note"
                  className="mb-3 block text-sm font-semibold text-foreground"
                >
                  Anything specific?{" "}
                  <span className="font-normal text-muted-foreground">
                    (optional)
                  </span>
                </label>
                <textarea
                  id="inquiry-note"
                  value={inquiryNote}
                  onChange={(e) => setInquiryNote(e.target.value)}
                  rows={3}
                  placeholder="Type here..."
                  className="w-full resize-none rounded-xl border border-border bg-background px-3.5 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary/40 focus:outline-none focus:ring-1 focus:ring-primary/40"
                />
              </div>

              <div className="flex flex-col-reverse gap-2 sm:flex-row">
                <button
                  type="button"
                  onClick={closeServiceModal}
                  className="flex-1 rounded-xl border border-border py-3 text-sm font-semibold text-foreground transition-colors hover:bg-secondary"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleContinueToContact}
                  disabled={isSubmittingInquiry}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-primary py-3 text-sm font-semibold text-primary-foreground transition-all hover:bg-primary/90 disabled:opacity-70"
                >
                  {isSubmittingInquiry ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground/40 border-t-primary-foreground" />
                      Preparing your brief...
                    </>
                  ) : (
                    <>
                      Continue to contact <ArrowUpRight className="h-4 w-4" />
                    </>
                  )}
                </button>
              </div>
              <p className="text-center text-xs text-muted-foreground">
                The contact form will be pre-filled so you don't have to repeat
                yourself.
              </p>
            </div>
          </>
        )}
      </Modal>

      {/* ═══════════ COURSE MODAL ═══════════ */}
      <Modal
        open={!!activeCourseData}
        onClose={closeCourseModal}
        label={
          activeCourseData
            ? `${activeCourseData.title} course details`
            : "Course details"
        }
        maxWidth="sm:max-w-xl"
      >
        {activeCourseData && (
          <>
            <ModalHeader
              kicker={
                courseStep === 0
                  ? "Course details"
                  : courseStep === reviewStep
                    ? "Review & enroll"
                    : `Question ${courseStep} of ${courseQuestions.length}`
              }
              title={activeCourseData.title}
              onClose={closeCourseModal}
            />

            <div className="h-1 w-full shrink-0 bg-secondary">
              <motion.div
                className="h-full bg-primary"
                initial={false}
                animate={{
                  width: `${(courseStep / (totalCourseSteps - 1)) * 100}%`,
                }}
                transition={{ duration: 0.4, ease: EASE }}
              />
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={courseStep}
                  initial={{ opacity: 0, x: courseDir * 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: courseDir * -24 }}
                  transition={{ duration: 0.25, ease: EASE }}
                >
                  {courseStep === 0 && (
                    <div className="space-y-6">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                          {activeCourseData.level}
                        </span>
                        <span className="text-sm text-muted-foreground">
                          {activeCourseData.duration}
                        </span>
                      </div>
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        {activeCourseData.overview}
                      </p>

                      <div>
                        <p className="mb-3 text-sm font-semibold text-foreground">
                          What you'll learn
                        </p>
                        <ul className="space-y-2.5">
                          {activeCourseData.bullets.map((b) => (
                            <li
                              key={b}
                              className="flex items-start gap-2.5 text-sm text-muted-foreground"
                            >
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                              {b}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <p className="mb-3 text-sm font-semibold text-foreground">
                          Week by week
                        </p>
                        <ol className="divide-y divide-border overflow-hidden rounded-xl border border-border">
                          {activeCourseData.curriculum.map((item) => (
                            <li
                              key={item.topic}
                              className="flex items-start gap-3 px-4 py-3.5"
                            >
                              <span className="w-20 shrink-0 pt-0.5 text-xs font-bold text-primary">
                                {item.weeks}
                              </span>
                              <div className="min-w-0">
                                <p className="text-sm font-semibold text-foreground">
                                  {item.topic}
                                </p>
                                <p className="mt-0.5 text-xs leading-snug text-muted-foreground">
                                  {item.detail}
                                </p>
                              </div>
                            </li>
                          ))}
                        </ol>
                      </div>

                      <div className="grid gap-2 sm:grid-cols-2">
                        <div className="rounded-xl border border-border bg-background px-4 py-3">
                          <p className="mb-1 text-sm font-semibold text-foreground">
                            Who it's for
                          </p>
                          <p className="text-xs leading-snug text-muted-foreground">
                            {activeCourseData.audience}
                          </p>
                        </div>
                        <div className="rounded-xl border border-border bg-background px-4 py-3">
                          <p className="mb-1 text-sm font-semibold text-foreground">
                            How it works
                          </p>
                          <p className="text-xs leading-snug text-muted-foreground">
                            {activeCourseData.format}
                          </p>
                        </div>
                      </div>

                      <p className="text-xs leading-relaxed text-muted-foreground">
                        Ready? Answer a few quick questions and we'll send your
                        details straight to our WhatsApp.
                      </p>
                    </div>
                  )}

                  {currentQuestion && (
                    <div className="space-y-5">
                      <div>
                        <h4 className="font-display text-lg font-bold leading-snug text-foreground">
                          {currentQuestion.label}
                        </h4>
                        {currentQuestion.helper && (
                          <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                            {currentQuestion.helper}
                          </p>
                        )}
                      </div>

                      {currentQuestion.kind === "text" && (
                        <input
                          type="text"
                          autoFocus
                          value={courseAnswers[currentQuestion.id] ?? ""}
                          onChange={(e) =>
                            setCourseAnswer(currentQuestion.id, e.target.value)
                          }
                          onKeyDown={(e) => {
                            if (e.key === "Enter") {
                              e.preventDefault();
                              goNextCourseStep();
                            }
                          }}
                          placeholder={currentQuestion.placeholder}
                          aria-label={currentQuestion.label}
                          className="w-full rounded-xl border border-border bg-background px-4 py-3 text-base text-foreground placeholder:text-muted-foreground focus:border-primary/40 focus:outline-none focus:ring-1 focus:ring-primary/40"
                        />
                      )}

                      {currentQuestion.kind === "note" && (
                        <textarea
                          value={courseAnswers[currentQuestion.id] ?? ""}
                          onChange={(e) =>
                            setCourseAnswer(currentQuestion.id, e.target.value)
                          }
                          rows={4}
                          placeholder={currentQuestion.placeholder}
                          aria-label={currentQuestion.label}
                          className="w-full resize-none rounded-xl border border-border bg-background px-4 py-3 text-base text-foreground placeholder:text-muted-foreground focus:border-primary/40 focus:outline-none focus:ring-1 focus:ring-primary/40"
                        />
                      )}

                      {currentQuestion.kind === "choice" && (
                        <div
                          role="radiogroup"
                          aria-label={currentQuestion.label}
                          className="grid gap-2 sm:grid-cols-2"
                        >
                          {currentQuestion.options?.map((option) => {
                            const selected =
                              courseAnswers[currentQuestion.id] === option;
                            return (
                              <button
                                key={option}
                                type="button"
                                role="radio"
                                aria-checked={selected}
                                onClick={() =>
                                  setCourseAnswer(currentQuestion.id, option)
                                }
                                className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3.5 text-left transition-all duration-200 ${
                                  selected
                                    ? "border-primary/50 bg-primary/10"
                                    : "border-border hover:border-primary/25"
                                }`}
                              >
                                <span
                                  className={`text-sm font-semibold ${selected ? "text-primary" : "text-foreground"}`}
                                >
                                  {option}
                                </span>
                                <span
                                  className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition-colors ${
                                    selected
                                      ? "border-primary bg-primary"
                                      : "border-border"
                                  }`}
                                >
                                  {selected && (
                                    <span className="h-1.5 w-1.5 rounded-full bg-primary-foreground" />
                                  )}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  )}

                  {courseStep === reviewStep && (
                    <div className="space-y-5">
                      <div>
                        <h4 className="font-display text-lg font-bold leading-snug text-foreground">
                          Looks good? Let's chat.
                        </h4>
                        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                          The button below opens WhatsApp with your answers
                          already written. Just press send.
                        </p>
                      </div>
                      <dl className="divide-y divide-border overflow-hidden rounded-xl border border-border">
                        <div className="flex items-start justify-between gap-4 px-4 py-3">
                          <dt className="shrink-0 text-sm text-muted-foreground">
                            Course
                          </dt>
                          <dd className="text-right text-sm font-semibold text-foreground">
                            {activeCourseData.title} ·{" "}
                            {activeCourseData.duration}
                          </dd>
                        </div>
                        {courseQuestions.map((q) => {
                          const value = (courseAnswers[q.id] ?? "").trim();
                          if (!value) return null;
                          return (
                            <div
                              key={q.id}
                              className="flex items-start justify-between gap-4 px-4 py-3"
                            >
                              <dt className="shrink-0 text-sm text-muted-foreground">
                                {q.short}
                              </dt>
                              <dd className="min-w-0 break-words text-right text-sm font-semibold text-foreground">
                                {value}
                              </dd>
                            </div>
                          );
                        })}
                      </dl>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="shrink-0 border-t border-border bg-card px-6 py-4">
              <div className="flex flex-col-reverse gap-2 sm:flex-row">
                {courseStep === 0 ? (
                  <button
                    type="button"
                    onClick={closeCourseModal}
                    className="flex-1 rounded-xl border border-border py-3 text-sm font-semibold text-foreground transition-colors hover:bg-secondary"
                  >
                    Close
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={goBackCourseStep}
                    disabled={isOpeningWhatsApp}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-border py-3 text-sm font-semibold text-foreground transition-colors hover:bg-secondary disabled:opacity-60"
                  >
                    <ArrowLeft className="h-4 w-4" /> Back
                  </button>
                )}

                {courseStep < reviewStep ? (
                  <button
                    type="button"
                    onClick={goNextCourseStep}
                    disabled={!canContinueCourse()}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-primary py-3 text-sm font-semibold text-primary-foreground transition-all hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {courseStep === 0 ? "Start enrollment" : "Continue"}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleCourseEnroll}
                    disabled={isOpeningWhatsApp}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-primary py-3 text-sm font-semibold text-primary-foreground transition-all hover:bg-primary/90 disabled:opacity-70"
                  >
                    {isOpeningWhatsApp ? (
                      <>
                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground/40 border-t-primary-foreground" />
                        Opening WhatsApp...
                      </>
                    ) : (
                      <>
                        <WhatsAppIcon className="h-4 w-4" /> Continue on
                        WhatsApp
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>
          </>
        )}
      </Modal>
    </div>
  );
};

export default Index;
