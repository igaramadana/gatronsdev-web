import { FaDiscord, FaGithub } from "react-icons/fa"

export function FooterSection() {
  return (
    <footer className="border-t border-border-soft bg-background px-6 py-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 sm:flex-row">
        {/* Left */}
        <div className="text-center sm:text-left">
          <h3 className="font-heading text-lg font-black uppercase tracking-[0.08em] text-foreground">
            Gatrons{" "}
            <span className="text-accent">Development</span>
          </h3>

          <p className="mt-2 text-xs text-muted-foreground">
            © {new Date().getFullYear()} Gatrons Development. All Rights Reserved.
          </p>
        </div>

        {/* Right */}
        <div className="flex items-center gap-4">
          <a
            href="https://github.com/igaramadana"
            target="_blank"
            rel="noreferrer"
            aria-label="YouTube"
            className="text-muted-foreground transition-colors hover:text-accent"
          >
            <FaGithub className="size-5" />
          </a>

          <a
            href="https://discord.gg/4XCSaj6Ar"
            target="_blank"
            rel="noreferrer"
            aria-label="Discord"
            className="text-muted-foreground transition-colors hover:text-accent"
          >
            <FaDiscord className="size-5" />
          </a>
        </div>
      </div>
    </footer>
  )
}