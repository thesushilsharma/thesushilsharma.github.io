import { cn } from "@/lib/utils";

interface TextRevealProps {
  children: string;
  className?: string;
}

export const TextReveal = ({ children, className }: TextRevealProps) => (
  <span
    className={cn(
      "brand-reveal relative inline-block overflow-hidden whitespace-pre",
      className,
    )}
  >
    <span className="brand-reveal-layers relative block">
      <span className="block">{children}</span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-full left-0 block"
      >
        {children}
      </span>
    </span>
  </span>
);
