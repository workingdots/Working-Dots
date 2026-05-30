import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";

const steps = [
  { n: "01", title: "Discover", text: "Workshops, audits, and strategy — we map the terrain before we build." },
  { n: "02", title: "Design", text: "Cinematic concepts, motion studies, and pixel-perfect systems." },
  { n: "03", title: "Develop", text: "Production code, animations, and integrations engineered to scale." },
  { n: "04", title: "Launch", text: "Hardened deploys, analytics, SEO, and a launch playbook." },
  { n: "05", title: "Grow", text: "Iteration sprints, A/B testing, and AI-driven optimization." },
];

export function Process() {
  return (
    <section id="process" className="relative py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Our process"
          title={<>From <span className="text-gradient-neon">first call</span> to compounding growth.</>}
        />

        <div className="relative mt-20">
          {/* connecting line desktop */}
          <span className="absolute left-0 right-0 top-7 hidden h-px bg-gradient-to-r from-transparent via-[var(--neon-blue)] to-transparent md:block" />

          <div className="grid gap-8 md:grid-cols-5">
            {steps.map((s, i) => (
              <motion.div
                key={s.n}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.12 }}
                className="relative text-center"
              >
                <div className="relative mx-auto flex h-14 w-14 items-center justify-center">
                  <span className="absolute inset-0 rounded-full bg-gradient-primary opacity-20 blur-xl" />
                  <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-background ring-2 ring-[var(--neon-blue)]/40">
                    <span className="font-mono text-sm text-[var(--neon-cyan)]">{s.n}</span>
                  </span>
                </div>
                <h3 className="mt-6 font-display text-xl font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
