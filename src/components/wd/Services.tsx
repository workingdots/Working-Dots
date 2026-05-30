import { motion } from "framer-motion";
import {
  Code2, Palette, Bot, Sparkle, Megaphone, Utensils,
  MessageCircle, TrendingUp,
} from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const services = [
  { icon: Code2, title: "Website Development", text: "Cinematic, performant sites engineered with React, TanStack, and edge runtimes." },
  { icon: Palette, title: "UI / UX Design", text: "Interfaces that feel inevitable — research-led, pixel-obsessed, design-system driven." },
  { icon: Bot, title: "AI Automation", text: "Custom agents, workflows, and intelligent dashboards that 10x your team's output." },
  { icon: Sparkle, title: "Branding", text: "Identity systems, logos, and visual language that make you instantly recognizable." },
  { icon: Megaphone, title: "Social Media Design", text: "Scroll-stopping content systems and templates that compound your reach." },
  { icon: Utensils, title: "Restaurant & Café Suites", text: "Digital menus, ordering, reservations, loyalty — fully branded, fully managed." },
  { icon: MessageCircle, title: "WhatsApp Ordering Systems", text: "Conversational commerce that converts — no app downloads, no friction." },
  { icon: TrendingUp, title: "SEO & Growth", text: "Technical SEO, content strategy, analytics — engineered for compounding traffic." },
];

export function Services() {
  return (
    <section id="services" className="relative py-32">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 grid-bg [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_70%)]"
      />
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="What we do"
          title={<>A full-stack studio for <span className="text-gradient-neon">modern brands.</span></>}
          description="From the first sketch to the last deploy — we own the entire digital surface of your business."
        />

        <div className="mt-20 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: (i % 4) * 0.08 }}
              className="group relative overflow-hidden rounded-2xl glass p-6 transition-all duration-500 hover:-translate-y-2 hover:border-[var(--neon-blue)]/40 hover:shadow-[0_20px_60px_-15px_var(--neon-blue)]"
            >
              <div className="absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100" style={{ background: "radial-gradient(circle at top right, oklch(0.7 0.22 260 / 0.25), transparent 60%)" }} />

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-primary/20 ring-1 ring-white/10 transition-all group-hover:bg-gradient-primary group-hover:glow-blue">
                <s.icon className="h-5 w-5 text-foreground" />
              </div>

              <h3 className="mt-6 font-display text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.text}</p>

              <div className="mt-6 inline-flex items-center gap-1 text-xs font-medium text-[var(--neon-cyan)] opacity-0 transition-opacity group-hover:opacity-100">
                Learn more →
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
