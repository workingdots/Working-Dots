import { motion, type Variants } from "framer-motion";
import { ArrowUpRight, Play, Sparkles } from "lucide-react";

const reveal: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
  }),
};

export function Hero() {
  return (
    <section id="top" className="relative isolate min-h-screen overflow-hidden pt-32">
      {/* glow orbs */}
      <div
        aria-hidden
        className="absolute left-1/2 top-1/3 -z-10 h-[600px] w-[600px] -translate-x-1/2 rounded-full opacity-60 animate-glow-pulse"
        style={{ background: "var(--gradient-glow)" }}
      />
      <div
        aria-hidden
        className="absolute right-[-100px] top-1/4 -z-10 h-[400px] w-[400px] rounded-full opacity-40 animate-float"
        style={{
          background:
            "radial-gradient(circle, oklch(0.65 0.27 305 / 0.6), transparent 70%)",
        }}
      />

      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          variants={reveal}
          initial="hidden"
          animate="show"
          custom={0}
          className="mx-auto flex max-w-fit items-center gap-2 rounded-full glass px-4 py-1.5 text-xs uppercase tracking-[0.25em] text-muted-foreground"
        >
          <Sparkles className="h-3.5 w-3.5 text-[var(--neon-cyan)]" />
          A creative tech studio · est. 2026
        </motion.div>

        <motion.h1
          variants={reveal}
          initial="hidden"
          animate="show"
          custom={1}
          className="mx-auto mt-8 max-w-5xl text-center font-display text-5xl font-semibold leading-[1.02] tracking-tight md:text-7xl lg:text-[5.5rem]"
        >
          Building digital experiences{" "}
          <span className="text-gradient-neon">that make brands</span>{" "}
          impossible to ignore.
        </motion.h1>

        <motion.p
          variants={reveal}
          initial="hidden"
          animate="show"
          custom={2}
          className="mx-auto mt-8 max-w-2xl text-center text-base text-muted-foreground md:text-lg"
        >
          Websites · Branding · Automation · Creative technology. We engineer
          cinematic interfaces and intelligent systems for ambitious brands.
        </motion.p>

        <motion.div
          variants={reveal}
          initial="hidden"
          animate="show"
          custom={3}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <a
            href="#contact"
            className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-primary px-7 py-3.5 text-sm font-medium text-primary-foreground transition-all hover:scale-[1.03] hover:glow-blue"
          >
            <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            Start your project
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
          </a>
          <a
            href="#work"
            className="group inline-flex items-center gap-2 rounded-full glass px-7 py-3.5 text-sm font-medium text-foreground transition-all hover:border-white/20 hover:bg-white/5"
          >
            <Play className="h-4 w-4 text-[var(--neon-cyan)]" />
            View our work
          </a>
        </motion.div>

        {/* stats strip */}
        <motion.div
          variants={reveal}
          initial="hidden"
          animate="show"
          custom={4}
          className="mx-auto mt-24 grid max-w-4xl grid-cols-2 gap-px overflow-hidden rounded-2xl glass-strong md:grid-cols-4"
        >
          {[
            ["10", "Projects shipped"],
            ["3", "Global clients"],
            ["4.9", "Avg. rating"],
            ["12x", "Avg. ROI lift"],
          ].map(([v, l]) => (
            <div key={l} className="bg-background/30 p-6 text-center">
              <div className="font-display text-3xl font-semibold text-gradient-neon">
                {v}
              </div>
              <div className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">
                {l}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
