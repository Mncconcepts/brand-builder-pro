import { readFileSync, writeFileSync } from "node:fs";

const file = process.argv[2] ?? "src/pages/Services.tsx";
const raw = readFileSync(file, "utf8");
let s = raw.replace(/\r\n/g, "\n");
const find = (t) => {
  const i = s.indexOf(t);
  if (i < 0) throw new Error(`Could not find "${t}". Nothing changed.`);
  return i;
};
const swap = (a, b, text) => { const i = find(a), j = find(b); s = s.slice(0, i) + text + s.slice(j); };

const helpers = String.raw`function Head({ title, text }: { title: string; text?: string }) {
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

`;

const body = String.raw`{/* ═══════════ TECHNOLOGY MARQUEE ═══════════ */}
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
                <p className="mt-3 text-base leading-5 text-muted-foreground">{item.a}</p>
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

      `;

const start = s.lastIndexOf("{/*", find(" TECHNOLOGY MARQUEE "));
s = s.slice(0, start) + body + s.slice(find("<Footer />"));
swap("function SectionHeader", "function Marquee", helpers);
swap("function FaqItem", "/* ═════════════ Page", "");
s = s.replace("  const [openFaq, setOpenFaq] = useState<number | null>(0);\n\n", "")
  .replace("  AnimatePresence,\n", "").replace("  Minus,\n", "")
  // overflow-x-hidden stops position: sticky from working
  .replace("min-h-screen overflow-x-hidden", "min-h-screen overflow-x-clip");

writeFileSync(file + ".backup", raw);
writeFileSync(file, s);
console.log(`Updated ${file}. Original saved as ${file}.backup`);