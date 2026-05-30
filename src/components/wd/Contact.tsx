import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Mail, MessageCircle, MapPin } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    const text = `Hi WORKING DOTS!\n\nName: ${form.name}\nEmail: ${form.email}\n\n${form.message}`;
    window.open(`https://wa.me/916363657381?text=${encodeURIComponent(text)}`, "_blank");
    setSent(true);
  };

  return (
    <section id="contact" className="relative py-32">
      <div
        aria-hidden
        className="absolute left-1/2 top-1/2 -z-10 h-[500px] w-[700px] -translate-x-1/2 -translate-y-1/2 opacity-50 animate-glow-pulse"
        style={{ background: "var(--gradient-glow)" }}
      />
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Let's build"
          title={
            <>
              Got an ambitious idea? <span className="text-gradient-neon">Let's talk.</span>
            </>
          }
          description="Tell us a little about your project. We respond within 24 hours."
        />

        <div className="mt-16 grid gap-6 lg:grid-cols-[1.3fr,1fr]">
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative overflow-hidden rounded-3xl glass-strong p-8 md:p-10"
          >
            <div className="space-y-5">
              <Field
                label="Your name"
                value={form.name}
                onChange={(v) => setForm({ ...form, name: v })}
                placeholder="John Doe"
              />
              <Field
                label="Email"
                type="email"
                value={form.email}
                onChange={(v) => setForm({ ...form, email: v })}
                placeholder="johndoe@gmail.com"
              />
              <Field
                label="Tell us about the project"
                textarea
                value={form.message}
                onChange={(v) => setForm({ ...form, message: v })}
                placeholder="We're launching a new AI product and need a hero website + brand system..."
              />

              <button
                type="submit"
                className="group relative mt-2 inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-gradient-primary px-7 py-4 text-sm font-medium text-primary-foreground transition-all hover:scale-[1.01] hover:glow-blue"
              >
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                {sent ? "Opening WhatsApp…" : "Send via WhatsApp"}
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
              </button>
            </div>
          </motion.form>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="flex flex-col gap-4"
          >
            <ContactCard
              icon={Mail}
              label="Email"
              value="workingdotsonline@gmail.com"
              href="mailto:workingdotsonline@gmail.com"
            />
            <ContactCard
              icon={MessageCircle}
              label="WhatsApp"
              value="Chat with the Working Dots"
              href={`https://wa.me/916363657381?text=${encodeURIComponent("Hi WorkingDots Solutions, I would like to enquire about your services.")}`}
            />
            <ContactCard icon={MapPin} label="Studio" value="Remote · Worldwide" />

            <div className="mt-2 rounded-3xl glass p-6">
              <div className="text-xs uppercase tracking-widest text-muted-foreground">Working hours</div>
              <div className="mt-3 font-display text-2xl">
                Mon — Fri <span className="text-muted-foreground">·</span> 09:00 — 19:00
              </div>
              <div className="mt-1 text-sm text-muted-foreground">We reply within 24h, even on weekends.</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  textarea,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
  textarea?: boolean;
}) {
  const cls =
    "peer w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3.5 text-sm text-foreground outline-none transition-all placeholder:text-muted-foreground/50 focus:border-[var(--neon-blue)] focus:bg-white/[0.06] focus:shadow-[0_0_0_4px_oklch(0.7_0.22_260/0.15)]";
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-medium uppercase tracking-widest text-muted-foreground">{label}</span>
      {textarea ? (
        <textarea
          rows={4}
          className={cls}
          value={value}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
          maxLength={1000}
        />
      ) : (
        <input
          type={type}
          className={cls}
          value={value}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
          maxLength={255}
        />
      )}
    </label>
  );
}

function ContactCard({ icon: Icon, label, value, href }: { icon: any; label: string; value: string; href?: string }) {
  const inner = (
    <div className="group flex items-center gap-4 rounded-2xl glass p-5 transition-all hover:border-white/20 hover:bg-white/[0.05]">
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-primary/20 ring-1 ring-white/10">
        <Icon className="h-5 w-5 text-[var(--neon-cyan)]" />
      </div>
      <div className="flex-1">
        <div className="text-xs uppercase tracking-widest text-muted-foreground">{label}</div>
        <div className="mt-0.5 text-sm font-medium">{value}</div>
      </div>
      {href && (
        <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-all group-hover:rotate-45 group-hover:text-foreground" />
      )}
    </div>
  );
  return href ? (
    <a href={href} target="_blank" rel="noreferrer">
      {inner}
    </a>
  ) : (
    inner
  );
}
