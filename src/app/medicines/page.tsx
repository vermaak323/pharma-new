import type { Metadata } from "next";
import { Suspense } from "react";
import { MedicinesCatalog } from "@/components/MedicinesCatalog";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Medicines & Stock Check",
  description:
    "Search live medicine availability and MRP at PS Pharmacy, Deoria. Call or WhatsApp to confirm stock and reserve prescriptions.",
};

export default function MedicinesPage() {
  return (
    <div className="py-12 md:py-16">
      <div className="mx-auto max-w-6xl space-y-8 px-4 sm:px-6">
        <div className="max-w-3xl space-y-3">
          <p className="text-sm font-semibold uppercase tracking-wider text-[#0B5FB5]">
            Live Stock &amp; MRP
          </p>
          <h1 className="text-4xl font-bold leading-[1.15] tracking-tight text-[#10233F] md:text-[44px]">
            Medicines &amp; Stock Check
          </h1>
          <p className="text-base leading-relaxed text-[#50627C]">
            Browse available medicines, check MRP, and call or WhatsApp{" "}
            {SITE_CONFIG.brandName} ({SITE_CONFIG.phone}) for immediate
            prescription assistance.
          </p>
        </div>

        <Suspense
          fallback={
            <div className="rounded-[10px] border border-[#D2E0EF] bg-[#F3F8FD] p-8 text-sm text-[#50627C]">
              Loading medicine catalog...
            </div>
          }
        >
          <MedicinesCatalog />
        </Suspense>
      </div>
    </div>
  );
}
