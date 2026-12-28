import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  Accessibility,
  ArrowUpRight,
  Check,
  ClipboardList,
  Eye,
  LifeBuoy,
  PenTool,
  Plus,
  Rocket,
  Search,
  Target,
  TrendingUp,
  Users,
  type LucideIcon,
} from "lucide-react";

const WRAP = "mx-auto max-w-6xl px-5 sm:px-8";
const PANEL = "mx-3 rounded-3xl py-20 sm:mx-5 sm:py-28";
const LIGHT = `${PANEL} border border-border bg-background text-foreground`;
const DARK = `${PANEL} bg-foreground text-background`;
const GRID = "grid gap-4";
const BTN =
  "inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold transition-opacity hover:opacity-80";

export function Heading({
  title,
  text,
  left = false,
}: {
  title: string;
  text?: string;
  left?: boolean;
}) {
  return (
    <div
      className={`mb-12 max-w-3xl ${left ? "text-left" : "mx-auto text-center"}`}
    >
      <h2 className="font-display text-balance text-4xl font-black leading-10 tracking-tight sm:text-5xl lg:text-5xl">
        {title}
      </h2>
      {text && (
        <p
          className={`mt-4 max-w-2xl text-lg leading-5 opacity-70 ${left ? "" : "mx-auto"}`}
        >
          {text}
        </p>
      )}
    </div>
  );
}

function IconBox({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-background">
      <Icon className="h-4 w-4" strokeWidth={1.5} />
    </span>
  );
}

function Checks({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((b) => (
        <li key={b} className="flex gap-3 text-[15px]">
          <Check className="mt-1 h-3.5 w-3.5 shrink-0" strokeWidth={1.5} />
          {b}
        </li>
      ))}
    </ul>
  );
}

/* Holds `under` on screen, then slides `over` across it */
function Overlay({ under, over }: { under: ReactNode; over: ReactNode }) {
  const underRef = useRef<HTMLDivElement>(null);
  const overRef = useRef<HTMLDivElement>(null);
  const [top, setTop] = useState(0);
  const reduce = useReducedMotion();
  useEffect(() => {
    const el = underRef.current;
    if (!el) return;
    const measure = () =>
      setTop(Math.min(0, window.innerHeight - el.offsetHeight));
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);
  const { scrollYProgress } = useScroll({
    target: overRef,
    offset: ["start end", "start start"],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.4]);
  return (
    <div className="relative py-4">
      <div ref={underRef} className="sticky z-0" style={{ top }}>
        <motion.div style={reduce ? undefined : { scale, opacity }}>
          {under}
        </motion.div>
      </div>
      <div aria-hidden className="h-[35vh]" />
      <div ref={overRef} className="relative z-10">
        {over}
      </div>
    </div>
  );
}

type Item = [LucideIcon, string, string];

function Features({ items, cols }: { items: Item[]; cols: string }) {
  return (
    <div className={`${GRID} ${cols} text-foreground`}>
      {items.map(([Icon, name, text]) => (
        <div
          key={name}
          className="rounded-2xl bg-background p-8 transition-transform hover:-translate-y-1"
        >
          <IconBox icon={Icon} />
          <h3 className="mt-5 font-display text-xl font-bold">{name}</h3>
          <p className="mt-2 leading-5 text-muted-foreground">{text}</p>
        </div>
      ))}
    </div>
  );
}

function Columns({ items }: { items: string[][] }) {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {items.map(([name, text], i) => (
        <div
          key={name}
          className={`rounded-2xl p-8 ${i === 0 ? "bg-foreground text-background" : "bg-secondary text-foreground"}`}
        >
          <h3 className="font-display text-xl font-bold">{name}</h3>
          <p className="mt-3 leading-5 opacity-75">{text}</p>
        </div>
      ))}
    </div>
  );
}

const stats = [
  ["4+", "Years of experience"],
  ["50+", "Projects delivered"],
  ["30+", "Clients served"],
  ["99%", "Client satisfaction"],
];

const purpose = [
  [
    "Who we are",
    "A design and development company that builds digital products and trains new talent.",
  ],
  [
    "Our mission",
    "To turn ideas and manual processes into reliable products people enjoy using.",
  ],
  [
    "Our vision",
    "To be trusted for clear communication, sound engineering and thoughtful design.",
  ],
];

const principles: Item[] = [
  [
    Target,
    "Business first",
    "Your goals, audience and budget guide the technology we choose.",
  ],
  [
    Users,
    "One team",
    "Strategy, design, development and launch are handled together.",
  ],
  [
    Eye,
    "Visible progress",
    "Regular check-ins let you adjust direction early.",
  ],
  [
    TrendingUp,
    "Built to grow",
    "Clean code and design systems make new features easier to add.",
  ],
  [
    Accessibility,
    "Usable by everyone",
    "Accessible layouts that work on phones, tablets and desktops.",
  ],
  [
    LifeBuoy,
    "Ongoing support",
    "We test, deploy and stay available after launch.",
  ],
];
const steps: [LucideIcon, string, string, string][] = [
  [
    Search,
    "Discovery",
    "Week 1",
    "We learn your business, goals, audience and technical needs.",
  ],
  [
    ClipboardList,
    "Planning",
    "Weeks 1-2",
    "Scope, timelines, wireframes and architecture are agreed.",
  ],
  [
    PenTool,
    "Design and build",
    "Weeks 3-10",
    "Iterative design and development with regular check-ins.",
  ],
  [
    Rocket,
    "Launch and support",
    "Week 11+",
    "Testing, deployment and continued support.",
  ],
];

