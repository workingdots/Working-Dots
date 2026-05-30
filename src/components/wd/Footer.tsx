import { Mail, MessageCircle } from "lucide-react";
import wdLogo from "@/assets/wd-logo.png";

const iconCls =
  "flex h-10 w-10 items-center justify-center rounded-full glass transition-all hover:border-[var(--neon-blue)]/50 hover:text-[var(--neon-cyan)] hover:glow-blue";

function LinkedinIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.3c0-1.27-.02-2.9-1.77-2.9-1.77 0-2.04 1.38-2.04 2.81V21H9z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="relative mt-20 border-t border-white/5 py-14">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-10 px-6 md:flex-row md:items-center">
        <div>
          <div className="flex items-center gap-2">
            <img src={wdLogo} alt="Working Dots logo" className="h-9 w-9 object-contain drop-shadow-[0_0_12px_rgba(59,130,246,0.55)]" />
            <span className="font-display text-sm font-semibold tracking-[0.2em]">
              WORKING<span className="text-gradient-neon">DOTS</span>
            </span>
          </div>
          <p className="mt-4 max-w-sm text-sm text-muted-foreground">
            A creative tech studio engineering cinematic interfaces and intelligent systems for ambitious brands.
          </p>
        </div>

        <div className="flex flex-col gap-6 md:items-end">
          <div className="flex gap-3">
            <a href="mailto:workingdotsonline@gmail.com" target="_blank" rel="noopener noreferrer" className={iconCls} aria-label="Email">
              <Mail className="h-4 w-4" />
            </a>
            <a href="https://linkedin.com/company/workingdots" target="_blank" rel="noopener noreferrer" className={iconCls} aria-label="LinkedIn">
              <LinkedinIcon />
            </a>
            <a href="https://wa.me/916363657381" target="_blank" rel="noopener noreferrer" className={iconCls} aria-label="WhatsApp">
              <MessageCircle className="h-4 w-4" />
            </a>
            <a href="https://instagram.com/workingdots" target="_blank" rel="noopener noreferrer" className={iconCls} aria-label="Instagram">
              <InstagramIcon />
            </a>
          </div>

          <div className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} WORKING DOTS — All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
