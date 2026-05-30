import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";

const timeline = [
  { year: "01", title: "Studio born", text: "Founded by designers + engineers obsessed with cinematic web craft." },
  { year: "02", title: "AI-native shift", text: "Built a proprietary automation stack to ship 3x faster than agencies." },
  { year: "03", title: "Global clients", text: "Partnered with brands across 14 countries — from startups to enterprise." },
  { year: "04", title: "Now", text: "A boutique team engineering the next generation of digital identity." },
];

export function About() {
  return (
    <section id="about" className="relative py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="About the studio"
          title={<>We're a <span className="text-gradient-neon">creative tech</span> collective<br />for ambitious founders.</>}
          description="WORKING DOTS is a small, senior team of designers, engineers, and strategists building digital products that feel inevitable."
        />

        <div className="mt-20 grid gap-10 lg:grid-cols-[1fr,1.2fr]">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="relative overflow-hidden rounded-3xl glass-strong p-10"
          >
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[var(--neon-purple)]/20 blur-3xl" />
            <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-[var(--neon-blue)]/20 blur-3xl" />
            <div className="relative">
              <div className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">
                / mission
              </div>
              <p className="mt-6 font-display text-2xl leading-snug text-foreground md:text-3xl">
                We turn ambitious ideas into <span className="text-gradient-neon">cinematic digital products</span> — fast, intelligent, and unforgettable.
              </p>
              <div className="mt-10 grid grid-cols-2 gap-6 border-t border-white/10 pt-8">
                <div>
                  <div className="font-display text-3xl text-gradient-neon">100%</div>
                  <div className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">In-house team</div>
                </div>
                <div>
                  <div className="font-display text-3xl text-gradient-neon">48h</div>
                  <div className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">First prototype</div>
                </div>
              </div>
            </div>
          </motion.div>

          <ol className="relative space-y-6 pl-8">
            <span className="absolute left-3 top-2 h-[calc(100%-1rem)] w-px bg-gradient-to-b from-[var(--neon-blue)] via-[var(--neon-purple)] to-transparent" />
            {timeline.map((t, i) => (
              <motion.li
                key={t.year}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: i * 0.1 }}
                className="relative"
              >
                <span className="absolute -left-[1.4rem] top-2 h-3 w-3 rounded-full bg-gradient-primary shadow-[0_0_15px_var(--neon-blue)]" />
                <div className="rounded-2xl glass p-6 transition-all hover:border-white/20 hover:bg-white/[0.04]">
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-xs text-muted-foreground">{t.year}</span>
                    <h3 className="font-display text-xl font-medium">{t.title}</h3>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">{t.text}</p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
