import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Clock,
  MessageCircle,
  Plus,
  type LucideIcon,
} from "lucide-react";
import { Heading } from "@/components/HomeSections";

const WRAP = "mx-auto max-w-6xl px-5 sm:px-8";
const PANEL = "mx-3 rounded-3xl sm:mx-5";
const BTN =
  "inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold transition-opacity hover:opacity-80";

const SkeletonImage = ({
  src,
  alt,
  className,
}: {
  src: string;
  alt: string;
  className?: string;
}) => {
  const [isLoaded, setIsLoaded] = useState(false);
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <AnimatePresence>
        {!isLoaded && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-10 bg-muted/20"
          >
            <motion.div
              className="w-full h-full bg-gradient-to-r from-transparent via-muted-foreground/10 to-transparent"
              animate={{ x: ["-100%", "100%"] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
            />
          </motion.div>
        )}
      </AnimatePresence>
      <img
        src={src}
        alt={alt}
        onLoad={() => setIsLoaded(true)}
        className={`${className} transition-opacity duration-500 ${isLoaded ? "opacity-100" : "opacity-0"}`}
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

type Course = {
  category: string;
  title: string;
  level: string;
  duration: string;
  image: string;
  desc: string;
  bullets: string[];
};

export default function CourseSections({
  courses,
  why,
  steps,
  faqs,
  waitlistUrl,
  onDetails,
  onChat,
}: {
  courses: Course[];
  why: { icon: LucideIcon; title: string; description: string }[];
  steps: { step: string; title: string; description: string }[];
  faqs: { q: string; a: string }[];
  waitlistUrl: string;
  onDetails: (index: number) => void;
  onChat: (index: number) => void;
}) {
  const [filter, setFilter] = useState("all");
  const visible = courses
    .map((course, index) => ({ course, index }))
    .filter(({ course }) => filter === "all" || course.category === filter);

  const waitlist = (className: string) => (
    <a
      href={waitlistUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`${BTN} ${className}`}
    >
      <MessageCircle className="h-4 w-4" /> Join the waitlist
    </a>
  );

  return (
    <>
      <section className="relative isolate overflow-hidden pt-28 pb-16 sm:pt-36 lg:pb-24">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -top-40 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-primary/1 blur-[130px]" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border))_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border))_1px,transparent_1px)] bg-[size:80px_80px] opacity-50 [mask-image:linear-gradient(to_bottom,black_30%,transparent_95%)]" />
          <div className="absolute inset-y-0 left-1/2 w-full max-w-6xl -translate-x-1/2 border-x border-border/70" />
          <div className="absolute inset-x-0 bottom-0 h-px bg-border" />
        </div>

        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl"
          >
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl text-balance font-extrabold tracking-tight leading-[0.97] mb-5">
              Courses &{" "}
              <span className="text-muted-foreground">Mentorship Program.</span>
            </h1>
            <p className="mb-8 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
              Hands-on, project-based tracks taught by the same team building
              products in production. Cohorts open soon, book your spot to be
              first in line.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="#courses"
                className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-7 py-3.5 text-sm font-semibold rounded-xl hover:bg-primary/90 transition-all hover:-translate-y-0.5 active:scale-[0.98]"
              >
                Browse Courses <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={waitlistUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 border border-border text-foreground px-7 py-3.5 text-sm font-semibold rounded-xl hover:bg-secondary transition-all hover:-translate-y-0.5 active:scale-[0.98]"
              >
                <WhatsAppIcon className="w-4 h-4" /> Join the Waitlist
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="grid grid-cols-2 md:grid-cols-4 mt-14 sm:mt-16 border-t border-l border-border rounded-tl-2xl"
          >
            {[
              { n: "4", label: "Learning tracks" },
              { n: "8-24", label: "Weeks per track" },
              { n: "100%", label: "Project-based" },
              { n: "Soon", label: "Next cohort opens" },
            ].map((s) => (
              <div
                key={s.label}
                className="border-r border-b border-border px-5 py-6 sm:px-7 sm:py-7"
              >
                <p className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground leading-none">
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

      <section
        id="courses"
        className="scroll-mt-20 py-20 text-foreground sm:py-28"
      >
        <div className={WRAP}>
          <Heading
            left
            title="Choose your track."
            text="Open a course to see the week-by-week plan and enrol."
          />
          <div
            role="group"
            aria-label="Filter courses"
            className="mb-8 inline-flex flex-wrap gap-1 rounded-xl bg-secondary p-1"
          >
            {["all", "design", "development"].map((id) => (
              <button
                key={id}
                type="button"
                aria-pressed={filter === id}
                onClick={() => setFilter(id)}
                className={`rounded-lg px-5 py-2.5 text-sm font-semibold capitalize ${filter === id ? "bg-foreground text-background" : "text-muted-foreground"}`}
              >
                {id}
              </button>
            ))}
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {visible.map(({ course, index }) => (
              <article
                key={course.title}
                className="group flex flex-col overflow-hidden rounded-3xl border border-border bg-card transition-all hover:-translate-y-1 hover:shadow-sm"
              >
                <div className="aspect-[16/9] overflow-hidden bg-secondary">
                  <div className="h-full w-full grayscale transition duration-500 group-hover:scale-105 group-hover:grayscale-0">
                    <SkeletonImage
                      src={course.image}
                      alt={`${course.title} course`}
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-8">
                  <div className="flex flex-wrap gap-2 text-xs font-semibold">
                    <span className="rounded-full bg-secondary px-3 py-1.5">
                      {course.level}
                    </span>
                    <span className="flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1.5">
                      <Clock className="h-3.5 w-3.5" />
                      {course.duration}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-black">
                    {course.title}
                  </h3>
                  <p className="mt-2 leading-7 text-muted-foreground">
                    {course.desc}
                  </p>
                  <ul className="my-6 flex flex-1 flex-wrap content-start gap-2">
                    {course.bullets.map((b) => (
                      <li
                        key={b}
                        className="rounded-lg border border-border px-3 py-1.5 text-sm"
                      >
                        {b}
                      </li>
                    ))}
                  </ul>
                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={() => onDetails(index)}
                      className={`${BTN} flex-1 bg-foreground text-background`}
                    >
                      View course <ArrowRight className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onChat(index)}
                      aria-label={`Ask about ${course.title} on WhatsApp`}
                      className={`${BTN} border border-border`}
                    >
                      <MessageCircle className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        className={`${PANEL} bg-foreground py-20 text-background sm:py-28`}
      >
        <div className={WRAP}>
          <Heading
            left
            title="Why learn with us."
            text="Real work, real feedback and results you can show."
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {why.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="rounded-2xl bg-background p-8 text-foreground"
              >
                <Icon className="h-5 w-5" strokeWidth={1.5} />
                <h3 className="mt-5 font-display text-xl font-bold">{title}</h3>
                <p className="mt-2 leading-7 text-muted-foreground">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 text-foreground sm:py-28">
        <div className={WRAP}>
          <Heading title="How enrolment works." text="Four simple steps." />
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s) => (
              <li key={s.step} className="rounded-2xl bg-secondary p-7">
                <span className="font-display text-5xl font-black opacity-20">
                  {s.step}
                </span>
                <h3 className="mt-8 font-display text-xl font-bold">
                  {s.title}
                </h3>
                <p className="mt-2 leading-7 text-muted-foreground">
                  {s.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="faq" className="scroll-mt-20 pb-20 text-foreground sm:pb-28">
        <div className={`${WRAP} grid gap-8 lg:grid-cols-[1fr_1.6fr]`}>
          <Heading left title="Questions, answered." />
          <div className="space-y-3">
            {faqs.map(({ q, a }) => (
              <details key={q} className="group rounded-2xl bg-secondary p-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-bold">
                  {q}
                  <Plus className="h-4 w-4 shrink-0 transition-transform group-open:rotate-45" />
                </summary>
                <p className="mt-3 leading-7 text-muted-foreground">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section
        className={`${PANEL} mb-5 bg-foreground px-5 py-20 text-center text-background`}
      >
        <h2 className="font-display text-balance text-4xl font-black sm:text-5xl">
          Ready to start learning?
        </h2>
        <p className="mx-auto mt-4 max-w-md leading-7 opacity-70">
          Join the waitlist to hear first when the next cohort opens.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <a href="#courses" className={`${BTN} bg-background text-foreground`}>
            Browse courses
          </a>
          {waitlist("border border-background/40")}
        </div>
      </section>
    </>
  );
}
