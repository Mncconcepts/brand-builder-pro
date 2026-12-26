import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight, Star } from "lucide-react";

const BTN =
  "inline-flex items-center justify-center gap-2 rounded-xl px-7 py-3.5 text-sm font-semibold transition-all hover:-translate-y-0.5";

export default function HeroSection({
  gallery,
  avatars,
}: {
  gallery: ReactNode;
  avatars: { src: string; name: string }[];
}) {
  return (
    <section className="relative isolate overflow-hidden border-b border-border pt-28 pb-16 lg:pt-32 lg:pb-20">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,hsl(var(--border))_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border))_1px,transparent_1px)] bg-[size:80px_80px] opacity-40 [mask-image:linear-gradient(to_bottom,black_30%,transparent_95%)]" />

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="flex flex-col items-center text-center lg:items-start lg:text-left"
        >
          <p className="mb-6 rounded-full border border-border bg-card px-4 py-1.5 text-sm font-medium text-foreground">
            Design and development company
          </p>
          <h1 className="font-display text-balance text-5xl font-black leading-[1.08] tracking-tighter text-foreground sm:text-6xl">
          We create digital products that work for your business.
          </h1>
          <p className="mt-6 max-w-md text-lg leading-6 text-muted-foreground">
            We handle strategy, design, development and launch, so you get a
            fast, reliable product your customers enjoy using.
          </p>

          <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Link
              to="/contact"
              className={`${BTN} bg-foreground text-background`}
            >
              Start a project <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              to="/projects"
              className={`${BTN} border border-border text-foreground hover:bg-secondary`}
            >
              View projects
            </Link>
          </div>

          <div className="mt-10 flex w-full max-w-md items-center justify-center gap-4 border-t border-border pt-6 lg:justify-start">
            <div className="flex -space-x-3">
              {avatars.map((a) => (
                <img
                  key={a.src}
                  src={a.src}
                  alt={a.name}
                  className="h-10 w-10 rounded-full border-2 border-background object-cover"
                />
              ))}
            </div>
            <div className="text-left">
              <div className="mb-1 flex gap-0.5">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star
                    key={i}
                    className="h-3.5 w-3.5 fill-foreground text-foreground"
                  />
                ))}
              </div>
              <p className="text-sm text-muted-foreground">
                Trusted by{" "}
                <span className="font-semibold text-foreground">
                  30+ clients
                </span>
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="hidden lg:block"
        >
          {gallery}
        </motion.div>
      </div>
    </section>
  );
}
