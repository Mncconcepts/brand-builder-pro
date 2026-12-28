import type { ReactNode } from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Calendar as CalendarIcon,
  ArrowUpRight,
  CheckCircle2,
  Compass,
  Rocket,
  Code2,
  Palette,
  Zap,
  Lightbulb,
  Pen,
  Trophy,
  Users,
  MessageSquare,
  Layers,
  Monitor,
  Database,
  Terminal,
  PenTool,
  Target,
  Eye,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BookCallSheet from "@/components/BookCallSheet";

const COMPANY = "mncconcepts";
const LINKEDIN_URL = "https://www.linkedin.com/company/mncconcepts";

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

const LinkedInIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
  </svg>
);

function Head({ title, text }: { title: string; text?: string }) {
  return (
    <div className="mb-10 max-w-2xl">
      <h2 className="font-display text-balance text-4xl font-black leading-10 tracking-tight sm:text-5xl">{title}</h2>
      {text && <p className="mt-4 text-base leading-6 opacity-70 sm:text-lg sm:leading-6">{text}</p>}
    </div>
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

/* ═════════════ Data ═════════════ */
const metrics = [
  { value: "4+", label: "Years in business" },
  { value: "50+", label: "Products delivered" },
  { value: "30+", label: "Clients served" },
  { value: "99%", label: "Client satisfaction" },
];

const trustedBy = [
  "SUPERSONIC DYNAMIC SERVICES B.V.",
  "VISA GUARD AFRICA TECHNOLOGIES LTD",
  "OONSA EVENTS",
  "CV MARKETPLACE",
  "DAPSVERSE",
  "OMA",
];

const facts = [
  { label: "Company", value: COMPANY },
  { label: "What we do", value: "Product design and software development" },
  { label: "Who we serve", value: "Startups and established brands" },
  {
    label: "How we work",
    value: "Remote-first, with clients across time zones",
  },
  { label: "Experience", value: "4+ years, 50+ products delivered" },
];

const principles = [
  {
    icon: Target,
    title: "Our mission",
    description:
      "To help businesses turn ideas into dependable digital products through clear thinking, careful design and clean engineering.",
  },
  {
    icon: Eye,
    title: "Our vision",
    description:
      "To be the studio growing companies across Africa and beyond trust first when a product needs to be built properly.",
  },
];

const offerings = [
  {
    icon: Code2,
    title: "Web & App Development",
    description:
      "Websites, web apps and mobile apps built to be fast, secure and easy to scale.",
  },
  {
    icon: Palette,
    title: "Product Design",
    description:
      "Research, flows and prototypes that turn a business goal into a product people understand.",
  },
  {
    icon: Zap,
    title: "UI/UX Design",
    description:
      "Clear interfaces and design systems that stay consistent as your product grows.",
  },
  {
    icon: Lightbulb,
    title: "Design Consulting",
    description:
      "Audits, reviews and practical recommendations for teams that already have a product.",
  },
  {
    icon: Pen,
    title: "Logo & Brand Design",
    description:
      "Visual identities and brand assets that make your business easy to recognise.",
  },
];

const engagements = [
  {
    client: "SUPERSONIC Dynamic Services B.V.",
    sector: "Logistics",
    region: "Netherlands",
    status: "2026",
    description:
      "Design and frontend development for a moving and freight haulage platform, covering product strategy, UI/UX, a design system and responsive web experiences.",
    scope: ["Product strategy", "UI/UX", "Design system", "Development"],
  },
  {
    client: "Visa Guard Africa Technologies Ltd",
    sector: "Travel security",
    region: "Africa",
    status: "2026",
    description:
      "Product design and strategy for a visa security platform that protects travellers from immigration scams, including verified agent onboarding, secure applications and fraud-detection workflows.",
    scope: ["Product design", "Strategy", "Design system", "Development"],
  },
  {
    client: "Oonsa Event WebApp",
    sector: "Events & ticketing",
    region: "Australia",
    status: "2025",
    description:
      "An event discovery and ticketing platform where people explore local experiences, buy tickets and manage their bookings.",
    scope: ["Product design", "UX", "UI"],
  },
  {
    client: "Computer Village Marketplace (CVMP)",
    sector: "B2B marketplace",
    region: "Nigeria",
    status: "2025",
    description:
      "A B2B classified marketplace connecting verified technology buyers, sellers, wholesalers and service providers, with listings, vendor management, messaging and transaction flows.",
    scope: ["UX research", "UX-UI", "Prototyping", "Design system"],
  },
  {
    client: "Multiple Vendor Store (DAPVERSE)",
    sector: "Commerce",
    region: "Nigeria",
    status: "2025",
    description:
      "A multi-vendor commerce platform with a mobile app and marketing site, covering vendor management, product listings, payments, orders and inventory.",
    scope: ["Mobile app", "Landing page", "UI-UX design"],
  },
];

const approach = [
  {
    icon: Compass,
    title: "Design & Strategy",
    description:
      "We start with research and product strategy, mapping user needs and business goals before any screen is designed.",
    tags: ["User research", "Product strategy", "UX & UI design"],
  },
  {
    icon: Code2,
    title: "Development",
    description:
      "Clean, scalable code built with modern frameworks, so what ships matches what was designed.",
    tags: ["Modern frameworks", "Scalable code", "Design fidelity"],
  },
  {
    icon: Rocket,
    title: "Launch & Support",
    description:
      "We stay on after launch with monitoring, fixes and iteration, so the product keeps improving.",
    tags: ["Deployment", "Monitoring", "Ongoing iteration"],
  },
];

const values = [
  {
    icon: Trophy,
    title: "Quality over quantity",
    description:
      "Every project gets our full attention. We take on only what we can deliver to a high standard.",
  },
  {
    icon: MessageSquare,
    title: "Clear communication",
    description:
      "Regular updates, honest timelines and plain-language documentation. No surprises.",
  },
  {
    icon: Users,
    title: "User-first thinking",
    description:
      "Good design starts with the people who will use it. Research and empathy drive our decisions.",
  },
  {
    icon: Layers,
    title: "Maintainable code",
    description:
      "Code that is easy to read, test and extend, built for the long term and not just the deadline.",
  },
];

const skillGroups = [
  {
    label: "Frontend",
    icon: Monitor,
    description:
      "Fast, accessible interfaces that hold up from prototype to production traffic.",
    skills: [
      "React / Next.js",
      "React Native",
      "Flutter",
      "TypeScript",
      "Tailwind CSS",
    ],
  },
  {
    label: "Backend",
    icon: Database,
    description:
      "Reliable APIs and data infrastructure built for real-world load.",
    skills: [
      "Node.js",
      "Express",
      "Fast-Api",
      "MongoDB",
      "PostgreSQL",
      "Supabase",
    ],
  },
  {
    label: "Design",
    icon: PenTool,
    description:
      "Systems-driven design that stays consistent as a product grows.",
    skills: ["Figma", "UI/UX Design", "Design Systems", "Prototyping"],
  },
  {
    label: "Workflow",
    icon: Terminal,
    description:
      "Processes and tooling that keep delivery predictable, from commit to release.",
    skills: ["Git & CI/CD", "Agile / Scrum", "REST & GraphQL", "Python"],
  },
];

/* ═════════════ Page ═════════════ */
const About = () => {
  const primaryBtn =
    "inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-sm active:scale-[0.98]";
  const ghostBtn =
    "inline-flex items-center justify-center gap-2 rounded-xl border border-border px-7 py-3.5 text-sm font-semibold text-foreground transition-all duration-300 hover:-translate-y-0.5 hover:bg-secondary active:scale-[0.98]";

  return (
    <div className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <Navbar />

      {/* ═══════════ HERO ═══════════ */}
      <section className="relative isolate overflow-hidden pt-28 pb-16 sm:pt-36 lg:pb-24">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -top-40 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-primary/1 blur-[130px]" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border))_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border))_1px,transparent_1px)] bg-[size:80px_80px] opacity-50 [mask-image:linear-gradient(to_bottom,black_30%,transparent_95%)]" />
          <div className="absolute inset-y-0 left-1/2 w-full max-w-6xl -translate-x-1/2 border-x border-border/70" />
          <div className="absolute inset-x-0 bottom-0 h-px bg-border" />
        </div>

        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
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
                A digital product studio businesses can rely on.
              </motion.h1>
              <motion.p
                variants={rise}
                className="mt-6 max-w-xl text-base leading-6 text-muted-foreground sm:text-lg sm:leading-7"
              >
                {COMPANY} brings product design and software engineering under
                one roof. For over four years we have helped startups and
                established brands plan, design, build and launch web and mobile
                products that look good and run well.
              </motion.p>
              <motion.div
                variants={rise}
                className="mt-8 flex flex-col gap-3 sm:flex-row"
              >
                <Link to="/contact" className={primaryBtn}>
                  Work with us <ArrowUpRight className="h-4 w-4" />
                </Link>
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={ghostBtn}
                >
                  <LinkedInIcon className="h-4 w-4" /> Follow on LinkedIn
                </a>
              </motion.div>
            </motion.div>

            {/* Company fact sheet */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.25, ease: EASE }}
              className="lg:col-span-5"
            >
              <div className="rounded-2xl border border-border bg-card/95 shadow-sm backdrop-blur">
                <div className="flex items-center justify-between border-b border-border px-6 py-4">
                  <p className="font-display text-base font-bold text-foreground">
                    Our Company Info.
                  </p>
                  <span className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                    </span>
                    At a glance.
                  </span>
                </div>
                <dl className="divide-y divide-border">
                  {facts.map((f) => (
                    <div
                      key={f.label}
                      className="grid grid-cols-[110px_1fr] gap-4 px-6 py-4 sm:grid-cols-[130px_1fr]"
                    >
                      <dt className="text-sm text-muted-foreground">
                        {f.label}
                      </dt>
                      <dd className="text-[15px] font-semibold leading-6 text-foreground">
                        {f.value}
                      </dd>
                    </div>
                  ))}
                  <div className="grid grid-cols-[110px_1fr] gap-4 px-6 py-4 sm:grid-cols-[130px_1fr]">
                    <dt className="text-sm text-muted-foreground">Follow us</dt>
                    <dd>
                      <a
                        href={LINKEDIN_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-[15px] font-semibold text-foreground underline-offset-4 hover:underline"
                      >
                        <LinkedInIcon className="h-4 w-4" /> {COMPANY} on
                        LinkedIn
                      </a>
                    </dd>
                  </div>
                </dl>
              </div>
            </motion.div>
          </div>

          {/* Metrics */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.7, ease: EASE }}
            className="mt-16 grid grid-cols-2 border-t border-l border-border bg-card/60 backdrop-blur md:grid-cols-4"
          >
            {metrics.map((m) => (
              <div
                key={m.label}
                className="border-r border-b border-border px-5 py-6 sm:px-7 sm:py-7"
              >
                <p className="font-display text-3xl font-extrabold leading-none tracking-tight text-foreground tabular-nums sm:text-4xl">
                  {m.value}
                </p>
                <p className="mt-2.5 text-sm font-medium text-muted-foreground sm:text-base">
                  {m.label}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ═══════════ CLIENT MARQUEE ═══════════ */}
      <section aria-label="Companies we've worked with" className="mx-3 mt-4 rounded-3xl bg-secondary py-8 sm:mx-5">
        <p className="mb-5 text-center text-sm font-semibold leading-6 text-muted-foreground">Trusted by growing teams and brands</p>
        <Marquee items={trustedBy} />
      </section>

      {/* ═══════════ WHO WE ARE ═══════════ */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <Head title="Who we are." />
            <div className="space-y-4 text-base leading-6 text-muted-foreground sm:text-lg sm:leading-6">
              <p>{COMPANY} is a multidisciplinary team of designers and engineers. We work with founders and product teams who need a partner to think through the problem, design the solution and build it properly.</p>
              <p>Strategy, design and development sit in one team, so what gets designed is what gets built, and the people who built it stay available after launch.</p>
              <p>We are remote-first, with clients in Africa, Europe and Australia. Regular check-ins and written updates keep you informed.</p>
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to="/services" className={primaryBtn}>Explore our services <ArrowUpRight className="h-4 w-4" /></Link>
              <Link to="/projects" className={ghostBtn}>See our work</Link>
            </div>
          </Reveal>
          <div className="grid gap-4">
            {principles.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.1}>
                <div className={"flex h-full flex-col justify-center rounded-3xl p-8 sm:p-10 " + (i === 0 ? "bg-foreground text-background" : "bg-secondary text-foreground")}>
                  <h3 className="font-display text-2xl font-black">{p.title}</h3>
                  <p className="mt-3 text-base leading-6 opacity-75">{p.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ WHAT WE DO ═══════════ */}
      <section className="mx-3 rounded-3xl bg-foreground py-20 text-background sm:mx-5 sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Head title="What we do." text="Five services that take a product from first idea to a supported release." />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {offerings.map((o, i) => (
              <Reveal key={o.title} delay={i * 0.06} className={i === 0 ? "lg:col-span-2" : ""}>
                <div className="h-full rounded-2xl bg-background p-8 text-foreground transition-transform hover:-translate-y-1">
                  <o.icon className="h-5 w-5" strokeWidth={1.5} />
                  <h3 className="mt-6 font-display text-xl font-bold">{o.title}</h3>
                  <p className="mt-2 max-w-md text-base leading-6 text-muted-foreground">{o.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Link to="/services" className="mt-10 inline-flex items-center gap-2 rounded-xl bg-background px-6 py-3 text-sm font-semibold text-foreground">View all services <ArrowUpRight className="h-4 w-4" /></Link>
        </div>
      </section>

      {/* ═══════════ CLIENT WORK ═══════════ */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Head title="Selected client work." text="The industries we have worked in and what we delivered." />
          <div className="space-y-4">
            {engagements.map((e) => (
              <Reveal key={e.client}>
                <article className="grid gap-6 rounded-3xl border border-border bg-card p-7 transition-colors hover:border-foreground sm:p-9 lg:grid-cols-[1fr_1.6fr]">
                  <div>
                    <p className="text-sm font-semibold leading-6 text-muted-foreground">{e.sector} · {e.region} · {e.status}</p>
                    <h3 className="mt-3 font-display text-2xl font-black text-foreground">{e.client}</h3>
                  </div>
                  <div>
                    <p className="text-base leading-6 text-muted-foreground">{e.description}</p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {e.scope.map((x) => <span key={x} className="rounded-full bg-secondary px-3 py-1.5 text-sm font-medium leading-6 text-foreground">{x}</span>)}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
          <Link to="/projects" className={primaryBtn + " mt-10"}>View all projects <ArrowUpRight className="h-4 w-4" /></Link>
        </div>
      </section>

      {/* ═══════════ HOW WE WORK ═══════════ */}
      <section className="mx-3 rounded-3xl bg-secondary py-20 sm:mx-5 sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Head title="How we work." text="Design and engineering working together, from idea to launch." />
          <div className="grid gap-4 md:grid-cols-3">
            {approach.map((a, i) => (
              <Reveal key={a.title} delay={i * 0.1} className="h-full">
                <div className="h-full rounded-2xl bg-background p-8 text-foreground">
                  <span className="font-display text-5xl font-black opacity-20">0{i + 1}</span>
                  <h3 className="mt-8 font-display text-xl font-bold">{a.title}</h3>
                  <p className="mt-2 text-base leading-6 text-muted-foreground">{a.description}</p>
                  <ul className="mt-6 space-y-3">
                    {a.tags.map((t) => <li key={t} className="flex items-center gap-2 text-sm font-medium leading-6"><CheckCircle2 className="h-4 w-4" strokeWidth={1.5} />{t}</li>)}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ VALUES ═══════════ */}
      <section className="py-20">
        
      </section>

      {/* ═══════════ CAPABILITIES ═══════════ */}
      <section className="pb-20 sm:pb-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Head title="Capabilities and tools." text="What we use to take products from first sketch to production." />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {skillGroups.map((g) => (
              <div key={g.label} className="rounded-2xl border border-border bg-card p-7 text-foreground">
                <g.icon className="h-5 w-5" strokeWidth={1.5} />
                <h3 className="mt-5 font-display text-xl font-bold">{g.label}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{g.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {g.skills.map((x) => <span key={x} className="rounded-lg bg-secondary px-2.5 py-1 text-sm leading-6">{x}</span>)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ CTA ═══════════ */}
      <section className="mx-3 mb-5 rounded-3xl bg-foreground px-5 py-20 text-center text-background sm:mx-5">
        <h2 className="font-display text-balance text-4xl font-black tracking-tight sm:text-5xl">Let's talk about your product.</h2>
        <p className="mx-auto mt-4 max-w-lg text-base leading-6 opacity-75">Tell us what you are building. We reply within 24 hours with a clear next step.</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link to="/contact" className="inline-flex items-center justify-center gap-2 rounded-xl bg-background px-8 py-3.5 text-sm font-bold text-foreground">Get in touch <ArrowUpRight className="h-4 w-4" /></Link>
          <BookCallSheet trigger={<button type="button" className="inline-flex items-center justify-center gap-2 rounded-xl border border-background/40 px-8 py-3.5 text-sm font-bold"><CalendarIcon className="h-4 w-4" /> Book a call</button>} />
          <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-xl border border-background/40 px-8 py-3.5 text-sm font-bold"><LinkedInIcon className="h-4 w-4" /> LinkedIn</a>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
