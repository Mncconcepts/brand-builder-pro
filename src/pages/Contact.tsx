import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import {
  Calendar as CalendarIcon,
  Mail,
  Phone,
  MapPin,
  Clock,
  ArrowUpRight,
  Send,
  CheckCircle2,
  MessageCircle,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BookCallSheet from "@/components/BookCallSheet";
import { toast } from "sonner";
import { useForm, ValidationError } from "@formspree/react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "What is your typical project timeline?",
    a: "Most projects take between 2-8 weeks depending on scope. We'll provide a detailed timeline during our initial consultation.",
  },
  {
    q: "Do you work with international clients?",
    a: "Absolutely. We work with clients worldwide and we are comfortable with remote collaboration across time zones.",
  },
  {
    q: "What technologies do you specialize in?",
    a: "Primarily React, Nextjs, TypeScript, Node.js, Tailwind and modern CSS frameworks. We also work with Figma for design and various backend technologies.",
  },
  {
    q: "Do you offer ongoing maintenance?",
    a: "Yes, We offer maintenance packages to keep your project updated, secure, and running smoothly after launch.",
  },
];

const socials = [
  { name: "GitHub", url: "https://github.com/Mncconcepts" },
  { name: "LinkedIn", url: "https://www.linkedin.com/company/mncconcepts" },
  { name: "Facebook", url: "https://facebook.com/miracle.nweze.524" },
];

const channels = [
  {
    icon: Mail,
    label: "Email us",
    value: "clintonnweze111@gmail.com",
    href: "mailto:clintonnweze111@gmail.com",
  },
  {
    icon: Phone,
    label: "Call us",
    value: "+234 902 049 5756",
    href: "tel:+2349020495756",
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "Chat with us directly",
    href: "https://wa.me/2349020495756",
  },
];

const highlights = [
  { icon: Clock, text: "We reply within 24 hours" },
  { icon: MapPin, text: "Remote · Worldwide" },
  { icon: CheckCircle2, text: "Currently accepting new projects" },
];

const nextSteps = [
  ["We review your message", "We read your goals and prepare questions."],
  ["We reply within 24 hours", "You get a clear next step by email."],
  ["We plan together", "We agree scope and timeline before work begins."],
];

const budgets = [
  "$500 - $2,500",
  "$2,500 - $5,000",
  "$5,000 - $10,000",
  "$10,000+",
];

const inputClass =
  "w-full rounded-xl border border-transparent bg-secondary px-4 py-3 text-base text-foreground placeholder:text-muted-foreground transition-colors focus:border-foreground focus:bg-background focus:outline-none";
const labelClass = "block text-sm font-semibold text-foreground";
const INK =
  "bg-neutral-950 text-white bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.16),transparent_60%)] dark:border dark:border-white/10";

type FormProps = {
  service: string;
  subject: string;
  message: string;
  onReset: () => void;
};

