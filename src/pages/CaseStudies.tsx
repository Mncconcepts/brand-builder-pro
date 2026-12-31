import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Calendar as CalendarIcon,
  ArrowUpRight,
  ArrowRight,
  Quote,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BookCallSheet from "@/components/BookCallSheet";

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

const caseStudies = [
  {
    slug: "visa-guard-africa",
    title: "Visa Guard Africa Technologies LTD",
    client: "Visa Guard Africa",
    industry: "Travel Safety · Fintech",
    duration: "20 Weeks",
    year: "2026",
    image: "/visaguard.jpg",
    summary:
      "Serving as Product Manager and Product Designer, I led Visa Guard Africa from concept to launch working hands-on with my development team across strategy, UX research, UI design, and full product development to simplify visa processing across the African continent.",
    challenge:
      "Visa applicants across Africa faced fragmented, opaque, and stressful application processes with no unified platform for tracking status, verifying documents, or understanding eligibility. The market had no trusted, Africa-focused visa technology solution.",
    solution:
      "Owned the full product lifecycle from market research and product strategy to UI/UX design and development oversight. Shipped a secure platform with a multi-country visa eligibility engine, document verification, real-time application tracking, and an applicant dashboard. Coordinated the development team sprint by sprint from design handoff through to launch.",
    results: [
      { metric: "Countries Covered", value: "5+" },
      { metric: "Application Time", value: "-65%" },
      { metric: "Doc Accuracy", value: "+90%" },
      { metric: "Product Launch", value: "On Time" },
    ],
    tech: [
      "Figma",
      "React",
      "Node.js",
      "PostgreSQL",
      "Tailwind CSS",
      "REST API",
    ],
    testimonial: {
      quote:
        "Working with this team was a game-changer for our product. The attention to detail and technical expertise exceeded our expectations.",
      name: "John Chukwudi Eze",
      role: "Founder, Visa Guard Africa",
    },
  },
  {
    slug: "computer-village-marketplace",
    title: "Computer Village Marketplace",
    client: "Computer Village Lagos",
    industry: "B2B · Classified",
    duration: "14 Weeks",
    year: "2024-2025",
    image: "/proj-storeapp22.png",
    summary:
      "Designed a fully responsive digital marketplace for Computer Village Nigeria's largest technology hub bridging the gap between Lagos' bustling offline tech market and a modern, seamless online shopping experience.",
    challenge:
      "Computer Village operated entirely offline, with thousands of vendors and no unified digital presence. Buyers had no way to browse, compare, or purchase products online. Vendor management was manual, inconsistent, and hard to scale.",
    solution:
      "Built a multi-vendor marketplace with individual vendor storefronts, real-time product listings, smart search and category filtering, a secure checkout flow, and an admin dashboard for inventory and order management. Designed a clean, accessible UI optimised for both desktop and mobile users across Nigeria.",
    results: [
      { metric: "Vendors Onboarded", value: "200+" },
      { metric: "Mobile Experience", value: "100%" },
      { metric: "Search Accuracy", value: "+85%" },
      { metric: "Checkout Time", value: "-60%" },
    ],
    tech: ["Figma", "FigJam", "Prototyping", "Design System", "User Research"],
  },
  {
    slug: "Supersonic-Dynamic-Services",
    title: "Supersonic Dynamic Services B.V",
    client: "Supersonic Dynamic Services B.V",
    industry: "Logistics · Haulage · Moving Services",
    duration: "4 Months",
    year: "2026",
    image: "/supersonic.jpeg",
    summary:
      "Supersonic Dynamic Services B.V is a high-performance functional operations configuration and logistics platform. We engineered a seamless web experience powered by precision logistics and a carbon-neutral fleet, allowing businesses and individuals in the Netherlands to effortlessly manage, calculate, and coordinate complex relocation and freight haulage requests.",
    challenge:
      "Many moving and freight haulage companies in the Netherlands still rely on manual quotation processes, disconnected communication channels, paper-based documentation, and limited visibility into assignment progress. This often results in delayed responses, inefficient customer experiences, a lack of pricing transparency, and difficulty tracking relocation projects from quotation to completion. Customers needed a modern, technology-driven platform that would simplify the entire relocation journey while providing real-time access to quotations, assignment tracking, invoicing, payments, and customer support.",
    solution:
      "We designed and developed a modern digital platform for SUPERSONIC DYNAMIC SERVICES B.V. that centralizes and automates key moving and freight haulage operations. Built with React, TypeScript, and contemporary frontend technologies, the platform enables customers to request quotations online, upload assignment details and videos, monitor assignment progress in real time, access digital invoices, complete secure online payments, and communicate efficiently with the company. The solution delivers a seamless, transparent, and user-friendly experience while supporting the company's vision of leveraging digital innovation, operational excellence, and sustainable logistics services across the Netherlands.",
    results: [
      { metric: "Quotation Requests", value: "Online" },
      { metric: "Assignment Tracking", value: "Real-time" },
      { metric: "Invoicing & Payments", value: "Digital" },
      { metric: "Experience", value: "Seamless UIUX" },
    ],
    tech: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "React Hook Form",
    ],
  },
];

