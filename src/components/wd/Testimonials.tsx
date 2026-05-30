import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Quote, Star } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const dur = 1800;
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min((t - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(to * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to]);

  return <span ref={ref}>{val.toLocaleString()}{suffix}</span>;
}


const grubMonkeyTestimonial = {
  quote: "WORKING DOTS completely transformed our digital presence. Their attention to detail and seamless execution delivered a platform that not only looks stunning but also drives real results for our business. Truly world-class work!",
  name: "Grub Monkeys",
  role: "grubmonkeys.online",
};

export function Testimonials() {
  return (
    <section className="relative py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Client experience"
          title={<>Numbers that <span className="text-gradient-neon">earn trust.</span></>}
        />

        <div className="mt-16 grid grid-cols-2 gap-4 md:grid-cols-4">
          {[
            { v: 10, s: "+", l: "Projects" },
            { v: 3, s: "", l: "Countries" },
            { v: 99, s: "%", l: "Retention" },
            { v: 12, s: "x", l: "Avg ROI" },
          ].map((s) => (
            <div key={s.l} className="rounded-2xl glass p-8 text-center">
              <div className="font-display text-4xl font-semibold text-gradient-neon md:text-5xl">
                <Counter to={s.v} suffix={s.s} />
              </div>
              <div className="mt-2 text-xs uppercase tracking-widest text-muted-foreground">{s.l}</div>
            </div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto mt-20 max-w-3xl"
        >
          {/* glow halo */}
          <div
            aria-hidden
            className="absolute inset-0 -z-10 rounded-3xl opacity-60 blur-3xl"
            style={{ background: "var(--gradient-glow)" }}
          />

          <div className="relative overflow-hidden rounded-3xl glass-strong p-8 md:p-12">
            <Quote className="absolute right-8 top-8 h-16 w-16 text-[var(--neon-blue)]/20" />

            <div className="flex items-center gap-0.5 text-[var(--neon-cyan)]">
              {Array.from({ length: 5 }).map((_, k) => (
                <motion.span
                  key={k}
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.2 + k * 0.08 }}
                >
                  <Star className="h-5 w-5 fill-current" />
                </motion.span>
              ))}
              <span className="ml-2 text-sm font-medium text-[var(--neon-cyan)]">5.0</span>
            </div>

            <p className="mt-6 font-display text-xl leading-snug md:text-2xl">
              "{grubMonkeyTestimonial.quote}"
            </p>

            <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-6">
              <div>
                <div className="font-display text-lg font-semibold text-gradient-neon">
                  {grubMonkeyTestimonial.name}
                </div>
                <a
                  href="https://grubmonkeys.online"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-muted-foreground transition-colors hover:text-[var(--neon-cyan)]"
                >
                  {grubMonkeyTestimonial.role}
                </a>
              </div>
              <div className="hidden text-xs uppercase tracking-widest text-muted-foreground sm:block">
                Featured client
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