const work = [
  [
    "CVMP multi-vendor store",
    "Marketplace app where sellers list products and buyers contact them directly.",
    "/proj-storeapp22.png",
  ],
  [
    "Visa Guard Africa",
    "Web and App platform that keeps travellers informed through their visa journey.",
    "/visaguard.jpg",
  ],
  [
    "Supersonic Dynamic Services",
    "Company website for haulage, relocations and moving, with easy quote requests.",
    "/sds000.jpeg",
  ],
];

type Service = { title: string; desc: string; bullets: string[] };
type Tier = { id: string; label: string; timeline: string; blurb: string };
type Course = {
  title: string;
  level: string;
  duration: string;
  audience: string;
  desc: string;
  curriculum: { weeks: string; topic: string }[];
};

export function CompanyAndServices({
  services,
  tiers,
  onBook,
}: {
  services: Service[];
  tiers: Tier[];
  onBook: (i: number) => void;
}) {
  return (
    <>
      <Overlay
        under={
          <section id="about" className={LIGHT}>
            <div className={WRAP}>
              <Heading
                left
                title="About Mncconcepts."
                text="Your technology partner for websites, mobile applications and digital products."
              />
              <Columns items={purpose} />
              <dl className="mt-4 grid grid-cols-2 gap-y-10 rounded-2xl bg-foreground px-4 py-10 text-center text-background lg:grid-cols-4">
                {stats.map(([value, label]) => (
                  <div key={label} className="flex flex-col-reverse">
                    <dt className="mt-2 text-sm opacity-70">{label}</dt>
                    <dd className="font-display text-4xl font-black sm:text-5xl">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>
        }
        over={
          <section className={DARK}>
            <div className={WRAP}>
              <Heading
                title="Why work with us."
                text="The standards we bring to every engagement."
              />
              <Features
                items={principles}
                cols="sm:grid-cols-2 lg:grid-cols-3"
              />
            </div>
          </section>
        }
      />

      <section id="services" className="py-20 sm:py-28">
        <div className={WRAP}>
          <Heading
            left
            title="Our services."
            text="Choose a single service or let us handle the full journey."
          />
          <div className="grid gap-5 lg:grid-cols-3">
            {services.map((s, i) => (
              <article
                key={s.title}
                className="flex flex-col rounded-2xl border border-border bg-card p-8 text-foreground transition-all hover:-translate-y-1 hover:border-foreground hover:shadow-sm"
              >
                <h3 className="font-display text-2xl font-extrabold">
                  {s.title}
                </h3>
                <p className="mt-2 mb-6 leading-5 text-muted-foreground">
                  {s.desc}
                </p>
                <div className="mb-8 flex-1 rounded-xl bg-secondary p-5">
                  <Checks items={s.bullets} />
                </div>
                <button
                  type="button"
                  onClick={() => onBook(i)}
                  className={`${BTN} bg-foreground text-background`}
                >
                  Book this service <ArrowUpRight className="h-4 w-4" />
                </button>
              </article>
            ))}
          </div>
          <h3 className="mt-20 mb-8 text-center font-display text-3xl font-black text-foreground">
            Engagement options
          </h3>
          <div className="text-foreground">
            <Columns
              items={tiers.map((t) => [`${t.label}, ${t.timeline}`, t.blurb])}
            />
          </div>
        </div>
      </section>
    </>
  );
}

export function ProcessAndWork() {
  return (
    <Overlay
      under={
        <section id="process" className={LIGHT}>
          <div className={WRAP}>
            <Heading
              left
              title="How we deliver."
              text="A typical timeline, confirmed for your project during planning."
            />
            <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map(([Icon, name, when, text], i) => (
                <li key={name} className="rounded-2xl bg-secondary p-7">
                  <div className="flex items-start justify-between">
                    <IconBox icon={Icon} />
                    <span
                      aria-hidden
                      className="font-display text-5xl font-black opacity-15"
                    >
                      0{i + 1}
                    </span>
                  </div>
                  <p className="mt-8 text-sm font-semibold text-muted-foreground">
                    {when}
                  </p>
                  <h3 className="mt-1 font-display text-xl font-extrabold">
                    {name}
                  </h3>
                  <p className="mt-2 leading-5 text-muted-foreground">{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      }
      over={
        <section id="work" className={DARK}>
          <div className={WRAP}>
            <Heading
              title="Selected work."
              text="Marketplaces, travel and logistics products we have designed and built."
            />
            <div className="grid gap-4 md:grid-cols-3">
              {work.map(([name, text, image]) => (
                <Link
                  key={name}
                  to="/projects"
                  className="group flex flex-col overflow-hidden rounded-2xl bg-background text-foreground transition-transform hover:-translate-y-1"
                >
                  <div className="aspect-[16/10] overflow-hidden bg-secondary">
                    <img
                      src={image}
                      alt={`${name} project`}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="font-display text-xl font-bold">{name}</h3>
                      <ArrowUpRight className="h-5 w-5 shrink-0" />
                    </div>
                    <p className="mt-2 leading-5 text-muted-foreground">
                      {text}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
            <div className="mt-10 text-center">
              <Link
                to="/projects"
                className={`${BTN} bg-background text-foreground`}
              >
                View all projects <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      }
    />
  );
}

export function Training({
  courses,
  onDetails,
  onChat,
}: {
  courses: Course[];
  onDetails: (i: number) => void;
  onChat: (i: number) => void;
}) {
  return (
    <section id="courses" className="py-20 text-foreground sm:py-28">
      <div className={WRAP}>
        <Heading
          left
          title="Professional training."
          text="Project-based programmes taught by the team that builds our client products."
        />
        <div className="grid gap-6 lg:grid-cols-2">
          {courses.map((c, i) => (
            <article
              key={c.title}
              className="flex flex-col rounded-3xl border border-border bg-card p-6 sm:p-9"
            >
              <h3 className="font-display text-3xl font-black">{c.title}</h3>
              <p className="mt-3 leading-5 text-muted-foreground">{c.desc}</p>
              <dl className="my-6 grid grid-cols-2 gap-3 text-sm">
                {[
                  ["Level", c.level],
                  ["Duration", c.duration],
                ].map(([k, v]) => (
                  <div key={k} className="rounded-xl bg-secondary p-4">
                    <dt className="text-muted-foreground">{k}</dt>
                    <dd className="mt-1 font-semibold">{v}</dd>
                  </div>
                ))}
              </dl>
              <p className="mb-6 text-sm leading-6 text-muted-foreground">
                {c.audience}
              </p>
              <h4 className="mb-4 font-display text-lg font-bold">
                Course outline
              </h4>
              <ol className="mb-8 flex-1 space-y-2">
                {c.curriculum.map((m) => (
                  <li
                    key={m.topic}
                    className="grid grid-cols-[6rem_1fr] gap-3 rounded-xl bg-secondary px-4 py-3 text-sm"
                  >
                    <span className="text-muted-foreground">{m.weeks}</span>
                    <span className="font-medium">{m.topic}</span>
                  </li>
                ))}
              </ol>
              <div className="flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => onDetails(i)}
                  className={`${BTN} flex-1 bg-foreground text-background`}
                >
                  View details and enrol
                </button>
                <button
                  type="button"
                  onClick={() => onChat(i)}
                  className={`${BTN} border border-border`}
                >
                  Ask on WhatsApp
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const faqs = [
  [
    "Who is mncconcepts?",
    "mncconcepts is a design and development company. We build websites, mobile apps and digital products, and train designers and developers. We have over 4 years of experience, with 50+ projects delivered for 30+ clients.",
  ],
  [
    "What services do you offer?",
    "We offer web and app development, product design and UI/UX design. This covers user research, wireframing, prototyping, interface design, usability testing, development and integrations.",
  ],
  [
    "What technologies do you work with?",
    "We build with React, Next.js, React Native, Flutter and TypeScript, and connect products to APIs and third-party services.",
  ],
  [
    "What kind of projects have you worked on?",
    "Our work includes a multi-vendor marketplace app, a travel and visa information platform, and a website for a haulage and moving company.",
  ],
  [
    "How does a project with you work?",
    "It runs in four stages: discovery, planning, design and build, then launch and support. We hold regular check-ins so you can follow progress and give feedback.",
  ],
  [
    "How long does a project take?",
    "Focused builds usually take 4-5 weeks, fuller products 8-10 weeks, and complex, multi-phase work 10 weeks or more. We agree the timeline with you during planning.",
  ],
  [
    "Do you support products after launch?",
    "Yes. We test and deploy your product, then provide ongoing support so it keeps performing.",
  ],
  [
    "Do you offer training?",
    "Yes. We run 8-week, project-based courses in Product Design and Frontend Development, with feedback on your work.",
  ],
  [
    "How do I start a project?",
    "Send us a message through the contact page, book a call or chat with us on WhatsApp. We reply within 24 hours with a clear path forward.",
  ],
];

export function Faq() {
  return (
    <section className="pb-20 text-foreground sm:pb-28">
      <div className="mx-auto max-w-3xl px-5">
        <Heading title="Common questions." />
        {faqs.map(([q, a]) => (
          <details
            key={q}
            className="group mb-3 rounded-2xl border border-border p-5"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-bold">
              {q}
              <Plus
                className="h-5 w-5 shrink-0 transition-transform group-open:rotate-45"
                strokeWidth={1.5}
              />
            </summary>
            <p className="mt-3 leading-5 text-muted-foreground">{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