const heroStats = [
  { n: "5", label: "Core Services" },
  { n: "50+", label: "Projects Shipped" },
  { n: "4+", label: "Years Active" },
  { n: "100%", label: "Remote-Friendly" },
];

const INK =
  "bg-neutral-950 text-white bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.16),transparent_60%)] dark:border dark:border-white/10";

const CaseStudies = () => {
  const [activeSlug, setActiveSlug] = useState(caseStudies[0].slug);
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const slug = entry.target.getAttribute("data-slug");
            if (slug) setActiveSlug(slug);
          }
        });
      },
      { rootMargin: "-15% 0px -65% 0px", threshold: 0 },
    );
    Object.values(sectionRefs.current).forEach(
      (el) => el && observer.observe(el),
    );
    return () => observer.disconnect();
  }, []);

  const scrollToSection = (slug: string) =>
    sectionRefs.current[slug]?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });

  const getProjectUrl = (cs: (typeof caseStudies)[0]) => {
    const params = new URLSearchParams({
      notes: `I'd like to discuss a project similar to the ${cs.client} case study.`,
    });
    return `/contact?${params.toString()}`;
  };

  return (
    <div className="min-h-screen bg-background overflow-x-clip">
      <Navbar />

      {/* Hero */}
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
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl text-balance font-extrabold tracking-tighter leading-[0.97] mb-5">
              Selected Work,{" "}
              <span className="text-muted-foreground">In Depth.</span>
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground max-w-xl leading-relaxed mb-8">
              A closer look at select projects: the challenge each client faced,
              how it was solved, and the outcomes delivered.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="#work"
                className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-7 py-3.5 text-sm font-semibold rounded-xl hover:bg-primary/90 transition-all hover:-translate-y-0.5 active:scale-[0.98]"
              >
                Read the Case Studies <ArrowRight className="w-4 h-4" />
              </a>
              <Link
                to="/projects"
                className="inline-flex items-center justify-center gap-2 border border-border text-foreground px-7 py-3.5 text-sm font-semibold rounded-xl hover:bg-secondary transition-all hover:-translate-y-0.5 active:scale-[0.98]"
              >
                All Projects
              </Link>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.7 }}
            className="grid grid-cols-2 md:grid-cols-4 mt-14 sm:mt-16 border-t border-l border-border rounded-tl-2xl"
          >
            {heroStats.map((s) => (
              <div
                key={s.label}
                className="border-r border-b border-border px-5 py-6 sm:px-7 sm:py-7"
              >
                <p className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground leading-none">
                  {s.n}
                </p>
                <p className="text-sm text-muted-foreground font-medium mt-2.5">
                  {s.label}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* At a glance */}
      <section className="mx-3 mt-4 rounded-3xl bg-secondary py-14 sm:mx-5">
        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          <h2 className="mb-6 font-display text-2xl font-extrabold text-foreground">
            At a glance
          </h2>
          <div className="grid gap-4 md:grid-cols-3">
            {caseStudies.map((cs) => (
              <button
                key={cs.slug}
                type="button"
                onClick={() => scrollToSection(cs.slug)}
                className="group flex flex-col overflow-hidden rounded-2xl bg-background text-left text-foreground transition-transform hover:-translate-y-1"
              >
                <SkeletonImage
                  src={cs.image}
                  alt=""
                  className="aspect-[16/9] w-full object-cover object-top"
                />
                <span className="flex flex-1 flex-col p-5">
                  <span className="font-display text-base font-bold">
                    {cs.client}
                  </span>
                  <span className="mt-1 flex-1 text-sm text-muted-foreground">
                    {cs.industry}
                  </span>
                  <span className="mt-4 flex items-center justify-between gap-3 text-sm font-semibold">
                    {cs.results[0].metric}: {cs.results[0].value}
                    <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1" />
                  </span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Case studies */}
      <section id="work" className="scroll-mt-20 py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          <div className="sticky top-16 z-30 -mx-5 mb-8 bg-background/90 px-5 py-3 backdrop-blur-md lg:hidden">
            <div className="flex gap-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {caseStudies.map((cs) => (
                <button
                  key={cs.slug}
                  type="button"
                  onClick={() => scrollToSection(cs.slug)}
                  className={`shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold ${activeSlug === cs.slug ? "bg-foreground text-background" : "bg-secondary text-muted-foreground"}`}
                >
                  {cs.client}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-x-10 lg:grid-cols-12">
            <aside className="hidden lg:col-span-3 lg:block">
              <div className="sticky top-28 space-y-2">
                {caseStudies.map((cs) => {
                  const active = activeSlug === cs.slug;
                  return (
                    <button
                      key={cs.slug}
                      type="button"
                      aria-current={active}
                      onClick={() => scrollToSection(cs.slug)}
                      className={`w-full rounded-2xl px-4 py-3.5 text-left transition-colors ${active ? "bg-foreground text-background" : "text-muted-foreground hover:bg-secondary"}`}
                    >
                      <span className="block text-sm font-semibold leading-snug">
                        {cs.client}
                      </span>
                      <span className="mt-1 block text-xs opacity-70">
                        {cs.industry}
                      </span>
                    </button>
                  );
                })}
                <Link
                  to="/contact"
                  className="!mt-6 flex items-center justify-center gap-2 rounded-xl border border-border px-4 py-3 text-sm font-semibold text-foreground hover:bg-secondary"
                >
                  Start a project <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </aside>

            <div className="flex flex-col gap-12 lg:col-span-9">
              {caseStudies.map((cs) => (
                <motion.article
                  key={cs.slug}
                  id={cs.slug}
                  data-slug={cs.slug}
                  ref={(el) => {
                    sectionRefs.current[cs.slug] = el;
                  }}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  className="scroll-mt-32 overflow-hidden rounded-3xl border border-border bg-card text-foreground"
                >
                  <header className={`p-6 sm:p-10 ${INK}`}>
                    <p className="text-sm font-semibold text-white/70">
                      {cs.industry}
                    </p>
                    <h2 className="mt-3 max-w-2xl text-balance font-display text-2xl font-extrabold leading-tight tracking-tight sm:text-4xl">
                      {cs.title}
                    </h2>
                    <dl className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
                      {[
                        ["Client", cs.client],
                        ["Industry", cs.industry],
                        ["Year", cs.year],
                        ["Duration", cs.duration],
                      ].map(([k, v]) => (
                        <div key={k} className="rounded-xl bg-white/10 p-4">
                          <dt className="text-xs text-white/60">{k}</dt>
                          <dd className="mt-1 text-sm font-semibold leading-snug">
                            {v}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </header>

                  <SkeletonImage
                    src={cs.image}
                    alt={`${cs.client} case study cover`}
                    className="aspect-[16/8] w-full object-cover object-top"
                  />

                  <div className="space-y-8 p-6 sm:p-10">
                    <p className="text-base leading-relaxed">{cs.summary}</p>

                    <div className="space-y-4">
                      {[
                        ["The challenge", cs.challenge],
                        ["The solution", cs.solution],
                      ].map(([label, body]) => (
                        <div
                          key={label}
                          className="grid gap-3 rounded-2xl bg-secondary p-6 sm:grid-cols-[9rem_1fr] sm:gap-6"
                        >
                          <h3 className="font-display text-base font-bold">
                            {label}
                          </h3>
                          <p className="text-[15px] leading-relaxed text-foreground/80">
                            {body}
                          </p>
                        </div>
                      ))}
                    </div>

                    <div>
                      <h3 className="mb-4 font-display text-base font-bold">
                        Results
                      </h3>
                      <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                        {cs.results.map((r) => (
                          <div
                            key={r.metric}
                            className="flex flex-col-reverse justify-end rounded-2xl border border-border p-5"
                          >
                            <dt className="mt-2 text-sm leading-snug text-muted-foreground">
                              {r.metric}
                            </dt>
                            <dd className="font-display text-2xl font-extrabold leading-tight">
                              {r.value}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    </div>

                    {cs.testimonial && (
                      <figure className={`rounded-2xl p-6 sm:p-8 ${INK}`}>
                        <Quote className="mb-4 h-6 w-6" />
                        <blockquote className="font-display text-lg font-semibold leading-snug sm:text-xl">
                          {cs.testimonial.quote}
                        </blockquote>
                        <figcaption className="mt-5 text-sm">
                          <span className="block font-bold">
                            {cs.testimonial.name}
                          </span>
                          <span className="block text-white/70">
                            {cs.testimonial.role}
                          </span>
                        </figcaption>
                      </figure>
                    )}

                    <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
                      <div>
                        <h3 className="mb-3 font-display text-base font-bold">
                          Tools and methods
                        </h3>
                        <ul className="flex flex-wrap gap-2">
                          {cs.tech.map((t) => (
                            <li
                              key={t}
                              className="rounded-full bg-secondary px-3 py-1.5 text-[13px] font-semibold"
                            >
                              {t}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <Link
                        to={getProjectUrl(cs)}
                        className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-foreground px-6 py-3 text-sm font-bold text-background hover:opacity-85"
                      >
                        Start a similar project{" "}
                        <ArrowUpRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Call to action */}
      <section
        className={`mx-3 mb-5 rounded-3xl px-5 py-20 text-center sm:mx-5 ${INK}`}
      >
        <h2 className="font-display text-balance text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
          Let's Build Something Real.
        </h2>
        <p className="mx-auto mt-3 max-w-md text-base leading-relaxed text-white/80">
          Let us discuss how we can deliver measurable impact for your business.
        </p>
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-8 py-3.5 text-sm font-bold text-neutral-950"
          >
            Start a Project <ArrowUpRight className="h-4 w-4" />
          </Link>
          <BookCallSheet
            trigger={
              <button
                type="button"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/40 px-8 py-3.5 text-sm font-bold text-white hover:bg-white/10"
              >
                <CalendarIcon className="h-4 w-4" /> Book A Call Session
              </button>
            }
          />
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default CaseStudies;
