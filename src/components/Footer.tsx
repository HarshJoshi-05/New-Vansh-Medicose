import React from "react";
import { ShieldCheck, MapPin, Phone, Clock, ExternalLink } from "lucide-react";
import { STORE_INFO } from "@/data/outletData";

const FOOTER_LINKS = [
  { label: "Retail Drug Licenses", href: "#licenses" },
  { label: "Registered Pharmacists", href: "#pharmacists" },
  { label: "Stock & Batch Register", href: "#stock" },
  { label: "WhatsApp Quick Order", href: "#order" },
  { label: "Customer Reviews", href: "#reviews" },
  { label: "Counter QR Standee", href: "#counter-qr" },
  { label: "Store Location & Map", href: "#location" },
];

export default function Footer() {
  return (
    <footer className="border-t border-emerald-800 bg-emerald-950 text-emerald-50">
      <div className="mx-auto max-w-[1440px] px-4 pt-12 pb-24 sm:px-10 sm:py-12 lg:px-20">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand & Summary */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-800/80 text-emerald-300 ring-1 ring-emerald-700">
                <ShieldCheck className="h-5 w-5" />
              </span>
              <div>
                <p className="text-base font-bold tracking-tight text-white">
                  {STORE_INFO.shortName}
                </p>
                <p className="text-xs text-emerald-300">
                  {STORE_INFO.fullName}
                </p>
              </div>
            </div>

            <p className="mt-4 max-w-md text-xs leading-relaxed text-emerald-200/85">
              UPFSDA compliance showcase for Sector 62, Noida — featuring
              retail drug licenses, registered pharmacist supervision,
              batch-tracked medicine stock, and 2°C–8°C cold-chain monitoring.
            </p>

            <div className="mt-4 inline-flex items-center gap-2 rounded-lg bg-emerald-900/80 px-3 py-1.5 text-xs font-medium text-emerald-200 ring-1 ring-emerald-800">
              <Clock className="h-3.5 w-3.5 text-emerald-400" />
              <span>{STORE_INFO.hours}</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-emerald-300">
              Sections
            </h3>
            <ul className="mt-3.5 space-y-2">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-xs text-emerald-100/85 transition-colors hover:text-white hover:underline hover:decoration-emerald-400 hover:underline-offset-4"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Address */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-emerald-300">
              Store Contact &amp; Address
            </h3>
            <div className="mt-3.5 space-y-3 text-xs text-emerald-100/90">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                <span className="leading-relaxed">{STORE_INFO.fullAddress}</span>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-emerald-400" />
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-medium text-white">
                  <a
                    href={`tel:${STORE_INFO.primaryPhone.replace(/\s+/g, "")}`}
                    className="hover:text-emerald-300"
                  >
                    {STORE_INFO.primaryPhone}
                  </a>
                  <span className="text-emerald-700">·</span>
                  <a
                    href={`tel:${STORE_INFO.secondaryPhone.replace(/\s+/g, "")}`}
                    className="hover:text-emerald-300"
                  >
                    {STORE_INFO.secondaryPhone}
                  </a>
                </div>
              </div>

              <div className="pt-1">
                <a
                  href={STORE_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald-500"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-emerald-800/80 pt-6 text-[11px] text-emerald-300/80 sm:flex-row sm:items-center">
          <p>
            &copy; 2026 {STORE_INFO.fullName} · {STORE_INFO.sectorTitle}
          </p>
          <p>
            UPFSDA Compliance Showcase · Illustrative Sample Outlet Record
          </p>
        </div>
      </div>
    </footer>
  );
}
