import { readFileSync, writeFileSync, existsSync } from "node:fs";

const file = process.argv[2] ?? "src/pages/Index.tsx";
const raw = readFileSync(file, "utf8");
let s = raw.replace(/\r\n/g, "\n");
if (s.includes("@/components/HomeSections")) {
  console.log("Already updated. Nothing changed.");
  process.exit(0);
}

const find = (text) => {
  const i = s.indexOf(text);
  if (i < 0) throw new Error(`Could not find "${text}". Nothing changed.`);
  return i;
};
const commentStart = (label) => s.lastIndexOf("{/*", find(label));
const swap = (from, to) => { find(from); s = s.replace(from, () => to); };

const body = `<CompanyAndServices services={featuredServices} tiers={scopeTiers} onBook={openServiceModal} />
      <ProcessAndWork />
      <Training courses={courses} onDetails={openCourseModal} onChat={(i) => handleCourseWhatsApp(courses[i])} />

      <section className="pb-20 sm:pb-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          <Heading title="What our clients say." text="Founders and teams who trusted us with their product." />
          <TestimonialsCarousel items={testimonials} />
        </div>
      </section>
      <Faq />

      `;

const start = commentStart(" SERVICES ═");
const end = commentStart(" FINAL CTA ═");
s = s.slice(0, start) + body + s.slice(end);

swap("min-h-screen overflow-x-hidden", "min-h-screen overflow-x-clip");
swap('relative overflow-hidden bg-foreground py-20 text-background sm:py-28">',
  'relative mx-3 mb-5 overflow-hidden rounded-3xl bg-foreground py-20 text-background sm:mx-5 sm:py-28">');
swap('import BookCallSheet from "@/components/BookCallSheet";',
  'import BookCallSheet from "@/components/BookCallSheet";\nimport { CompanyAndServices, ProcessAndWork, Training, Faq, Heading } from "@/components/HomeSections";');

// remove code the old sections used
const cut = (a, b) => { const i = find(a), j = find(b); s = s.slice(0, i) + s.slice(j); };
cut("function SectionHeader", "function Modal(");
cut("/* Count-up stats */", "/* ═════════════ Data");
cut("const stats = [", "const trustedAvatars");
cut("const processSteps", "const testimonials");
for (const line of [
  "  const statsRef = useRef<HTMLDivElement>(null);\n",
  '  const statsInView = useInView(statsRef, { once: true, margin: "-80px" });\n',
  "  const [heroProject, ...otherProjects] = featuredProjects;\n",
  "  useInView,\n", "  Users,\n", "  Award,\n",
]) s = s.replace(line, "");
s = s.replace("import { useRef, useEffect, useState }", "import { useEffect, useState }");

writeFileSync(file + ".backup", raw);
writeFileSync(file, s);
console.log(`Updated ${file}. Original saved as ${file}.backup`);