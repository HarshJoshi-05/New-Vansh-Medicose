"use client";

import React, { useEffect, useState } from "react";
import {
  CheckCircle2,
  X,
  FileCheck2,
  FileText,
  Building2,
  Calendar,
} from "lucide-react";
import { LICENSE_RECORDS, LicenseRecord, STORE_INFO } from "@/data/outletData";

export default function LicensesSection() {
  const [selectedLicense, setSelectedLicense] = useState<LicenseRecord | null>(
    null
  );

  useEffect(() => {
    if (!selectedLicense) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedLicense(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedLicense]);

  return (
    <section id="licenses" className="scroll-mt-20 py-12">
      <div>
        <p className="text-xs font-medium tracking-wide text-slate-500">
          Drugs &amp; Cosmetics Act, 1940 · UPFSDA sample records
        </p>
        <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-[28px] sm:leading-tight">
          Retail drug licenses &amp; statutory registrations
        </h2>
      </div>

      <div className="mt-7 grid grid-cols-1 gap-5 lg:grid-cols-2">
        {LICENSE_RECORDS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setSelectedLicense(item)}
            className="group w-full rounded-2xl border border-slate-200 bg-white p-6 text-left transition-colors duration-150 hover:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
          >
            <div className="flex items-center justify-between gap-4">
              <span className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-700">
                <span className="flex h-6 w-6 items-center justify-center rounded-md bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200/80">
                  <FileText className="h-3.5 w-3.5" />
                </span>
                <span>{item.badge}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                {item.status}
              </span>
            </div>

            <h3 className="mt-2.5 text-lg font-bold text-slate-900">
              {item.title}
            </h3>

            <p className="mt-1 font-mono text-sm font-semibold tracking-tight text-slate-800">
              {item.number}
            </p>

            <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
              {item.description}
            </p>

            <div className="mt-5 border-t border-slate-100 pt-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <p className="text-[11px] font-medium text-slate-500">
                    Issued date
                  </p>
                  <p className="mt-0.5 font-mono text-xs font-semibold text-slate-800">
                    {item.issuedDate}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-medium text-slate-500">
                    Valid up to
                  </p>
                  <p className="mt-0.5 font-mono text-xs font-semibold text-slate-800">
                    {item.validUpTo}
                  </p>
                </div>
              </div>

              <div className="mt-3.5 flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="text-[11px] font-medium text-slate-500">
                    Issuing authority
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-slate-700">
                    {item.issuingAuthority}
                  </p>
                </div>
                <span className="inline-flex shrink-0 items-center text-xs font-semibold text-emerald-700 transition-transform group-hover:translate-x-0.5">
                  View certificate →
                </span>
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Certificate Summary Modal */}
      {selectedLicense && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedLicense.title} certificate summary`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-[2px]"
          onClick={() => setSelectedLicense(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                  <FileCheck2 className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-emerald-700">
                    {selectedLicense.badge} · Sample Certificate Summary
                  </p>
                  <h3 className="text-base font-bold text-slate-900">
                    {selectedLicense.title}
                  </h3>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedLicense(null)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
                aria-label="Close modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50/70 p-4">
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-500">License / Reg. No.</span>
                <span className="font-mono text-sm font-bold text-slate-900">
                  {selectedLicense.number}
                </span>
              </div>
              <div className="mt-2.5 flex items-start justify-between gap-4 border-t border-slate-200/80 pt-2.5">
                <span className="flex items-center gap-1.5 text-xs text-slate-500">
                  <Building2 className="h-3.5 w-3.5" />
                  Licensed Premises
                </span>
                <span className="text-right text-xs font-medium text-slate-800">
                  {STORE_INFO.fullName}
                  <br />
                  Shop No. 6, B-Block Market, Shiv Park, Sector 62, Noida - 201301
                </span>
              </div>
              <div className="mt-2.5 flex items-center justify-between border-t border-slate-200/80 pt-2.5">
                <span className="flex items-center gap-1.5 text-xs text-slate-500">
                  <Calendar className="h-3.5 w-3.5" />
                  Validity Period
                </span>
                <span className="font-mono text-xs font-semibold text-slate-800">
                  {selectedLicense.issuedDate} → {selectedLicense.validUpTo}
                </span>
              </div>
            </div>

            <div className="mt-4 space-y-2.5 text-xs leading-relaxed text-slate-600">
              <p>
                <span className="font-semibold text-slate-800">
                  Statutory Rule:
                </span>{" "}
                {selectedLicense.ruleReference}
              </p>
              <p>
                <span className="font-semibold text-slate-800">
                  Authorized Scope:
                </span>{" "}
                {selectedLicense.scopeSummary}
              </p>
              <p>
                <span className="font-semibold text-slate-800">
                  Issuing Authority:
                </span>{" "}
                {selectedLicense.issuingAuthority}
              </p>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
              <span className="text-[11px] text-slate-400">
                Illustrative sample certificate preview
              </span>
              <button
                type="button"
                onClick={() => setSelectedLicense(null)}
                className="rounded-lg bg-slate-900 px-3.5 py-1.5 text-xs font-medium text-white hover:bg-slate-800"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
