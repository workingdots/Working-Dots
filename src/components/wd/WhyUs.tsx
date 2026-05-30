import { motion } from "framer-motion";
import { Zap, Smartphone, Layers, Target, Cpu, Lightbulb, Award } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const items = [
  { icon: Lightbulb, title: "Innovative Design", text: "Award-worthy interfaces, never templates." },
  { icon: Zap, title: "Lightning Performance", text: "Sub-second loads on every device, every region." },
  { icon: Smartphone, title: "Mobile-First", text: "Engineered for thumbs before pixels." },
  { icon: Award, title: "Premium Branding", text: "Identity systems that command attention." },
  { icon: Target, title: "Conversion-Focused", text: "Every pixel earns its place in your funnel." },
  { icon: Cpu, title: "Modern Stack", text: "Edge, AI, and TypeScript — the best of modern tech." },
  { icon: Layers, title: "Creative Problem Solving", text: "We design solutions, not just screens." },
];

export function WhyUs() {
  return (
    <section className="relative py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Why WORKING DOTS"
          title={<>We don't make sites.<br /><span className="text-gradient-neon">We engineer momentum.</span></>}
        />

        <div className="mt-20 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {items.map((it, i) => (
            <motion.div
              key={it.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.05 }}
              className={`group relative overflow-hidden rounded-2xl glass p-8 transition-all hover:bg-white/[0.04] ${
                i === 0 ? "lg:col-span-2 lg:row-span-2" : ""
              }`}
            >
              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gradient-primary opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-30" />
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-[var(--neon-cyan)]">
                  <it.icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className={`font-display font-semibold ${i === 0 ? "text-3xl" : "text-lg"}`}>
                    {it.title}
                  </h3>
                  <p className={`mt-2 text-muted-foreground ${i === 0 ? "text-base max-w-md" : "text-sm"}`}>
                    {it.text}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
