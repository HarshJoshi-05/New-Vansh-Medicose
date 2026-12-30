"use client";

import React, { useEffect, useState } from "react";
import { MapPin, Phone, ShieldCheck } from "lucide-react";
import { LICENSE_RECORDS, STORE_INFO } from "@/data/outletData";

interface StoreStatus {
  isOpen: boolean;
  label: string;
}

function getStoreStatusIST(): StoreStatus {
  // Store hours: Open daily 09:00 AM (540 min) – 10:30 PM (1350 min) IST
  const now = new Date();
  const istString = now.toLocaleString("en-US", { timeZone: "Asia/Kolkata" });
  const istDate = new Date(istString);
  const minutes = istDate.getHours() * 60 + istDate.getMinutes();

  const openMinutes = 9 * 60; // 09:00 AM
  const closeMinutes = 22 * 60 + 30; // 10:30 PM

  const isOpen = minutes >= openMinutes && minutes < closeMinutes;
  return isOpen
    ? { isOpen: true, label: "Open now · closes 10:30 PM" }
    : { isOpen: false, label: "Closed now · opens 9:00 AM" };
}

export default function HeroSection() {
  const [status, setStatus] = useState<StoreStatus | null>(null);

  useEffect(() => {
    setStatus(getStoreStatusIST());
    const interval = setInterval(() => {
      setStatus(getStoreStatusIST());
    }, 60_000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="pb-10">
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          {/* Status Pill + Eyebrow */}
          <div className="flex flex-wrap items-center gap-3">
            {status ? (
              <span
                className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold ${
                  status.isOpen
                    ? "bg-emerald-50 text-emerald-800 ring-1 ring-emerald-200/80"
                    : "bg-rose-50 text-rose-700 ring-1 ring-rose-200/80"
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full ${
                    status.isOpen ? "bg-emerald-600" : "bg-rose-500"
                  }`}
                />
                <span>{status.label}</span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800 ring-1 ring-emerald-200/80">
                <span className="h-2 w-2 rounded-full bg-emerald-600" />
                <span>Open daily · 9:00 AM – 10:30 PM</span>
              </span>
            )}

            <span className="text-xs font-semibold text-emerald-700">
              {STORE_INFO.eyebrow}
            </span>
          </div>

          {/* Main Store Title */}
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl lg:text-[55px] lg:leading-[1.08]">
            {STORE_INFO.shortName} Pharmacy
          </h1>

          {/* Subtitle */}
          <p className="mt-3.5 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-[15px]">
            100% genuine medicines, full{" "}
            <span className="font-semibold text-slate-900">
              UP FSDA regulatory transparency
            </span>
            , weekly updated medicine stock visibility, and instant WhatsApp
            prescription fulfillment —{" "}
            <span className="font-semibold text-slate-900">
              no login required
            </span>{" "}
            to inspect any licence or stock entry.
          </p>

          {/* Address */}
          <div className="mt-4 flex items-start gap-2 text-sm text-slate-600 sm:text-[15px]">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
            <span>{STORE_INFO.shortAddress}</span>
          </div>

          {/* Action Buttons */}
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href={STORE_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-800 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-700 sm:w-auto sm:py-2.5"
            >
              <MapPin className="h-4 w-4" />
              <span>Get directions</span>
            </a>

            <a
              href={`tel:${STORE_INFO.primaryPhone.replace(/\s+/g, "")}`}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-emerald-700 bg-white px-5 py-3 text-sm font-semibold text-emerald-800 transition-colors hover:bg-emerald-50 sm:w-auto sm:py-2.5"
            >
              <Phone className="h-4 w-4" />
              <span>Call now</span>
            </a>
          </div>
        </div>

        {/* Right: Storefront & Public Compliance Card */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs lg:col-span-5">
          {/* Storefront Image Header */}
          <div className="relative h-40 w-full bg-slate-100 sm:h-44">
            <img
              src="/storefront.jpg"
              alt="New Vansh Medicose & Departmental Storefront"
              className="h-full w-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/25 to-transparent" />

            <div className="absolute left-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold text-slate-800 shadow-xs backdrop-blur-xs">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
              <span>100% Public Compliance Portal</span>
            </div>

            <div className="absolute inset-x-3.5 bottom-3.5 flex items-end justify-between gap-3">
              <div className="text-white">
                <p className="text-[11px] font-medium text-slate-200">
                  Licensed Retail Premises
                </p>
                <p className="text-sm font-bold leading-snug">
                  Shop No. 6, B-Block Market, Shiv Park
                </p>
              </div>
              <span className="shrink-0 rounded-full bg-emerald-600 px-3 py-1 text-[11px] font-semibold text-white shadow-xs">
                Sector 62
              </span>
            </div>
          </div>

          {/* License & Delivery Summary Rows */}
          <div className="p-4">
            <div className="divide-y divide-slate-100 text-xs">
              <div className="flex items-center justify-between gap-3 pb-2.5">
                <span className="text-slate-500">Form 20 (Allopathic)</span>
                <span className="font-mono font-bold text-slate-900">
                  {LICENSE_RECORDS[0].number}
                </span>
              </div>
              <div className="flex items-center justify-between gap-3 py-2.5">
                <span className="text-slate-500">Form 21 (Schedule C &amp; C1)</span>
                <span className="font-mono font-bold text-slate-900">
                  {LICENSE_RECORDS[1].number}
                </span>
              </div>
              <div className="flex items-center justify-between gap-3 pt-2.5">
                <span className="text-slate-500">Offer &amp; Delivery</span>
                <span className="text-right font-semibold text-emerald-700">
                  Free Home Delivery (9:30 AM – 10:00 PM)
                </span>
              </div>
            </div>

            <div className="mt-3 rounded-xl border border-slate-100 bg-slate-50/80 p-3 text-[11px] leading-relaxed text-slate-600">
              <span className="font-bold text-slate-900">
                Public Access Guarantee:
              </span>{" "}
              No sign-up, OTP, or login required. Every drug licence, pharmacist
              registration, and weekly stock record is open for public
              verification.
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
