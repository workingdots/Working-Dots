import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import grubMonkeysImg from "@/assets/grub-monkeys.jpg";
import princeOfKalasaImg from "@/assets/prince-of-kalasa.jpg";

const projects = [
  {
    name: "Grub Monkeys",
    category: "Restaurant · Web Experience",
    tag: "2026",
    url: "https://grubmonkeys.online",
    domain: "grubmonkeys.online",
    image: grubMonkeysImg,
    accent: "from-[#1a0a0a] via-[#2a0d0d] to-[#0a0a0a]",
    glow: "rgba(239,68,68,0.35)",
    description:
      "A cinematic restaurant web experience with a playful brand identity, seamless ordering flow, and immersive visuals.",
  },
  {
    name: "Prince of Kalasa",
    category: "Homestay · Web Experience",
    tag: "2026",
    url: "https://princeofkalasa.online",
    domain: "princeofkalasa.online",
    image: princeOfKalasaImg,
    accent: "from-[#0a1a0f] via-[#0d2a18] to-[#0a0a0a]",
    glow: "rgba(202,168,76,0.35)",
    description:
      "An elegant homestay web experience evoking regal hospitality, with refined typography, immersive imagery, and seamless booking flow.",
  },
];

export function Portfolio() {
  return (
    <section id="work" className="relative py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Selected work"
            align="left"
            title={<>Recent <span className="text-gradient-neon">launches.</span></>}
          />
          <a href="#contact" className="group inline-flex items-center gap-2 rounded-full glass px-5 py-2.5 text-sm font-medium transition-all hover:border-white/20">
            View archive
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
          </a>
        </div>

        <div className="mt-16 grid gap-6">
          {projects.map((p, i) => (
            <motion.a
              key={p.name}
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="group relative block overflow-hidden rounded-3xl border border-white/10 glass-strong"
            >
              <div className="grid md:grid-cols-2">
                {/* Image side */}
                <div className={`relative aspect-square overflow-hidden bg-gradient-to-br ${p.accent} md:aspect-auto md:min-h-[420px]`}>
                  <div
                    aria-hidden
                    className="absolute inset-0 opacity-60"
                    style={{
                      background: `radial-gradient(circle at 50% 50%, ${p.glow}, transparent 60%)`,
                    }}
                  />
                  <img
                    src={p.image}
                    alt={`${p.name} logo`}
                    loading="lazy"
                    width={880}
                    height={880}
                    className="relative z-10 mx-auto my-auto h-full w-full object-contain p-8 transition-transform duration-700 group-hover:scale-105 md:p-12"
                  />
                  <div className="absolute left-5 top-5 z-20 rounded-full bg-black/50 px-3 py-1 text-xs text-white ring-1 ring-white/20 backdrop-blur-md">
                    {p.tag}
                  </div>
                </div>

                {/* Content side */}
                <div className="relative flex flex-col justify-between gap-6 p-8 md:p-12">
                  <div>
                    <div className="text-xs uppercase tracking-widest text-muted-foreground">
                      {p.category}
                    </div>
                    <h3 className="mt-3 font-display text-3xl font-semibold md:text-4xl">
                      <span className="text-gradient-neon">{p.name}</span>
                    </h3>
                    <p className="mt-4 text-sm leading-relaxed text-muted-foreground md:text-base">
                      {p.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 text-sm font-medium text-[var(--neon-cyan)]">
                      <ExternalLink className="h-4 w-4" />
                      {p.domain}
                    </span>
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-primary text-primary-foreground transition-transform duration-500 group-hover:scale-110 group-hover:glow-blue">
                      <ArrowUpRight className="h-5 w-5 transition-transform group-hover:rotate-45" />
                    </div>
                  </div>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
