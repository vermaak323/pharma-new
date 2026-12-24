import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  CalendarClock,
  FileCheck2,
  MapPin,
  Phone,
  Pill,
  ShieldCheck,
  Users,
} from "lucide-react";
import { MedicineSearchForm } from "@/components/MedicineSearchForm";
import { StatusBadge } from "@/components/StatusBadge";
import { PHARMACY_LICENSES } from "@/data/licenses";
import { REGISTERED_PHARMACISTS } from "@/data/pharmacists";
import { SITE_CONFIG } from "@/data/site";

export default function HomePage() {
  const trustItems = [
    {
      label: "Active Licenses",
      value: String(SITE_CONFIG.trustMetrics.activeLicenses),
      icon: FileCheck2,
    },
    {
      label: "Registered Pharmacists",
      value: String(SITE_CONFIG.trustMetrics.registeredPharmacists),
      icon: Users,
    },
    {
      label: "Medicines Tracked",
      value: SITE_CONFIG.trustMetrics.medicinesTracked,
      icon: Pill,
    },
    {
      label: "Last Updated",
      value: SITE_CONFIG.trustMetrics.lastUpdated,
      icon: CalendarClock,
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="border-b border-[#D2E0EF] bg-gradient-to-b from-[#F3F8FD] to-white py-12 md:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2 rounded-[10px] border border-[#D2E0EF] bg-white px-4 py-2 text-sm font-medium text-[#0A2A57]">
              <ShieldCheck className="h-4 w-4 shrink-0 text-[#077D4E]" aria-hidden="true" />
              <span>License No. {SITE_CONFIG.primaryLicenseNumber}</span>
            </div>

            <h1 className="text-4xl font-bold leading-[1.15] tracking-tight text-[#10233F] md:text-[44px]">
              Trusted, Licensed Pharmacy Care at {SITE_CONFIG.brandName}
            </h1>

            <p className="text-base leading-relaxed text-[#50627C]">
              Located inside PS Hospital Campus, Deoria. Check live medicine
              availability and MRP, verify our state drug licenses, and review
              our UP Pharmacy Council registered pharmacists.
            </p>

            <MedicineSearchForm />

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/license-details"
                className="inline-flex items-center gap-2 rounded-[10px] bg-[#0B5FB5] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#084A90] motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B5FB5] focus-visible:ring-offset-2"
              >
                <span>View License Details</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
              <Link
                href="/registered-pharmacists"
                className="inline-flex items-center gap-2 rounded-[10px] border border-[#D2E0EF] bg-white px-6 py-3 text-sm font-semibold text-[#0A2A57] transition-colors duration-150 hover:bg-[#F3F8FD] motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B5FB5] focus-visible:ring-offset-2"
              >
                <span>View Pharmacist Details</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Summary Strip */}
      <section aria-label="Pharmacy verification summary" className="border-b border-[#D2E0EF] bg-white py-8">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
            {trustItems.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="flex items-start gap-4 rounded-[10px] border border-[#D2E0EF] bg-[#F3F8FD] p-4"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-[#E6F1FC] text-[#0B5FB5]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xl font-bold leading-tight text-[#10233F]">
                      {item.value}
                    </p>
                    <p className="text-sm leading-snug text-[#50627C]">
                      {item.label}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Compact Previews */}
      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-6xl space-y-12 px-4 sm:px-6">
          {/* License Preview */}
          <div className="space-y-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="space-y-2">
                <h2 className="text-2xl font-semibold leading-[1.25] tracking-tight text-[#0A2A57] md:text-[28px]">
                  Verified Drug Licenses
                </h2>
                <p className="text-base leading-relaxed text-[#50627C]">
                  Licensed by the Food Safety and Drug Administration, Gorakhpur
                  Division.
                </p>
              </div>
              <Link
                href="/license-details"
                className="inline-flex items-center gap-2 rounded-[10px] border border-[#D2E0EF] bg-white px-5 py-2.5 text-sm font-semibold text-[#0B5FB5] transition-colors duration-150 hover:bg-[#F3F8FD] motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B5FB5] focus-visible:ring-offset-2"
              >
                <span>All License Details</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {PHARMACY_LICENSES.map((license) => (
                <div
                  key={license.id}
                  className="flex flex-col justify-between gap-4 rounded-[10px] border border-[#D2E0EF] bg-white p-6"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-[#E6F1FC] text-[#0B5FB5]">
                          <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wider text-[#50627C]">
                            {license.tier} License
                          </p>
                          <h3 className="text-lg font-semibold leading-[1.35] text-[#10233F] md:text-[20px]">
                            {license.licenseNumber}
                          </h3>
                        </div>
                      </div>
                      <StatusBadge label={license.status} variant="green" />
                    </div>
                    <p className="text-sm leading-snug text-[#50627C]">
                      {license.formType}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#D2E0EF] pt-4 text-sm text-[#50627C]">
                    <span>Holder: {license.holderName}</span>
                    <span>Valid until: {license.validUntil}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Registered Pharmacists Preview */}
          <div className="space-y-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="space-y-2">
                <h2 className="text-2xl font-semibold leading-[1.25] tracking-tight text-[#0A2A57] md:text-[28px]">
                  Registered Pharmacists
                </h2>
                <p className="text-base leading-relaxed text-[#50627C]">
                  Qualified D.Pharma professionals registered with the Uttar
                  Pradesh Pharmacy Council.
                </p>
              </div>
              <Link
                href="/registered-pharmacists"
                className="inline-flex items-center gap-2 rounded-[10px] border border-[#D2E0EF] bg-white px-5 py-2.5 text-sm font-semibold text-[#0B5FB5] transition-colors duration-150 hover:bg-[#F3F8FD] motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B5FB5] focus-visible:ring-offset-2"
              >
                <span>View All Pharmacists</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {REGISTERED_PHARMACISTS.map((pharmacist) => (
                <div
                  key={pharmacist.id}
                  className="flex flex-col justify-between gap-4 rounded-[10px] border border-[#D2E0EF] bg-[#F3F8FD] p-6"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-1">
                      <h3 className="text-lg font-semibold leading-[1.35] text-[#10233F] md:text-[20px]">
                        {pharmacist.name}
                      </h3>
                      <p className="text-sm font-medium text-[#0B5FB5]">
                        {pharmacist.qualification}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-[10px] bg-[#DFF4EA] px-3 py-1 text-xs font-semibold text-[#05613C]">
                      <BadgeCheck className="h-3.5 w-3.5 shrink-0 text-[#077D4E]" aria-hidden="true" />
                      <span>{pharmacist.status}</span>
                    </span>
                  </div>

                  <div className="space-y-1 text-sm text-[#50627C]">
                    <p>
                      <span className="font-medium text-[#10233F]">Reg No:</span>{" "}
                      {pharmacist.registrationNumber}
                    </p>
                    <p>{pharmacist.authority}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Contact & Location Preview */}
          <div className="rounded-[10px] border border-[#D2E0EF] bg-[#E6F1FC] p-6 md:p-8">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#0A2A57]">
                  <Building2 className="h-4 w-4 text-[#0B5FB5]" aria-hidden="true" />
                  <span>Visit {SITE_CONFIG.brandName}</span>
                </div>
                <h2 className="text-2xl font-semibold leading-[1.25] tracking-tight text-[#0A2A57] md:text-[28px]">
                  Need a Medicine or Prescription Assistance?
                </h2>
                <p className="flex items-start gap-2 text-base leading-relaxed text-[#50627C]">
                  <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#0B5FB5]" aria-hidden="true" />
                  <span>{SITE_CONFIG.address}</span>
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="inline-flex items-center gap-2 rounded-[10px] bg-[#0B5FB5] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#084A90] motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B5FB5] focus-visible:ring-offset-2"
                >
                  <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Call {SITE_CONFIG.phone}</span>
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-[10px] border border-[#D2E0EF] bg-white px-6 py-3 text-sm font-semibold text-[#0A2A57] transition-colors duration-150 hover:bg-[#F3F8FD] motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B5FB5] focus-visible:ring-offset-2"
                >
                  <span>Location &amp; Contact</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
