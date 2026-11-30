import clsx from "clsx";
import { ArrowRight } from "./Icons";

interface ActionButtonProps {
  id?: string;
  href: string;
  label: string;
  variant?: "jade" | "sweep";
  external?: boolean;
  className?: string;
}

export function ActionButton({
  id,
  href,
  label,
  variant = "sweep",
  external = false,
  className,
}: ActionButtonProps) {
  const linkProps = external
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};

  if (variant === "jade") {
    return (
      <a
        id={id}
        href={href}
        {...linkProps}
        className={clsx(
          "dito-cta dito-cta-jade bg-jade text-ink px-3.5 py-2.5 pr-5 font-display text-[17px] font-bold uppercase tracking-[0.03em] shadow-[0_10px_24px_rgba(15,23,26,0.12)]",
          className
        )}
      >
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-dark text-jade">
          <ArrowRight className="dito-cta-arrow h-4 w-4" />
        </span>
        <span>{label}</span>
      </a>
    );
  }

  return (
    <a
      id={id}
      href={href}
      {...linkProps}
      className={clsx(
        "dito-cta bg-ink/[0.04] p-1.5 pr-5 text-ink font-display text-[17px] font-bold uppercase tracking-[0.03em]",
        className
      )}
    >
      <span className="dito-cta-sweep" aria-hidden="true" />
      <span className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-ink">
        <ArrowRight className="dito-cta-arrow h-4 w-4" />
      </span>
      <span className="relative z-10">{label}</span>
    </a>
  );
}
