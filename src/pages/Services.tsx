import {
  motion,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import { Link } from "react-router-dom";
import { useState } from "react";
import type { ReactNode } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  ArrowUpRight,
  ArrowRight,
  CheckCircle2,
  Zap,
  Palette,
  Code2,
  Lightbulb,
  Pen,
  Plus,
  Layers,
  MessagesSquare,
  ShieldCheck,
  LifeBuoy,
} from "lucide-react";

/* ═════════════ Motion ═════════════ */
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

/* ═════════════ Data ═════════════ */
const WHATSAPP_NUMBER = "2349020495756";

const services = [
  {
    number: "01",
    id: "web-app-development",
    icon: Code2,
    title: "Web & App Development",
    tagline: "Ship fast. Scale further.",
    description:
      "Full-stack websites, applications and mobile apps built with modern frameworks and technologies. Clean design and architecture, responsive layouts on all screens and devices, and performant code that scales with your business.",
    features: [
      "React / Next.js",
      "Node.js & Express",
      "Flutter / React Native",
      "TypeScript",
      "API Integration",
      "Performance Optimization",
      "Dart",
    ],
  },
  {
    number: "02",
    id: "product-design",
    icon: Palette,
    title: "Product Design",
    tagline: "From research to release.",
    description:
      "End-to-end product design from discovery and wireframing to high-fidelity prototypes. User-centered design that drives engagement, conversion, and delight.",
    features: [
      "User Research",
      "Discovery Workshops",
      "User Flows",
      "Information Architecture",
      "Wireframing",
      "Prototyping",
      "Usability Testing",
    ],
  },
  {
    number: "03",
    id: "ui-ux-design",
    icon: Zap,
    title: "UI/UX Design",
    tagline: "Interfaces that feel right.",
    description:
      "Intuitive interfaces and seamless user experiences. Design systems, component libraries, and interaction design that feels natural and delightful across every device.",
    features: [
      "Interface Design",
      "Design Systems",
      "Component Libraries",
      "Interaction Design",
      "Responsive Layouts",
      "Accessibility",
      "Prototyping",
    ],
  },
  {
    number: "04",
    id: "design-consulting",
    icon: Lightbulb,
    title: "Design Consulting",
    tagline: "Strategy that sticks.",
    description:
      "Strategic design guidance for teams and products. Audits, design reviews, and actionable recommendations that elevate your digital presence and align design with business goals.",
    features: [
      "Design Audits",
      "Team Mentoring",
      "Brand Strategy",
      "Process Optimization",
    ],
  },
  {
    number: "05",
    id: "logo-brand-design",
    icon: Pen,
    title: "Logo & Brand Design",
    tagline: "Marks that endure.",
    description:
      "Distinctive, memorable logos and visual identities crafted to communicate your brand's personality. From concept to final assets, every mark is built to last.",
    features: [
      "Brand Identity",
      "Logo Variants",
      "Style Guide",
      "Print & Digital Assets",
    ],
  },
];

const tools = [
  "Figma",
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "Express",
  "Flutter",
  "React Native",
  "Dart",
  "Tailwind CSS",
  "Vite",
];

const whyUs = [
  {
    icon: Layers,
    title: "End-to-end ownership",
    description:
      "Strategy, design, development and launch under one roof, so nothing gets lost between handoffs.",
  },
  {
    icon: MessagesSquare,
    title: "Clear communication",
    description:
      "Regular check-ins, honest timelines and a reply within 24 hours. You always know where things stand.",
  },
  {
    icon: ShieldCheck,
    title: "Built to last",
    description:
      "Clean architecture and documented design systems that your team can keep building on after launch.",
  },
  {
    icon: LifeBuoy,
    title: "Support after launch",
    description:
      "We stay available once you go live, so fixes and improvements don't wait for a new contract.",
  },
];

