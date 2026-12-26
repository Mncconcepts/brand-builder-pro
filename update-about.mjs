import { readFileSync, writeFileSync } from "node:fs";

const file = process.argv[2] ?? "src/pages/About.tsx";
const raw = readFileSync(file, "utf8");
let s = raw.replace(/\r\n/g, "\n");
const find = (t) => {
  const i = s.indexOf(t);
  if (i < 0) throw new Error(`Could not find "${t}". Nothing changed.`);
  return i;
};

const body = String.raw`{/* ═══════════ CLIENT MARQUEE ═══════════ */}
      <section aria-label="Companies we've worked with" className="mx-3 mt-4 rounded-3xl bg-secondary py-8 sm:mx-5">
        <p className="mb-5 text-center text-sm font-semibold leading-5 text-muted-foreground">Trusted by growing teams and brands</p>
        <Marquee items={trustedBy} />
      </section>

      {/* ═══════════ WHO WE ARE ═══════════ */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <Head title="Who we are." />
            <div className="space-y-4 text-base leading-5 text-muted-foreground sm:text-lg sm:leading-5">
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
                  <p className="mt-3 text-base leading-5 opacity-75">{p.description}</p>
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
                  <p className="mt-2 max-w-md text-base leading-5 text-muted-foreground">{o.description}</p>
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
                    <p className="text-sm font-semibold leading-5 text-muted-foreground">{e.sector} · {e.region} · {e.status}</p>
                    <h3 className="mt-3 font-display text-2xl font-black text-foreground">{e.client}</h3>
                  </div>
                  <div>
                    <p className="text-base leading-5 text-muted-foreground">{e.description}</p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {e.scope.map((x) => <span key={x} className="rounded-full bg-secondary px-3 py-1.5 text-sm font-medium leading-5 text-foreground">{x}</span>)}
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
                  <p className="mt-2 text-base leading-5 text-muted-foreground">{a.description}</p>
                  <ul className="mt-6 space-y-3">
                    {a.tags.map((t) => <li key={t} className="flex items-center gap-2 text-sm font-medium leading-5"><CheckCircle2 className="h-4 w-4" strokeWidth={1.5} />{t}</li>)}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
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
                <p className="mt-2 text-sm leading-5 text-muted-foreground">{g.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {g.skills.map((x) => <span key={x} className="rounded-lg bg-secondary px-2.5 py-1 text-sm leading-5">{x}</span>)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ CTA ═══════════ */}
      <section className="mx-3 mb-5 rounded-3xl bg-foreground px-5 py-20 text-center text-background sm:mx-5">
        <h2 className="font-display text-balance text-4xl font-black tracking-tight sm:text-5xl">Let's talk about your product.</h2>
        <p className="mx-auto mt-4 max-w-lg text-base leading-5 opacity-75">Tell us what you are building. We reply within 24 hours with a clear next step.</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link to="/contact" className="inline-flex items-center justify-center gap-2 rounded-xl bg-background px-8 py-3.5 text-sm font-bold text-foreground">Get in touch <ArrowUpRight className="h-4 w-4" /></Link>
          <BookCallSheet trigger={<button type="button" className="inline-flex items-center justify-center gap-2 rounded-xl border border-background/40 px-8 py-3.5 text-sm font-bold"><CalendarIcon className="h-4 w-4" /> Book a call</button>} />
          <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-xl border border-background/40 px-8 py-3.5 text-sm font-bold"><LinkedInIcon className="h-4 w-4" /> LinkedIn</a>
        </div>
      </section>

      `;

const head = `function Head({ title, text }: { title: string; text?: string }) {
  return (
    <div className="mb-10 max-w-2xl">
      <h2 className="font-display text-balance text-4xl font-black leading-tight tracking-tight sm:text-5xl">{title}</h2>
      {text && <p className="mt-4 text-base leading-5 opacity-70 sm:text-lg sm:leading-5">{text}</p>}
    </div>
  );
}

`;

const start = s.lastIndexOf("{/*", find(" CLIENT MARQUEE "));
const end = find("<Footer />");
s = s.slice(0, start) + body + s.slice(end);
const a = find("function SectionHeader"), b = find("function Marquee");
s = s.slice(0, a) + head + s.slice(b);
s = s.replace("  Globe2,\n", "").replace("SUPERSONIC DYAMIC", "SUPERSONIC DYNAMIC");

writeFileSync(file + ".backup", raw);
writeFileSync(file, s);
console.log(`Updated ${file}. Original saved as ${file}.backup`);