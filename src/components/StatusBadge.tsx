import { AlertCircle, CheckCircle2 } from "lucide-react";

interface StatusBadgeProps {
  label: string;
  variant?: "green" | "amber";
}

export function StatusBadge({ label, variant = "green" }: StatusBadgeProps) {
  if (variant === "amber") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-[10px] bg-[#FEF3C7] px-3 py-1 text-xs font-semibold text-[#92400E]">
        <AlertCircle className="h-3.5 w-3.5 shrink-0 text-[#B45309]" aria-hidden="true" />
        <span>{label}</span>
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5 rounded-[10px] bg-[#DFF4EA] px-3 py-1 text-xs font-semibold text-[#05613C]">
      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#077D4E]" aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}
