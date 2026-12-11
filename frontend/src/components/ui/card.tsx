import type { HTMLAttributes } from "react";
import type { ColorVariant } from "./button";

const tones: Record<ColorVariant, string> = {
  purpleblue: "border-purpleblue-100 bg-white",
  amber: "border-amber-200 bg-amber-50/50",
  green: "border-green-200 bg-green-50/50",
  red: "border-red-200 bg-red-50/50",
};

type CardProps = HTMLAttributes<HTMLElement> & {
  tone?: ColorVariant;
};

export function Card({
  children,
  className = "",
  tone = "purpleblue",
  ...props
}: CardProps) {
  return (
    <section
      className={`rounded-2xl border p-6 shadow-sm shadow-slate-200/50 ${tones[tone]} ${className}`}
      {...props}
    >
      {children}
    </section>
  );
}
