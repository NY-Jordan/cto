import { AlertTriangle, CheckCircle2, FlaskConical } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Bandeau signalant que le formulaire fonctionne sans backend : rien n'est transmis. */
export function DemoModeNotice({ className }: { className?: string }) {
  return (
    <div role="note" className={cn("flex gap-3 border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-900", className)}>
      <FlaskConical className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
      <p>
        <strong className="font-semibold">Mode démonstration.</strong> Aucun service de réception n&apos;est encore connecté : les
        informations saisies ne seront ni transmises ni enregistrées.
      </p>
    </div>
  );
}

interface StatusPanelProps {
  kind: "success" | "demo" | "error";
  title: string;
  children: ReactNode;
  action?: ReactNode;
}

export function StatusPanel({ kind, title, children, action }: StatusPanelProps) {
  const Icon = kind === "success" ? CheckCircle2 : kind === "demo" ? FlaskConical : AlertTriangle;
  return (
    <div
      role={kind === "error" ? "alert" : "status"}
      tabIndex={-1}
      className={cn(
        "flex flex-col gap-4 border-l-2 p-6 sm:p-8",
        kind === "success" && "border-success bg-green-50",
        kind === "demo" && "border-amber-500 bg-amber-50",
        kind === "error" && "border-danger bg-red-50",
      )}
    >
      <Icon
        aria-hidden
        className={cn("h-7 w-7", kind === "success" && "text-success", kind === "demo" && "text-amber-700", kind === "error" && "text-danger")}
        strokeWidth={1.5}
      />
      <h3 className="text-xl font-bold text-navy-900">{title}</h3>
      <div className="leading-relaxed text-ink/80">{children}</div>
      {action}
    </div>
  );
}
