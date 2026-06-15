import { Facebook, type LucideIcon } from "lucide-react";

type SocialProofPillProps = {
  count: number;
  platform: "facebook";
  href: string;
  className?: string;
};

const PLATFORM_ICON: Record<SocialProofPillProps["platform"], LucideIcon> = {
  facebook: Facebook,
};

const PLATFORM_LABEL: Record<SocialProofPillProps["platform"], string> = {
  facebook: "amis Facebook",
};

export function SocialProofPill({ count, platform, href, className }: SocialProofPillProps) {
  const Icon = PLATFORM_ICON[platform];
  const formatted = new Intl.NumberFormat("fr-FR").format(count);
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-2 rounded-full bg-[var(--color-surface)]/95 px-3 py-1.5 text-xs font-semibold text-[var(--color-primary)] shadow-sm transition-colors hover:bg-[var(--color-canvas)] focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-ink)] focus-visible:outline-none ${className ?? ""}`}
    >
      <Icon className="h-3.5 w-3.5 text-[#1877F2]" aria-hidden="true" />
      <span>
        <strong className="font-bold">{formatted}</strong> {PLATFORM_LABEL[platform]}
      </span>
    </a>
  );
}