const process = [
  {
    step: "01",
    title: "Discovery",
    description:
      "Understanding your business, goals, target audience, and technical requirements through in-depth consultation.",
    duration: "Week 1",
    activities: [
      "Kickoff call & stakeholder questions",
      "Goals, audience & competitor review",
      "Technical requirements gathering",
    ],
    deliverables: ["Project brief", "Scope outline", "Risks & assumptions"],
  },
  {
    step: "02",
    title: "Planning",
    description:
      "Defining scope, creating project timelines, wireframes, and establishing the technical architecture.",
    duration: "Week 1-2",
    activities: [
      "Sitemap & user flows",
      "Wireframes for key screens",
      "Architecture & timeline planning",
    ],
    deliverables: ["Approved wireframes", "Technical plan", "Project timeline"],
  },
  {
    step: "03",
    title: "Design-Build",
    description:
      "Iterative design and development with regular check-ins to ensure alignment with your vision.",
    duration: "Week 3-10",
    activities: [
      "High-fidelity UI design",
      "Iterative development sprints",
      "Regular demos & check-ins",
    ],
    deliverables: [
      "Working builds to review",
      "Revision rounds per your plan",
      "Progress updates",
    ],
  },
  {
    step: "04",
    title: "Launch-Support",
    description:
      "Thorough testing, deployment, and ongoing support to ensure your product thrives post-launch.",
    duration: "Week 11+",
    activities: [
      "QA, testing & performance checks",
      "Deployment & go-live",
      "Post-launch monitoring",
    ],
    deliverables: ["Live product", "Handover walkthrough", "Ongoing support"],
  },
];

const pricing = [
  {
    name: "Starter",
    price: "$900",
    priceNote: "Starting from",
    description:
      "Perfect for small businesses needing a professional web presence.",
    features: [
      "Single page website",
      "Responsive design",
      "Figma custom design",
      "Basic SEO setup",
      "1 round of revisions",
      "3 weeks delivery",
    ],
    featured: false,
    cta: "Get Started",
  },
  {
    name: "Professional",
    price: "$3,500",
    priceNote: "Starting from",
    description:
      "For growing businesses that need a comprehensive digital solution.",
    features: [
      "Multi-page website-applications",
      "Figma custom design",
      "Advanced SEO",
      "CMS integration",
      "3 rounds of revisions",
      "16 weeks delivery",
      "Priority support",
    ],
    featured: true,
    badge: "Most Popular",
    cta: "Get Started",
  },
  {
    name: "Enterprise",
    price: "Custom",
    priceNote: "Let's talk",
    description:
      "For complex projects requiring full-stack development and design.",
    features: [
      "Web and mobile applications",
      "Custom feature set",
      "API integration",
      "Design system",
      "Unlimited revisions",
      "Ongoing support",
    ],
    featured: false,
    cta: "Contact Us",
  },
];

const faqs = [
  {
    q: "How long does a typical project take?",
    a: "A Starter website usually ships in about 3 weeks. Larger multi-page products and apps take longer, and you'll get a clear timeline in your project plan once discovery is done.",
  },
  {
    q: "What do I need to get started?",
    a: "Just a short description of what you want to build, who it's for and any references you like. If you're still figuring it out, the discovery phase is there to help shape it.",
  },
  {
    q: "How do revisions work?",
    a: "Each plan includes a set number of revision rounds: one for Starter, three for Professional and unlimited for Enterprise. We collect feedback at agreed checkpoints so changes stay focused.",
  },
  {
    q: "Do you work with clients in other countries?",
    a: "Yes. We work 100% remotely with founders and teams across time zones, using regular calls and written updates to keep everyone aligned.",
  },
  {
    q: "Will I own the designs and code?",
    a: "Yes. Once the project is paid for and handed over, the designs and code built for you belong to you.",
  },
  {
    q: "Do you offer support after launch?",
    a: "Yes. Launch & Support is a dedicated phase of every project. Professional includes priority support and Enterprise includes ongoing support.",
  },
];

const getPlanContactUrl = (tier: (typeof pricing)[0]) => {
  const params = new URLSearchParams({
    service: `${tier.name} Plan`,
    scope: tier.price,
    timeline: tier.priceNote,
    notes: `Included: ${tier.features.join(", ")}`,
  });
  return `/contact?${params.toString()}`;
};

/* ═════════════ Small components ═════════════ */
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

function Head({ title, text }: { title: string; text?: string }) {
  return (
    <div className="mb-10 max-w-2xl">
      <h2 className="font-display text-balance text-4xl font-black leading-tight tracking-tight sm:text-5xl">{title}</h2>
      {text && <p className="mt-4 text-base leading-5 opacity-70 sm:text-lg sm:leading-5">{text}</p>}
    </div>
  );
}

