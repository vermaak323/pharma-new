import type { Metadata } from "next";
import Link from "next/link";
import {
  Building2,
  Calendar,
  FileText,
  MapPin,
  Phone,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import { StatusBadge } from "@/components/StatusBadge";
import { PHARMACY_LICENSES } from "@/data/licenses";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "License Details",
  description:
    "Official drug license details for PS Pharmacy, Deoria (RLF21UP2025014113 & RLF21UP2025014167), issued by FSDA Gorakhpur Division.",
};

export default function LicenseDetailsPage() {
  return (
    <div className="py-12 md:py-16">
      <div className="mx-auto max-w-6xl space-y-8 px-4 sm:px-6">
        <div className="max-w-3xl space-y-3">
          <p className="text-sm font-semibold uppercase tracking-wider text-[#0B5FB5]">
            Regulatory Compliance
          </p>
          <h1 className="text-4xl font-bold leading-[1.15] tracking-tight text-[#10233F] md:text-[44px]">
            Pharmacy License Details
          </h1>
          <p className="text-base leading-relaxed text-[#50627C]">
            Verified retail drug licenses held by {SITE_CONFIG.brandName},
            operating inside PS Hospital Campus, Deoria.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {PHARMACY_LICENSES.map((license) => (
            <article
              key={license.id}
              className="flex flex-col justify-between rounded-[10px] border border-[#D2E0EF] bg-white p-6 md:p-8"
            >
              <div className="space-y-6">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#D2E0EF] pb-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[10px] bg-[#E6F1FC] text-[#0B5FB5]">
                      <ShieldCheck className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#50627C]">
                        {license.tier} License
                      </p>
                      <h2 className="text-2xl font-semibold leading-[1.25] tracking-tight text-[#0A2A57] md:text-[28px]">
                        {license.licenseNumber}
                      </h2>
                    </div>
                  </div>
                  <StatusBadge label={license.status} variant="green" />
                </div>

                <dl className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <FileText
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#0B5FB5]"
                      aria-hidden="true"
                    />
                    <div className="space-y-1">
                      <dt className="font-semibold text-[#10233F]">
                        License Form
                      </dt>
                      <dd className="text-[#50627C]">{license.formType}</dd>
                      {license.formNote && (
                        <dd className="text-xs text-[#50627C]">
                          Note: {license.formNote}
                        </dd>
                      )}
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Calendar
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#0B5FB5]"
                      aria-hidden="true"
                    />
                    <div className="space-y-1">
                      <dt className="font-semibold text-[#10233F]">
                        Validity Period
                      </dt>
                      <dd className="text-[#50627C]">
                        Issued {license.issueDate} · Valid until{" "}
                        <span className="font-semibold text-[#10233F]">
                          {license.validUntil}
                        </span>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <UserCheck
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#0B5FB5]"
                      aria-hidden="true"
                    />
                    <div className="space-y-1">
                      <dt className="font-semibold text-[#10233F]">
                        License Holder
                      </dt>
                      <dd className="text-[#50627C]">{license.holderName}</dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#0B5FB5]"
                      aria-hidden="true"
                    />
                    <div className="space-y-1">
                      <dt className="font-semibold text-[#10233F]">
                        Licensed Premises Address
                      </dt>
                      <dd className="leading-relaxed text-[#50627C]">
                        {license.premisesAddress}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Building2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#0B5FB5]"
                      aria-hidden="true"
                    />
                    <div className="space-y-1">
                      <dt className="font-semibold text-[#10233F]">
                        Issuing Authority
                      </dt>
                      <dd className="leading-relaxed text-[#50627C]">
                        {license.issuingAuthority}
                      </dd>
                    </div>
                  </div>
                </dl>
              </div>
            </article>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 rounded-[10px] border border-[#D2E0EF] bg-[#F3F8FD] p-6">
          <div className="space-y-1">
            <h3 className="text-lg font-semibold leading-[1.35] text-[#10233F] md:text-[20px]">
              Need Pharmacist Verification or Prescription Help?
            </h3>
            <p className="text-sm leading-snug text-[#50627C]">
              View our UP Pharmacy Council registered pharmacists or call{" "}
              {SITE_CONFIG.brandName} directly.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/registered-pharmacists"
              className="inline-flex items-center gap-2 rounded-[10px] border border-[#D2E0EF] bg-white px-5 py-2.5 text-sm font-semibold text-[#0A2A57] transition-colors duration-150 hover:bg-[#E6F1FC] motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B5FB5] focus-visible:ring-offset-2"
            >
              <span>Registered Pharmacists</span>
            </Link>
            <a
              href={SITE_CONFIG.phoneHref}
              className="inline-flex items-center gap-2 rounded-[10px] bg-[#0B5FB5] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#084A90] motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B5FB5] focus-visible:ring-offset-2"
            >
              <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Call {SITE_CONFIG.phone}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
