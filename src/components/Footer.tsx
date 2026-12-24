import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-[#D2E0EF] bg-[#F3F8FD]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Image
                src="/logo.svg"
                alt="PS Pharmacy Logo"
                width={36}
                height={36}
                className="h-9 w-9 shrink-0 rounded-[10px]"
              />
              <div>
                <p className="text-base font-bold text-[#10233F]">
                  {SITE_CONFIG.brandName}
                </p>
                <p className="text-sm text-[#50627C]">
                  {SITE_CONFIG.domain}
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-[#50627C]">
              Licensed retail pharmacy operating inside PS Hospital Campus,
              Deoria, providing verified medicines and qualified pharmacist
              guidance.
            </p>
            <div className="inline-flex items-center gap-2 rounded-[10px] border border-[#D2E0EF] bg-white px-3 py-2 text-xs font-medium text-[#0A2A57]">
              <ShieldCheck className="h-4 w-4 text-[#077D4E]" aria-hidden="true" />
              <span>License No. {SITE_CONFIG.primaryLicenseNumber}</span>
            </div>
          </div>

          <div className="space-y-3">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-[#0A2A57]">
              Quick Links
            </h2>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/"
                  className="text-[#50627C] transition-colors hover:text-[#0B5FB5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B5FB5] focus-visible:ring-offset-2 rounded-[10px]"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/license-details"
                  className="text-[#50627C] transition-colors hover:text-[#0B5FB5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B5FB5] focus-visible:ring-offset-2 rounded-[10px]"
                >
                  License Details
                </Link>
              </li>
              <li>
                <Link
                  href="/registered-pharmacists"
                  className="text-[#50627C] transition-colors hover:text-[#0B5FB5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B5FB5] focus-visible:ring-offset-2 rounded-[10px]"
                >
                  Registered Pharmacists
                </Link>
              </li>
              <li>
                <Link
                  href="/medicines"
                  className="text-[#50627C] transition-colors hover:text-[#0B5FB5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B5FB5] focus-visible:ring-offset-2 rounded-[10px]"
                >
                  Medicines &amp; Stock Check
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-[#50627C] transition-colors hover:text-[#0B5FB5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B5FB5] focus-visible:ring-offset-2 rounded-[10px]"
                >
                  Contact &amp; Location
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-[#0A2A57]">
              Contact Information
            </h2>
            <ul className="space-y-3 text-sm text-[#50627C]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0B5FB5]" aria-hidden="true" />
                <span>{SITE_CONFIG.shortAddress}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#0B5FB5]" aria-hidden="true" />
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="font-medium text-[#0B5FB5] hover:text-[#084A90] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B5FB5] focus-visible:ring-offset-2 rounded-[10px]"
                >
                  {SITE_CONFIG.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#0B5FB5]" aria-hidden="true" />
                <a
                  href={SITE_CONFIG.emailHref}
                  className="font-medium text-[#0B5FB5] hover:text-[#084A90] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B5FB5] focus-visible:ring-offset-2 rounded-[10px]"
                >
                  {SITE_CONFIG.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-[#D2E0EF] pt-6 text-sm text-[#50627C] sm:flex-row sm:items-center">
          <p>© 2026 {SITE_CONFIG.brandName}. All rights reserved.</p>
          <p>Last Updated: {SITE_CONFIG.lastUpdated}</p>
        </div>
      </div>
    </footer>
  );
}
