import type { ButtonHTMLAttributes } from "react";

export type ColorVariant = "purpleblue" | "amber" | "green" | "red";

const variants: Record<ColorVariant, string> = {
  purpleblue:
    "bg-purpleblue-600 text-white shadow-purpleblue-600/20 hover:bg-purpleblue-700",
  amber: "bg-amber-500 text-white shadow-amber-500/20 hover:bg-amber-600",
  green: "bg-green-600 text-white shadow-green-600/20 hover:bg-green-700",
  red: "bg-red-600 text-white shadow-red-600/20 hover:bg-red-700",
};

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ColorVariant;
};

export function Button({
  children,
  className = "",
  type = "button",
  variant = "purpleblue",
  ...props
}: ButtonProps) {
  return (
    <button
      className={`inline-flex min-h-12 items-center justify-center rounded-xl px-5 py-3 text-sm font-semibold shadow-lg transition duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purpleblue-600 disabled:pointer-events-none disabled:opacity-50 ${variants[variant]} ${className}`}
      type={type}
      {...props}
    >
      {children}
    </button>
  );
}
