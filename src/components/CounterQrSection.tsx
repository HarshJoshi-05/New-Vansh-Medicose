"use client";

import React, { useEffect, useState } from "react";
import {
  Check,
  Copy,
  Download,
  QrCode,
  ShieldCheck,
  Smartphone,
  MessageCircle,
  ClipboardList,
  Maximize2,
  X,
} from "lucide-react";
import { STORE_INFO } from "@/data/outletData";

const SITE_URL = "https://new-vansh-medicose.vercel.app/";

const SCAN_FEATURES = [
  {
    icon: ShieldCheck,
    title: "Verify Drug Licenses & Pharmacist",
    description:
      "Instant access to Form 20, Form 21, FSSAI, GSTIN, and on-duty registered pharmacist credentials.",
  },
  {
    icon: ClipboardList,
    title: "Search Batch Stock & MRP",
    description:
      "Check available batches, expiry dates, schedule rules, and transparent MRP details.",
  },
  {
    icon: MessageCircle,
    title: "Send WhatsApp Prescription Order",
    description:
      "Build a quick home-delivery or counter-pickup request directly to our pharmacy WhatsApp.",
  },
];

export default function CounterQrSection() {
  const [copied, setCopied] = useState(false);
  const [isZoomed, setIsZoomed] = useState(false);

  useEffect(() => {
    if (!isZoomed) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsZoomed(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isZoomed]);

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(SITE_URL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="counter-qr"
      className="scroll-mt-20 border-t border-slate-200 py-12"
    >
      <div>
        <p className="text-xs font-medium tracking-wide text-slate-500">
          Store counter standee · Scan to open outlet page
        </p>
        <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-[28px] sm:leading-tight">
          Counter QR
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
          Customers visiting our B-Block Market, Shiv Park counter can scan this
          QR code with any phone camera to open the{" "}
          <span className="font-medium text-slate-800">
            {STORE_INFO.shortName}
          </span>{" "}
          website directly.
        </p>
      </div>

      <div className="mt-7 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
        {/* Left: Counter Standee QR Card */}
        <div className="flex flex-col items-center justify-between rounded-2xl border border-slate-200 bg-white p-6 text-center lg:col-span-5">
          <div className="flex w-full items-center justify-between border-b border-slate-100 pb-4">
            <div className="flex items-center gap-2.5 text-left">
              <img
                src="/logo.png"
                alt="New Vansh Medicose logo"
                className="h-8 w-8 shrink-0 object-contain"
              />
              <div>
                <p className="text-xs font-bold text-slate-900">
                  {STORE_INFO.shortName} Pharmacy
                </p>
                <p className="text-[11px] text-slate-500">
                  {STORE_INFO.sectorTitle}
                </p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 ring-1 ring-emerald-200/80">
              <QrCode className="h-3 w-3" />
              <span>Counter Standee</span>
            </span>
          </div>

          <div className="my-5 flex flex-col items-center">
            <button
              type="button"
              onClick={() => setIsZoomed(true)}
              className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-xs transition-all hover:border-emerald-500 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
              aria-label="Enlarge Counter QR code"
            >
              <img
                src="/counter-qr.png"
                alt="Scan to open New Vansh Medicose website (https://new-vansh-medicose.vercel.app/)"
                className="h-56 w-56 rounded-xl object-contain transition-transform duration-200 group-hover:scale-[1.02] sm:h-60 sm:w-60"
              />
              <span className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-medium text-slate-500 group-hover:text-emerald-700">
                <Maximize2 className="h-3 w-3" />
                <span>Click to enlarge</span>
              </span>
            </button>

            <p className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-3 py-1 font-mono text-[11px] text-slate-700">
              <Smartphone className="h-3.5 w-3.5 text-emerald-700" />
              <span className="max-w-[260px] truncate">{SITE_URL}</span>
            </p>
          </div>

          <div className="flex w-full flex-wrap items-center justify-center gap-3 border-t border-slate-100 pt-4">
            <a
              href="/counter-qr.png"
              download="new-vansh-medicose-counter-qr.png"
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-800 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald-700"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download QR</span>
            </a>

            <button
              type="button"
              onClick={handleCopyUrl}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-medium text-slate-800 transition-colors hover:bg-slate-50"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600" />
                  <span className="text-emerald-700">Link copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-slate-500" />
                  <span>Copy link</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right: What Customers Get on Scan */}
        <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-7">
          <div>
            <p className="text-xs font-semibold text-emerald-700">
              Digital Pharmacy Desk · No App Required
            </p>
            <h3 className="mt-1 text-lg font-extrabold text-slate-900">
              What customers can do after scanning
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
              Point any Android or iOS camera at the counter QR to open this
              page instantly on mobile.
            </p>

            <div className="mt-5 space-y-3.5">
              {SCAN_FEATURES.map((feat) => {
                const Icon = feat.icon;
                return (
                  <div
                    key={feat.title}
                    className="flex items-start gap-3.5 rounded-xl border border-slate-100 bg-slate-50/70 p-4"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200/80">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-sm font-bold text-slate-900">
                        {feat.title}
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                        {feat.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-4 text-xs text-slate-500">
            <span>{STORE_INFO.hours}</span>
            <span className="font-semibold text-emerald-700">
              {STORE_INFO.primaryPhone}
            </span>
          </div>
        </div>
      </div>

      {/* Enlarged QR Modal */}
      {isZoomed && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Enlarged Counter QR code"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 p-4 backdrop-blur-[2px]"
          onClick={() => setIsZoomed(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-3">
              <div className="text-left">
                <p className="text-xs font-semibold text-emerald-700">
                  {STORE_INFO.shortName} Pharmacy
                </p>
                <p className="text-sm font-bold text-slate-900">
                  Scan to open website
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsZoomed(false)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                aria-label="Close enlarged QR"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="my-5 flex justify-center">
              <img
                src="/counter-qr.png"
                alt="Enlarged Counter QR code for New Vansh Medicose"
                className="h-80 w-80 rounded-2xl border border-slate-200 bg-white p-2 object-contain sm:h-96 sm:w-96"
              />
            </div>

            <p className="font-mono text-xs text-slate-600">{SITE_URL}</p>
          </div>
        </div>
      )}
    </section>
  );
}
