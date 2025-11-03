import Link from "next/link";
import { cn } from "@/lib/utils";

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  className?: string;
  variant?: "primary" | "secondary" | "ghost";
};

const variants: Record<NonNullable<ButtonProps["variant"]>, string> = {
  primary:
    "bg-gradient-to-r from-brand-500 via-brand-400 to-brand-300 text-slate-950 font-semibold shadow-elevation hover:from-brand-400 hover:via-brand-300 hover:to-brand-200",
  secondary:
    "bg-white/10 text-white hover:bg-white/20 border border-white/10 backdrop-blur-lg",
  ghost: "text-slate-200 hover:text-white"
};

export function ButtonLink({
  href,
  children,
  className,
  variant = "primary"
}: ButtonProps) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center justify-center rounded-full px-6 py-3 text-sm transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-300",
        variants[variant],
        className
      )}
    >
      {children}
    </Link>
  );
}
