import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  id?: string;
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  tone?: "light" | "dark";
  className?: string;
  as?: "h1" | "h2";
}

export function SectionHeading({ id, eyebrow, title, description, tone = "light", className, as: Tag = "h2" }: SectionHeadingProps) {
  return (
    <div className={cn("flex flex-col gap-6", className)}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <Tag id={id} className={cn("text-title font-bold text-balance", tone === "dark" ? "text-white" : "text-navy-900")}>
        {title}
      </Tag>
      {description && (
        <p className={cn("max-w-2xl text-lg leading-relaxed text-pretty", tone === "dark" ? "text-white/70" : "text-muted")}>{description}</p>
      )}
    </div>
  );
}
