import Link from "next/link";
import type { ReactNode } from "react";
import { Badge as UiBadge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-6xl px-4 sm:px-6 ${className}`}>
      {children}
    </div>
  );
}

export function SectionTitle({
  eyebrow,
  title,
  description,
  align = "left",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : ""}>
      {eyebrow ? (
        <p className="text-xs font-black uppercase tracking-[0.2em] text-brand-700">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="mt-2 text-2xl font-black tracking-tight text-brand-950 sm:text-3xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-3 text-sm leading-relaxed text-stone-600 sm:text-base">
          {description}
        </p>
      ) : null}
    </div>
  );
}

export function Badge({
  children,
  tone = "brand",
  className,
}: {
  children: ReactNode;
  tone?: "brand" | "accent" | "neutral";
  className?: string;
}) {
  const variant =
    tone === "brand" ? "default" : tone === "neutral" ? "outline" : "secondary";

  return (
    <UiBadge
      variant={variant}
      className={cn(
        "px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide",
        tone === "accent" && "bg-accent-100 text-accent-700",
        className,
      )}
    >
      {children}
    </UiBadge>
  );
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
}) {
  const variants = {
    primary: "default",
    secondary: "outline",
    ghost: "ghost",
  } as const;

  return (
    <Link
      href={href}
      className={cn(
        buttonVariants({ variant: variants[variant], size: "lg" }),
        "h-11 rounded-full px-5 text-sm font-bold",
        className,
      )}
    >
      {children}
    </Link>
  );
}
