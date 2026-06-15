import Link from "next/link";
import type { ReactNode } from "react";

interface ButtonProps {
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "outline";
  size?: "sm" | "md" | "lg";
  children: ReactNode;
  className?: string;
  type?: "button" | "submit";
}

const variantClasses = {
  primary: "bg-gold-400 text-dark-950 hover:bg-gold-300 hover:shadow-glow",
  secondary: "bg-white/[0.04] text-white border border-white/[0.06] hover:bg-white/[0.06] hover:border-gold-400/20",
  outline: "border border-gold-400/30 text-gold-400 hover:bg-gold-400/10 hover:border-gold-400/50",
};

const sizeClasses = {
  sm: "px-4 py-2 text-xs",
  md: "px-5 py-2.5 text-sm",
  lg: "px-8 py-3.5 text-sm",
};

export default function Button({
  href,
  onClick,
  variant = "primary",
  size = "md",
  children,
  className = "",
  type = "button",
}: ButtonProps) {
  const classes = `inline-flex items-center justify-center font-medium rounded-lg transition-all duration-300 ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;

  if (href) {
    return <Link href={href} className={classes} data-cursor-hover>{children}</Link>;
  }

  return (
    <button onClick={onClick} type={type} className={classes} data-cursor-hover>
      {children}
    </button>
  );
}
