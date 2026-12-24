import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  BadgeCheck,
  Building2,
  CalendarClock,
  FileBadge,
  GraduationCap,
  Phone,
} from "lucide-react";
import { REGISTERED_PHARMACISTS } from "@/data/pharmacists";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Registered Pharmacists",
  description:
    "Appointed D.Pharma pharmacists at PS Pharmacy, Deoria, registered with the Uttar Pradesh Pharmacy Council.",
};

const AVATAR_BY_ID: Record<string, string> = {
  "km-rani-kumari": "/pharmacist-rk.svg",
  "vishal-kumar": "/pharmacist-vk.svg",
};

export default function RegisteredPharmacistsPage() {
  return (
    <div className="py-12 md:py-16">
      <div className="mx-auto max-w-6xl space-y-8 px-4 sm:px-6">
        <div className="max-w-3xl space-y-3">
          <p className="text-sm font-semibold uppercase tracking-wider text-[#0B5FB5]">
            Qualified Dispensing Team
          </p>
          <h1 className="text-4xl font-bold leading-[1.15] tracking-tight text-[#10233F] md:text-[44px]">
            Registered Pharmacists
          </h1>
          <p className="text-base leading-relaxed text-[#50627C]">
            Every prescription at {SITE_CONFIG.brandName} is supervised by
            pharmacists registered with the Uttar Pradesh Pharmacy Council.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {REGISTERED_PHARMACISTS.map((pharmacist) => (
            <article
              key={pharmacist.id}
              className="flex flex-col gap-6 rounded-[10px] border border-[#D2E0EF] bg-white p-6 sm:flex-row"
            >
              <div className="w-full shrink-0 sm:w-40">
                <div className="aspect-[3/4] overflow-hidden rounded-[10px] border border-[#D2E0EF] bg-[#E6F1FC]">
                  <Image
                    src={AVATAR_BY_ID[pharmacist.id] ?? "/pharmacist-rk.svg"}
                    alt={pharmacist.photoAlt}
                    width={300}
                    height={400}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between gap-4">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h2 className="text-2xl font-semibold leading-[1.25] tracking-tight text-[#0A2A57] md:text-[28px]">
                        {pharmacist.name}
                      </h2>
                      <p className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B5FB5]">
                        <GraduationCap className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>{pharmacist.qualification}</span>
                      </p>
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-1.5 rounded-[10px] bg-[#DFF4EA] px-3 py-1 text-xs font-semibold text-[#05613C]">
                    <BadgeCheck className="h-3.5 w-3.5 shrink-0 text-[#077D4E]" aria-hidden="true" />
                    <span>{pharmacist.status}</span>
                  </span>

                  <dl className="space-y-3 pt-2 text-sm">
                    <div className="flex items-start gap-2.5">
                      <FileBadge
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#0B5FB5]"
                        aria-hidden="true"
                      />
                      <div>
                        <dt className="font-semibold text-[#10233F]">
                          Registration Number
                        </dt>
                        <dd className="text-[#50627C]">
                          {pharmacist.registrationNumber}
                        </dd>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <Building2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#0B5FB5]"
                        aria-hidden="true"
                      />
                      <div>
                        <dt className="font-semibold text-[#10233F]">
                          Registering Authority
                        </dt>
                        <dd className="text-[#50627C]">{pharmacist.authority}</dd>
                      </div>
                    </div>
                  </dl>
                </div>

                <div className="flex items-center gap-2 border-t border-[#D2E0EF] pt-3 text-xs text-[#50627C]">
                  <CalendarClock className="h-3.5 w-3.5 shrink-0 text-[#0B5FB5]" aria-hidden="true" />
                  <span>Record updated: {pharmacist.updatedDate}</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 rounded-[10px] border border-[#D2E0EF] bg-[#F3F8FD] p-6">
          <div className="space-y-1">
            <h3 className="text-lg font-semibold leading-[1.35] text-[#10233F] md:text-[20px]">
              Looking for a Specific Medicine?
            </h3>
            <p className="text-sm leading-snug text-[#50627C]">
              Search our medicine availability list or call our pharmacy desk
              directly.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/medicines"
              className="inline-flex items-center gap-2 rounded-[10px] border border-[#D2E0EF] bg-white px-5 py-2.5 text-sm font-semibold text-[#0A2A57] transition-colors duration-150 hover:bg-[#E6F1FC] motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B5FB5] focus-visible:ring-offset-2"
            >
              <span>Check Medicine Stock</span>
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
