"use client";

import React, { useEffect, useState } from "react";
import { Phone, Menu, X } from "lucide-react";
import { STORE_INFO } from "@/data/outletData";

const NAV_LINKS = [
  { id: "licenses", label: "Licenses", href: "#licenses" },
  { id: "pharmacists", label: "Pharmacists", href: "#pharmacists" },
  { id: "stock", label: "Stock Register", href: "#stock" },
  { id: "order", label: "Quick Order", href: "#order" },
  { id: "reviews", label: "Reviews", href: "#reviews" },
  { id: "counter-qr", label: "Counter QR", href: "#counter-qr" },
  { id: "location", label: "Location", href: "#location" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("licenses");

  useEffect(() => {
    const updateActiveSection = () => {
      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 24;
      if (nearBottom) {
        setActiveId("location");
        return;
      }

      const offset = 140;
      let current = NAV_LINKS[0].id;

      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= offset) {
          current = link.id;
        }
      }

      setActiveId(current);
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);
    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200 bg-[#f4f7f5]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-8 sm:px-[60px] lg:px-20">
        {/* Brand */}
        <a href="#" className="flex shrink-0 items-center gap-2.5">
          <img
            src="/logo.png"
            alt="New Vansh Medicose logo"
            className="h-9 w-9 shrink-0 object-contain"
          />
          <div className="leading-tight">
            <p className="text-base font-bold tracking-tight text-slate-900">
              {STORE_INFO.shortName}
            </p>
            <p className="text-xs font-medium text-slate-500">
              {STORE_INFO.sectorTitle} · UPFSDA
            </p>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary sections"
          className="hidden items-center gap-1 lg:flex"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setActiveId(link.id)}
                className={`rounded-lg px-3 py-2 text-sm transition-colors ${
                  isActive
                    ? "font-semibold text-emerald-700 underline decoration-emerald-600 decoration-2 underline-offset-8"
                    : "font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Right CTA & Mobile Toggle */}
        <div className="flex items-center gap-2.5">
          <a
            href={`tel:${STORE_INFO.primaryPhone.replace(/\s+/g, "")}`}
            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-800 px-3.5 py-2 text-sm font-semibold text-white transition-colors hover:bg-emerald-700"
          >
            <Phone className="h-3.5 w-3.5 text-emerald-200" />
            <span className="hidden sm:inline">
              {STORE_INFO.primaryPhoneDisplay}
            </span>
            <span className="sm:hidden">Call</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            className="inline-flex items-center justify-center rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileOpen && (
        <nav
          aria-label="Mobile sections"
          className="border-t border-slate-200 bg-white px-4 py-3 sm:px-8 lg:hidden"
        >
          <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => {
                    setActiveId(link.id);
                    setMobileOpen(false);
                  }}
                  className={`rounded-lg px-3 py-2 text-sm transition-colors ${
                    isActive
                      ? "bg-emerald-50/70 font-semibold text-emerald-700 underline decoration-emerald-600 decoration-2 underline-offset-4"
                      : "font-medium text-slate-700 hover:bg-slate-100 hover:text-slate-900"
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
