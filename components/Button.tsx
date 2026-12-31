import Link from "next/link";

type Variant = "sun" | "ink" | "white" | "soft" | "royal";

const variants: Record<Variant, string> = {
  sun: "bg-sun text-ink hover:bg-[#ffda55]",
  ink: "bg-ink text-white hover:bg-ink/85",
  white: "bg-white text-ink hover:bg-white/90",
  soft: "bg-panel text-ink hover:bg-rule",
  royal: "bg-royal text-white hover:bg-royal-deep",
};

const sizes = { sm: "h-10 px-4 text-sm", md: "h-12 px-5 text-base" };

export function Arrow({ className = "size-4" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 16 16" className={className}>
      <path d="M2.5 8h10M8.5 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Button({
  href,
  children,
  variant = "ink",
  size = "md",
  arrow = false,
}: {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  size?: keyof typeof sizes;
  arrow?: boolean;
}) {
  const cls = `inline-flex items-center justify-center gap-2 rounded-xl font-medium whitespace-nowrap transition-colors ${variants[variant]} ${sizes[size]}`;
  const inner = (
    <>
      {children}
      {arrow && <Arrow />}
    </>
  );
  return /^https?:/.test(href) ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
      {inner}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}
