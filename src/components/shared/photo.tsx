import Image from "next/image";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import type { Photo as PhotoData } from "@/types/content";

type Tone = "navy" | "mist" | "blue";

interface PhotoProps {
  photo: PhotoData;
  sizes: string;
  priority?: boolean;
  tone?: Tone;
  className?: string;
  imageClassName?: string;
  /** Masque le brief (petits formats). */
  compact?: boolean;
  /** Position du brief dans l'emplacement (éviter les éléments superposés). */
  briefAt?: "top" | "bottom";
}

/**
 * Photographie éditoriale. Tant que `photo.src` est vide, affiche un emplacement
 * graphique sobre (motif de façade) avec le brief de prise de vue.
 * Le parent doit définir les dimensions (aspect-ratio ou hauteur).
 */
export function Photo({ photo, sizes, priority, tone = "navy", className, imageClassName, compact, briefAt = "bottom" }: PhotoProps) {
  return (
    <div className={cn("relative overflow-hidden", className)}>
      {photo.src ? (
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          sizes={sizes}
          preload={priority}
          className={cn("object-cover", imageClassName)}
        />
      ) : (
        <PhotoPlaceholder photo={photo} tone={tone} compact={compact} briefAt={briefAt} />
      )}
    </div>
  );
}

const toneStyles: Record<Tone, { bg: string; line: string; text: string; accent: string }> = {
  navy: { bg: "bg-navy-800", line: "#2a4668", text: "text-white/55", accent: "#1d4ed8" },
  mist: { bg: "bg-mist", line: "#d5dde8", text: "text-muted", accent: "#1d4ed8" },
  blue: { bg: "bg-brand-soft", line: "#bfdbfe", text: "text-brand/70", accent: "#1d4ed8" },
};

function hash(input: string) {
  let value = 0;
  for (let i = 0; i < input.length; i++) value = (value * 31 + input.charCodeAt(i)) >>> 0;
  return value;
}

/** Motif architectural déterministe : une façade de fines verticales, un module accentué. */
function PhotoPlaceholder({ photo, tone, compact, briefAt }: { photo: PhotoData; tone: Tone; compact?: boolean; briefAt: "top" | "bottom" }) {
  const style = toneStyles[tone];
  const seed = hash(photo.brief);
  const columns = 14;
  const accentIndex = seed % columns;
  const bars = Array.from({ length: columns }, (_, i) => {
    const h = 35 + ((seed >> (i % 16)) % 50);
    return { x: (i + 0.5) * (100 / columns), top: 100 - h };
  });

  return (
    <div role="img" aria-label={photo.alt} className={cn("absolute inset-0", style.bg)}>
      <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
        {bars.map((bar, i) => (
          <line
            key={i}
            x1={bar.x}
            x2={bar.x}
            y1={bar.top}
            y2={100}
            stroke={i === accentIndex ? style.accent : style.line}
            strokeWidth={i === accentIndex ? 0.9 : 0.25}
            vectorEffect="non-scaling-stroke"
          />
        ))}
        <line x1="0" x2="100" y1="72" y2="72" stroke={style.line} strokeWidth="0.25" vectorEffect="non-scaling-stroke" />
      </svg>
      {siteConfig.showPhotoBriefs && !compact && (
        <div className={cn("absolute inset-x-0 p-5 sm:p-6", briefAt === "top" ? "top-0" : "bottom-0", style.text)}>
          <p className="font-mono text-[0.62rem] uppercase tracking-[0.18em]">Emplacement photo</p>
          <p className="mt-1.5 max-w-xs text-xs leading-relaxed">{photo.brief}</p>
        </div>
      )}
    </div>
  );
}