/* Left side stays pinned on large screens while the phases scroll past */
function ProcessSection() {
  const [active, setActive] = useState(0);
  return (
    <section id="process" className="mx-3 scroll-mt-20 rounded-3xl bg-secondary py-20 text-foreground sm:mx-5">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
        <div className="h-fit lg:sticky lg:top-28">
          <Head title="A clear process, every time." text="Four phases with clear deliverables and regular check-ins." />
          <ol className="hidden space-y-2 lg:block">
            {process.map((p, i) => (
              <li key={p.step}>
                <a href={"#phase-" + p.step} aria-current={active === i ? "step" : undefined}
                  className={"flex items-center justify-between rounded-xl px-5 py-4 text-sm font-semibold transition-colors " + (active === i ? "bg-foreground text-background" : "bg-background text-muted-foreground")}>
                  <span>{p.step} &nbsp; {p.title}</span><span>{p.duration}</span>
                </a>
              </li>
            ))}
          </ol>
          <Link to="/contact" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-foreground px-6 py-3 text-sm font-semibold text-background">
            Start with Discovery <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="space-y-5">
          {process.map((p, i) => (
            <motion.article key={p.step} id={"phase-" + p.step}
              onViewportEnter={() => setActive(i)} viewport={{ margin: "-45% 0px -45% 0px" }}
              className="flex scroll-mt-28 flex-col justify-center rounded-3xl bg-background p-7 sm:p-10 lg:min-h-[65vh]">
              <span className="font-display text-6xl font-black opacity-15">{p.step}</span>
              <p className="mt-6 text-sm font-semibold leading-5 text-muted-foreground">{p.duration}</p>
              <h3 className="mt-1 font-display text-3xl font-black">{p.title}</h3>
              <p className="mt-3 text-base leading-5 text-muted-foreground">{p.description}</p>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {([["What we do", p.activities], ["You get", p.deliverables]] as const).map(([label, items]) => (
                  <div key={label} className="rounded-2xl bg-secondary p-5">
                    <h4 className="mb-4 text-sm font-bold">{label}</h4>
                    <ul className="space-y-3">
                      {items.map((x) => <li key={x} className="flex gap-2 text-sm leading-5"><CheckCircle2 className="h-4 w-4 shrink-0" strokeWidth={1.5} />{x}</li>)}
                    </ul>
                  </div>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Marquee({ items }: { items: string[] }) {
  const reduce = useReducedMotion();
  const loop = [...items, ...items];
  return (
    <div
      className="relative overflow-hidden"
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
        transition={{ duration: 28, ease: "linear", repeat: Infinity }}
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

/* ═════════════ Page ═════════════ */
const Services = () => {
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "Hi! I'd like to discuss a project with you.",
  )}`;

  const primaryBtn =
    "inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-sm active:scale-[0.98]";
  const ghostBtn =
    "inline-flex items-center justify-center gap-2 rounded-xl border border-border px-7 py-3.5 text-sm font-semibold text-foreground transition-all duration-300 hover:-translate-y-0.5 hover:bg-secondary active:scale-[0.98]";

  return (
    <div className="min-h-screen overflow-x-clip bg-background">
      <Navbar />

      {/* ═══════════ HERO ═══════════ */}
      <section className="relative isolate overflow-hidden pt-32 pb-16 sm:pt-40 lg:pb-24">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -top-40 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-primary/1 blur-[130px]" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border))_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border))_1px,transparent_1px)] bg-[size:80px_80px] opacity-50 [mask-image:linear-gradient(to_bottom,black_30%,transparent_95%)]" />
          <div className="absolute inset-y-0 left-1/2 w-full max-w-6xl -translate-x-1/2 border-x border-border/70" />
          <div className="absolute inset-x-0 bottom-0 h-px bg-border" />
        </div>

        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
            <motion.div
              variants={stagger}
              initial="hidden"
              animate="show"
              className="lg:col-span-7"
            >
              <motion.h1
                variants={rise}
                className="font-display text-balance text-5xl font-black leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl"
              >
                Digital product services for growing businesses.
              </motion.h1>
              <motion.p
                variants={rise}
                className="mt-6 max-w-xl text-base leading-6 text-muted-foreground sm:text-lg sm:leading-8"
              >
                From concept to launch, we provide end-to-end services covering
                every part of building a successful digital product, with
                clarity, craft and accountability.
              </motion.p>
              <motion.div
                variants={rise}
                className="mt-8 flex flex-col gap-3 sm:flex-row"
              >
                <Link to="/contact" className={primaryBtn}>
                  Start a Project <ArrowUpRight className="h-4 w-4" />
                </Link>
                <a href="#pricing" className={ghostBtn}>
                  View Pricing
                </a>
              </motion.div>
            </motion.div>

            {/* Services at a glance */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.25, ease: EASE }}
              className="hidden lg:col-span-5 lg:block"
            >
              <div className="overflow-hidden rounded-2xl border border-border bg-card/95 shadow-sm backdrop-blur">
                <div className="flex items-center justify-between border-b border-border px-5 py-4">
                  <p className="font-display text-base font-bold text-foreground">
                    Our services
                  </p>
                  <span className="text-sm font-medium text-muted-foreground">
                    {services.length} core services
                  </span>
                </div>
                <ul className="p-2">
                  {services.map((s) => {
                    const Icon = s.icon;
                    return (
                      <li key={s.number}>
                        <a
                          href={`#${s.id}`}
                          className="group flex items-center gap-4 rounded-xl px-3 py-3 transition-colors hover:bg-secondary"
                        >
                          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-secondary transition-colors group-hover:border-foreground group-hover:bg-foreground">
                            <Icon className="h-4 w-4 text-foreground transition-colors group-hover:text-background" />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block truncate text-base font-bold text-foreground">
                              {s.title}
                            </span>
                            <span className="block truncate text-sm text-muted-foreground">
                              {s.tagline}
                            </span>
                          </span>
                          <ArrowUpRight className="h-4 w-4 text-muted-foreground/60 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </motion.div>
          </div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.7, ease: EASE }}
            className="mt-14 grid grid-cols-2 border-t border-l border-border bg-card/60 backdrop-blur sm:mt-16 md:grid-cols-4"
          >
            {[
              { n: "5", label: "Core services" },
              { n: "50+", label: "Projects shipped" },
              { n: "4+", label: "Years active" },
              { n: "100%", label: "Remote delivery" },
            ].map((s) => (
              <div
                key={s.label}
                className="border-r border-b border-border px-5 py-6 sm:px-7 sm:py-7"
              >
                <p className="font-display text-3xl font-extrabold leading-none tracking-tight text-foreground sm:text-4xl">
                  {s.n}
                </p>
                <p className="mt-2.5 text-sm font-medium text-muted-foreground sm:text-base">
                  {s.label}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ═══════════ TECHNOLOGY MARQUEE ═══════════ */}
      <section aria-label="Technologies we work with" className="mx-3 mt-4 rounded-3xl bg-secondary py-8 sm:mx-5">
        <p className="mb-5 text-center text-sm font-semibold leading-5 text-muted-foreground">Tools and technologies we ship with</p>
        <Marquee items={tools} />
      </section>

      {/* ═══════════ SERVICES ═══════════ */}
      <section id="services" className="scroll-mt-20 py-20 text-foreground sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Head title="Everything you need to build and launch." text="Choose a single service or combine them." />
          <div className="grid gap-5 lg:grid-cols-6">
            {services.map((s, i) => (
              <Reveal key={s.number} className={i < 2 ? "lg:col-span-3" : "lg:col-span-2"}>
                <article id={s.id} className="flex h-full scroll-mt-24 flex-col rounded-3xl border border-border bg-card p-7 transition-colors hover:border-foreground sm:p-8">
                  <s.icon className="h-5 w-5" strokeWidth={1.5} />
                  <h3 className="mt-6 font-display text-2xl font-black">{s.title}</h3>
                  <p className="mt-2 text-sm font-semibold leading-5">{s.tagline}</p>
                  <p className="mt-3 text-base leading-5 text-muted-foreground">{s.description}</p>
                  <ul className="my-6 flex flex-1 flex-wrap content-start gap-2">
                    {s.features.map((f) => <li key={f} className="rounded-full bg-secondary px-3 py-1.5 text-sm leading-5">{f}</li>)}
                  </ul>
                  <Link to={"/contact?service=" + encodeURIComponent(s.title)} className="inline-flex items-center justify-center gap-2 rounded-xl bg-foreground px-6 py-3 text-sm font-semibold text-background">
                    Book this service <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ WHY US ═══════════ */}
      <section className="mx-3 mb-4 rounded-3xl bg-foreground py-20 text-background sm:mx-5 sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Head title="Why businesses work with us." text="One accountable team, honest communication and work built to last." />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {whyUs.map((item) => (
              <div key={item.title} className="rounded-2xl bg-background p-7 text-foreground">
                <item.icon className="h-5 w-5" strokeWidth={1.5} />
                <h3 className="mt-6 font-display text-lg font-bold">{item.title}</h3>
                <p className="mt-2 text-base leading-5 text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ProcessSection />

      {/* ═══════════ PRICING ═══════════ */}
      <section id="pricing" className="scroll-mt-20 py-20 text-foreground sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Head title="Clear pricing for every stage." text="Transparent starting points. Every project is scoped to your goals before work begins." />
          <div className="grid gap-5 lg:grid-cols-3">
            {pricing.map((tier) => (
              <div key={tier.name} className={"flex flex-col rounded-3xl p-8 " + (tier.featured ? "bg-foreground text-background" : "bg-secondary")}>
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-display text-xl font-bold">{tier.name}</h3>
                  {tier.badge && <span className="rounded-full bg-background px-3 py-1 text-xs font-bold text-foreground">{tier.badge}</span>}
                </div>
                <p className="mt-6 text-sm leading-5 opacity-70">{tier.priceNote}</p>
                <p className="mt-1 font-display text-5xl font-black">{tier.price}</p>
                <p className="mt-4 text-base leading-5 opacity-75">{tier.description}</p>
                <ul className="my-8 flex-1 space-y-3">
                  {tier.features.map((f) => <li key={f} className="flex gap-3 text-sm leading-5"><CheckCircle2 className="h-4 w-4 shrink-0" strokeWidth={1.5} />{f}</li>)}
                </ul>
                <Link to={getPlanContactUrl(tier)} className={"inline-flex items-center justify-center gap-2 rounded-xl py-3.5 text-sm font-bold " + (tier.featured ? "bg-background text-foreground" : "bg-foreground text-background")}>
                  {tier.cta} <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
          <p className="mt-8 text-sm font-medium leading-5 text-muted-foreground">Every project includes a kickoff call, regular check-ins and launch support.</p>
        </div>
      </section>

      {/* ═══════════ FAQ ═══════════ */}
      <section id="faq" className="scroll-mt-20 pb-20 text-foreground sm:pb-28">
        <div className="mx-auto grid max-w-6xl gap-6 px-5 sm:px-8 lg:grid-cols-[1fr_1.6fr]">
          <Head title="Good questions." text="Quick answers to what clients ask us most." />
          <div className="space-y-3">
            {faqs.map((item) => (
              <details key={item.q} className="group rounded-2xl bg-secondary p-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-bold">
                  {item.q}<Plus className="h-4 w-4 shrink-0 transition-transform group-open:rotate-45" />
                </summary>
                <p className="mt-3 text-base leading-6 text-muted-foreground">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ CTA ═══════════ */}
      <section className="mx-3 mb-5 rounded-3xl bg-foreground px-5 py-20 text-center text-background sm:mx-5">
        <h2 className="font-display text-balance text-4xl font-black tracking-tight sm:text-5xl">Let's build something real.</h2>
        <p className="mx-auto mt-4 max-w-md text-base leading-5 opacity-75">Tell us what you're working on. We'll get back within 24 hours with a clear path forward.</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link to="/contact" className="inline-flex items-center justify-center gap-2 rounded-xl bg-background px-8 py-3.5 text-sm font-bold text-foreground">Start a project <ArrowUpRight className="h-4 w-4" /></Link>
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-xl border border-background/40 px-8 py-3.5 text-sm font-bold"><WhatsAppIcon className="h-4 w-4" /> Chat on WhatsApp</a>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Services;