/* Remounted after each send, so Formspree starts fresh */
function ContactForm({ service, subject, message, onReset }: FormProps) {
  const [state, handleSubmit] = useForm("xqewyonl");

  useEffect(() => {
    if (state.submitting)
      toast.loading("Sending your message...", { id: "contact-form" });
    if (state.succeeded)
      toast.success("Message sent successfully!", { id: "contact-form" });
    if (state.errors)
      toast.error("Failed to send message. Please try again.", {
        id: "contact-form",
      });
  }, [state.submitting, state.succeeded, state.errors]);

  if (state.succeeded) {
    return (
      <div
        role="status"
        className="flex min-h-[460px] flex-col items-center justify-center text-center"
      >
        <CheckCircle2 className="h-12 w-12 text-foreground" strokeWidth={1.5} />
        <h3 className="mt-5 font-display text-2xl font-bold text-foreground">
          Message sent successfully
        </h3>
        <p className="mt-3 max-w-sm text-base leading-5 text-muted-foreground">
          Thank you for reaching out. We will get back to you within 24 hours.
        </p>
        <button
          type="button"
          onClick={onReset}
          className="mt-6 rounded-xl bg-secondary px-5 py-3 text-sm font-semibold text-foreground"
        >
          Send another message
        </button>
      </div>
    );
  }

  const required = <span aria-hidden>*</span>;

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {service && (
        <input type="hidden" name="service_context" value={service} />
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <label htmlFor="name" className={labelClass}>
            Your name {required}
          </label>
          <input
            id="name"
            name="name"
            required
            autoComplete="name"
            placeholder="John Doe"
            className={inputClass}
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="email" className={labelClass}>
            Email address {required}
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="john@example.com"
            className={inputClass}
          />
          <ValidationError
            prefix="Email"
            field="email"
            errors={state.errors}
            className="text-sm text-destructive"
          />
        </div>
      </div>

      <div className="space-y-2">
        <label htmlFor="subject" className={labelClass}>
          Subject {required}
        </label>
        <input
          id="subject"
          name="subject"
          required
          defaultValue={subject}
          placeholder="What is this regarding?"
          className={inputClass}
        />
      </div>

      <fieldset>
        <legend className={`${labelClass} mb-2`}>
          Budget range{" "}
          <span className="font-normal text-muted-foreground">(optional)</span>
        </legend>
        <div className="grid grid-cols-2 gap-2">
          {budgets.map((b) => (
            <label key={b} className="cursor-pointer">
              <input
                type="radio"
                name="budget"
                value={b}
                className="peer sr-only"
              />
              <span className="block rounded-xl border border-border px-3 py-3 text-center text-sm font-semibold text-foreground transition-colors peer-checked:border-foreground peer-checked:bg-foreground peer-checked:text-background peer-focus-visible:ring-2 peer-focus-visible:ring-ring">
                {b}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="space-y-2">
        <label htmlFor="message" className={labelClass}>
          Message {required}
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={6}
          defaultValue={message}
          placeholder="Tell us about your project, goals and timeline..."
          className={`${inputClass} resize-none`}
        />
        <ValidationError
          prefix="Message"
          field="message"
          errors={state.errors}
          className="text-sm text-destructive"
        />
      </div>

      <button
        type="submit"
        disabled={state.submitting}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-foreground py-3.5 text-sm font-semibold text-background transition-opacity hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-50"
      >
        <Send className="h-4 w-4" />
        {state.submitting ? "Sending message..." : "Send message"}
      </button>
    </form>
  );
}

const Contact = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [formVersion, setFormVersion] = useState(0);

  const service = searchParams.get("service") ?? "";
  const scope = searchParams.get("scope") ?? "";
  const timeline = searchParams.get("timeline") ?? "";
  const notes = searchParams.get("notes") ?? "";

  const subject = service ? `${service} — new inquiry` : "";
  const message = service
    ? [
        `Service: ${service}`,
        scope ? `Scope: ${scope}${timeline ? ` (${timeline})` : ""}` : null,
        notes ? `\nNotes:\n${notes}` : null,
      ]
        .filter(Boolean)
        .join("\n")
    : "";

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="relative isolate overflow-hidden pt-28 pb-14 sm:pt-36 lg:pb-20">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -top-40 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-primary/1 blur-[130px]" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border))_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border))_1px,transparent_1px)] bg-[size:80px_80px] opacity-50 [mask-image:linear-gradient(to_bottom,black_30%,transparent_95%)]" />
          <div className="absolute inset-y-0 left-1/2 w-full max-w-6xl -translate-x-1/2 border-x border-border/70" />
          <div className="absolute inset-x-0 bottom-0 h-px bg-border" />
        </div>
        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70 motion-reduce:animate-none" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span className="text-xs font-semibold uppercase tracking-wider text-foreground">
                Contact
              </span>
            </div>
            <h1 className="font-display mb-5 max-w-3xl text-balance text-4xl font-extrabold leading-[1.08] tracking-tight text-foreground sm:text-6xl lg:text-7xl">
              Get in Touch. Let's Talk About Your Project.
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Have a project in mind or want to discuss a potential
              collaboration? We would love to hear from you. Fill out the form
              below or reach out directly.
            </p>
            <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
              {highlights.map(({ icon: Icon, text }) => (
                <li
                  key={text}
                  className="flex items-center gap-2 text-sm font-medium text-foreground/80"
                >
                  <Icon className="h-4 w-4 text-primary" />
                  {text}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      {/* Quick channels */}
      <section
        aria-label="Contact channels"
        className="mx-auto grid max-w-6xl gap-4 px-5 pt-12 sm:px-6 md:grid-cols-3"
      >
        {channels.map(({ icon: Icon, label, value, href }) => (
          <a
            key={label}
            href={href}
            {...(href.startsWith("http")
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
            className="group rounded-2xl bg-secondary p-6 transition-transform hover:-translate-y-1"
          >
            <div className="flex items-center justify-between text-foreground">
              <Icon className="h-5 w-5" strokeWidth={1.5} />
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </div>
            <p className="mt-6 text-sm text-muted-foreground">{label}</p>
            <p className="mt-1 break-words text-base font-semibold text-foreground">
              {value}
            </p>
          </a>
        ))}
      </section>

      {/* Form and company panel */}
      <section className="mx-auto grid max-w-6xl items-start gap-4 px-5 py-4 sm:px-6 lg:grid-cols-[1.5fr_1fr]">
        <div className="rounded-3xl border border-border bg-card p-6 sm:p-10">
          <h2 className="font-display text-2xl font-bold tracking-tight text-foreground">
            Send us a message
          </h2>
          <p className="mb-8 mt-2 text-sm text-muted-foreground">
            Fields marked with * are required.
          </p>

          {service && (
            <div className="mb-6 flex items-start justify-between gap-3 rounded-xl bg-secondary p-4">
              <div>
                <p className="text-sm font-semibold text-foreground">
                  Picking up your {service} request
                </p>
                <p className="mt-1 text-sm leading-5 text-muted-foreground">
                  {[scope && `${scope} scope`, timeline]
                    .filter(Boolean)
                    .join(" · ")}{" "}
                  We've pre-filled the details below.
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate("/contact", { replace: true })}
                className="text-sm font-semibold text-foreground underline underline-offset-4"
              >
                Clear
              </button>
            </div>
          )}

          <ContactForm
            key={`${searchParams.toString()}-${formVersion}`}
            service={service}
            subject={subject}
            message={message}
            onReset={() => setFormVersion((v) => v + 1)}
          />
        </div>

        <aside className={`rounded-3xl p-6 sm:p-8 ${INK}`}>
          <h2 className="font-display text-xl font-bold">What happens next</h2>
          <ol className="mt-6 space-y-3">
            {nextSteps.map(([title, text], i) => (
              <li key={title} className="flex gap-4 rounded-2xl bg-white/5 p-4">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-sm font-bold text-neutral-950">
                  {i + 1}
                </span>
                <div>
                  <p className="text-base font-semibold">{title}</p>
                  <p className="mt-1 text-sm leading-5 text-white/70">{text}</p>
                </div>
              </li>
            ))}
          </ol>

          <p className="mt-8 mb-3 text-sm leading-5 text-white/70">
            Prefer to talk it through?
          </p>
          <BookCallSheet
            trigger={
              <button
                type="button"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-neutral-950"
              >
                <CalendarIcon className="h-4 w-4" /> Book a call session
              </button>
            }
          />

          <p className="mt-8 mb-3 text-sm text-white/70">Follow us</p>
          <div className="flex flex-wrap gap-2">
            {socials.map((s) => (
              <a
                key={s.name}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-3.5 py-2 text-sm font-semibold hover:bg-white/20"
              >
                {s.name}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            ))}
          </div>
        </aside>
      </section>

      {/* FAQ */}
      <section className="mx-3 my-16 rounded-3xl bg-secondary py-16 sm:mx-5 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-6 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          <div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Frequently asked questions
            </h2>
            <p className="mt-3 max-w-sm text-base leading-5 text-muted-foreground">
              Everything you need to know about working together and project
              delivery.
            </p>
          </div>
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq) => (
              <AccordionItem
                key={faq.q}
                value={faq.q}
                className="rounded-2xl border-0 bg-background px-5"
              >
                <AccordionTrigger className="py-5 text-left text-base font-semibold text-foreground hover:no-underline">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-sm leading-5 text-muted-foreground">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;
