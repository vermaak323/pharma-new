import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { SITE_CONFIG, getWhatsAppUrl } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact & Location",
  description:
    "Contact PS Pharmacy in Deoria (PS Hospital Campus, Near Jail Chowki, Danopur). Call 7348308052 or message on WhatsApp.",
};

export default function ContactPage() {
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(
    SITE_CONFIG.mapQuery
  )}&output=embed`;

  const whatsappUrl = getWhatsAppUrl(
    "Hello PS Pharmacy, I have an enquiry regarding medicine availability."
  );

  return (
    <div className="py-12 md:py-16">
      <div className="mx-auto max-w-6xl space-y-8 px-4 sm:px-6">
        <div className="max-w-3xl space-y-3">
          <p className="text-sm font-semibold uppercase tracking-wider text-[#0B5FB5]">
            Visit or Reach Us
          </p>
          <h1 className="text-4xl font-bold leading-[1.15] tracking-tight text-[#10233F] md:text-[44px]">
            Contact &amp; Location
          </h1>
          <p className="text-base leading-relaxed text-[#50627C]">
            Reach {SITE_CONFIG.brandName} inside PS Hospital Campus, Deoria for
            medicine enquiries, prescription verification, and pickup timings.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Left Column: Structured Contact Cards */}
          <div className="space-y-4">
            <div className="rounded-[10px] border border-[#D2E0EF] bg-white p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-[#E6F1FC] text-[#0B5FB5]">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="space-y-1">
                  <h2 className="text-lg font-semibold leading-[1.35] text-[#0A2A57] md:text-[20px]">
                    Phone &amp; WhatsApp Desk
                  </h2>
                  <p className="text-sm text-[#50627C]">
                    Direct pharmacy counter for stock checks and urgent
                    prescriptions.
                  </p>
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={SITE_CONFIG.phoneHref}
                      className="inline-flex items-center gap-2 rounded-[10px] bg-[#0B5FB5] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#084A90] motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B5FB5] focus-visible:ring-offset-2"
                    >
                      <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Call {SITE_CONFIG.phone}</span>
                    </a>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-[10px] border border-[#D2E0EF] bg-[#DFF4EA] px-5 py-2.5 text-sm font-semibold text-[#05613C] transition-colors duration-150 hover:bg-[#CFECE0] motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B5FB5] focus-visible:ring-offset-2"
                    >
                      <MessageCircle className="h-4 w-4 shrink-0 text-[#077D4E]" aria-hidden="true" />
                      <span>WhatsApp Enquiry</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-[10px] border border-[#D2E0EF] bg-white p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-[#E6F1FC] text-[#0B5FB5]">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="space-y-1">
                  <h2 className="text-lg font-semibold leading-[1.35] text-[#0A2A57] md:text-[20px]">
                    Email
                  </h2>
                  <p className="text-sm text-[#50627C]">
                    For supplier, institutional, or regulatory correspondence:
                  </p>
                  <a
                    href={SITE_CONFIG.emailHref}
                    className="inline-block pt-1 text-base font-semibold text-[#0B5FB5] hover:text-[#084A90] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B5FB5] focus-visible:ring-offset-2 rounded-[10px]"
                  >
                    {SITE_CONFIG.email}
                  </a>
                </div>
              </div>
            </div>

            <div className="rounded-[10px] border border-[#D2E0EF] bg-white p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-[#E6F1FC] text-[#0B5FB5]">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="space-y-1">
                  <h2 className="text-lg font-semibold leading-[1.35] text-[#0A2A57] md:text-[20px]">
                    Pharmacy Address
                  </h2>
                  <p className="text-sm leading-relaxed text-[#50627C]">
                    {SITE_CONFIG.address}
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-[10px] border border-[#D2E0EF] bg-[#F3F8FD] p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-[#E6F1FC] text-[#0B5FB5]">
                  <Clock className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="space-y-1">
                  <h2 className="text-lg font-semibold leading-[1.35] text-[#0A2A57] md:text-[20px]">
                    Pharmacy Timings
                  </h2>
                  <p className="text-sm leading-relaxed text-[#50627C]">
                    {SITE_CONFIG.timings}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Embedded Google Maps */}
          <div className="flex flex-col overflow-hidden rounded-[10px] border border-[#D2E0EF] bg-white">
            <div className="border-b border-[#D2E0EF] bg-[#F3F8FD] px-6 py-4">
              <h2 className="text-lg font-semibold leading-[1.35] text-[#0A2A57] md:text-[20px]">
                Location Map — PS Hospital Campus, Deoria
              </h2>
              <p className="text-sm text-[#50627C]">
                Near Jail Chowki, Danopur, Deoria, Uttar Pradesh 274001
              </p>
            </div>
            <div className="min-h-[380px] flex-1 bg-[#E6F1FC]">
              <iframe
                title="PS Pharmacy Location Map — PS Hospital, Near Jail Chowki, Danopur, Deoria"
                src={mapSrc}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[380px] w-full border-0"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
