"use client";

import React, { useState } from "react";
import {
  MapPin,
  Clock,
  Phone,
  Copy,
  Check,
  ExternalLink,
  Navigation,
  TrainFront,
  Cross,
  Trees,
} from "lucide-react";
import { STORE_INFO } from "@/data/outletData";

type MapViewMode = "landmark" | "embed";

const NEARBY_LANDMARKS = [
  { name: "Shiv Park", distance: "1 min walk", icon: Trees },
  { name: "Fortis Hospital", distance: "3 min drive", icon: Cross },
  { name: "Electronic City Metro", distance: "5 min drive", icon: TrainFront },
  { name: "NH-24 / DME", distance: "4 min drive", icon: Navigation },
];

export default function LocationSection() {
  const [copied, setCopied] = useState(false);
  const [mapMode, setMapMode] = useState<MapViewMode>("embed");

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(STORE_INFO.fullAddress);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="location"
      className="scroll-mt-20 border-t border-slate-200 py-12"
    >
      <div>
        <p className="text-xs font-medium tracking-wide text-slate-500">
          Store location · B-Block Market, Shiv Park, Sector 62, Noida
        </p>
        <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-[28px] sm:leading-tight">
          Visit {STORE_INFO.shortName}, Sector 62
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
          Located at Shop No. 6 in B-Block Market, Shiv Park, near Fortis
          Hospital in Sector 62. Call ahead to confirm prescription stock or open
          live turn-by-turn navigation in Google Maps.
        </p>
      </div>

      {/* Store Photograph & Neighborhood Map Grid */}
      <div className="mt-7 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2">
        {/* Store Photograph & Contact Card */}
        <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white">
          <div className="relative h-64 w-full shrink-0 bg-slate-100 sm:h-72">
            <img
              src="/storefront.jpg"
              alt="New Vansh Medicose & Departmental Store storefront in Sector 62 Noida"
              className="h-full w-full object-cover object-top"
            />
          </div>

          <div className="flex flex-1 flex-col justify-between p-6">
            <div>
            <p className="text-[11px] font-medium text-slate-400">
              Storefront view
            </p>
            <p className="mt-0.5 text-base font-bold text-slate-900">
              B-Block Market, Shiv Park · Sector 62
            </p>

            <div className="mt-5 space-y-3 border-t border-slate-100 pt-4 text-sm text-slate-700">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <span>{STORE_INFO.fullAddress}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-slate-400" />
                <span>{STORE_INFO.hours}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-emerald-600" />
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-semibold text-slate-900">
                  <a
                    href={`tel:${STORE_INFO.primaryPhone.replace(/\s+/g, "")}`}
                    className="hover:text-emerald-700"
                  >
                    {STORE_INFO.primaryPhone}
                  </a>
                  <span className="text-slate-300">·</span>
                  <a
                    href={`tel:${STORE_INFO.secondaryPhone.replace(/\s+/g, "")}`}
                    className="text-slate-700 hover:text-emerald-700"
                  >
                    {STORE_INFO.secondaryPhone}
                  </a>
                </div>
              </div>
            </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={STORE_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald-500"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>

              <button
                type="button"
                onClick={handleCopyAddress}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-medium text-slate-800 transition-colors hover:bg-slate-50"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-600" />
                    <span className="text-emerald-700">Address copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-slate-500" />
                    <span>Copy address</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Neighborhood Reference Map Card */}
        <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-6 py-4">
            <div>
              <h3 className="text-sm font-bold text-slate-900">
                Sector 62 Noida — Neighborhood Map
              </h3>
              <p className="mt-0.5 text-xs text-slate-500">
                Near Fortis Hospital · 28.6198° N, 77.3703° E
              </p>
            </div>

            <div className="flex items-center gap-2">
              <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5 text-[11px] font-medium">
                <button
                  type="button"
                  onClick={() => setMapMode("embed")}
                  className={`rounded-md px-2.5 py-1 transition-colors ${
                    mapMode === "embed"
                      ? "bg-white font-semibold text-emerald-700 shadow-xs"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  Live Google Map
                </button>
                <button
                  type="button"
                  onClick={() => setMapMode("landmark")}
                  className={`rounded-md px-2.5 py-1 transition-colors ${
                    mapMode === "landmark"
                      ? "bg-white font-semibold text-emerald-700 shadow-xs"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  Landmark Map
                </button>
              </div>

              <a
                href={STORE_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-emerald-700 hover:text-emerald-800"
              >
                <span>Open</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="flex flex-1 flex-col justify-between p-5">
            {mapMode === "embed" ? (
              <div className="flex-1 overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
                <iframe
                  title="New Vansh Medicose & Departmental Store Google Map"
                  src="https://maps.google.com/maps?q=28.6198008,77.3703253&z=16&output=embed"
                  className="h-[280px] w-full border-0 sm:h-full sm:min-h-[340px]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            ) : (
              <div className="flex flex-1 items-center overflow-hidden rounded-xl border border-slate-200 bg-slate-50/70">
                <svg
                  viewBox="0 0 600 340"
                  className="h-auto w-full"
                  role="img"
                  aria-label="Stylized Sector 62 Noida neighborhood map showing New Vansh Medicose near Shiv Park and Fortis Hospital"
                >
                  {/* Background */}
                  <rect width="600" height="340" fill="#f8fafc" />

                  {/* Subtle neighborhood grid */}
                  <g stroke="#e2e8f0" strokeWidth="1">
                    <line x1="0" y1="85" x2="600" y2="85" />
                    <line x1="0" y1="255" x2="600" y2="255" />
                    <line x1="185" y1="0" x2="185" y2="340" />
                    <line x1="415" y1="0" x2="415" y2="340" />
                  </g>

                  {/* NH-24 / Delhi-Meerut Expressway (diagonal top-right) */}
                  <path
                    d="M 455 -10 L 615 160"
                    stroke="#cbd5e1"
                    strokeWidth="22"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 455 -10 L 615 160"
                    stroke="#f8fafc"
                    strokeWidth="1.5"
                    strokeDasharray="6 6"
                  />
                  <g transform="translate(500, 42) rotate(42)">
                    <rect
                      x="-46"
                      y="-10"
                      width="92"
                      height="20"
                      rx="6"
                      fill="#0f172a"
                    />
                    <text
                      x="0"
                      y="3.5"
                      textAnchor="middle"
                      className="fill-white text-[9px] font-semibold"
                    >
                      NH-24 / DME
                    </text>
                  </g>

                  {/* Blue Line Metro Track along bottom-right */}
                  <path
                    d="M 415 290 L 585 290"
                    stroke="#3b82f6"
                    strokeWidth="3"
                    strokeDasharray="6 4"
                  />
                  <circle cx="515" cy="290" r="6" fill="#2563eb" />
                  <circle cx="515" cy="290" r="2.5" fill="#ffffff" />
                  <text
                    x="515"
                    y="312"
                    textAnchor="middle"
                    className="fill-slate-700 text-[10px] font-semibold"
                  >
                    Electronic City Metro
                  </text>

                  {/* Shiv Park (Top Left) */}
                  <rect
                    x="28"
                    y="24"
                    width="140"
                    height="92"
                    rx="14"
                    fill="#dcfce7"
                    stroke="#bbf7d0"
                  />
                  <text
                    x="98"
                    y="66"
                    textAnchor="middle"
                    className="fill-emerald-900 text-[12px] font-bold"
                  >
                    Shiv Park
                  </text>
                  <text
                    x="98"
                    y="82"
                    textAnchor="middle"
                    className="fill-emerald-700 text-[10px]"
                  >
                    Sector 62 · Green Belt
                  </text>

                  {/* B-Block Market (Top Center) */}
                  <rect
                    x="204"
                    y="24"
                    width="192"
                    height="82"
                    rx="14"
                    fill="#e2e8f0"
                    opacity="0.7"
                  />
                  <text
                    x="300"
                    y="58"
                    textAnchor="middle"
                    className="fill-slate-800 text-[12px] font-bold"
                  >
                    B-Block Market
                  </text>
                  <text
                    x="300"
                    y="74"
                    textAnchor="middle"
                    className="fill-slate-500 text-[10px]"
                  >
                    Shop No. 6 · Shiv Park
                  </text>

                  {/* Sector 62 Dividing Road (Horizontal Main Artery) */}
                  <line
                    x1="16"
                    y1="176"
                    x2="584"
                    y2="176"
                    stroke="#cbd5e1"
                    strokeWidth="16"
                    strokeLinecap="round"
                  />
                  <line
                    x1="16"
                    y1="176"
                    x2="584"
                    y2="176"
                    stroke="#ffffff"
                    strokeWidth="1.5"
                    strokeDasharray="8 8"
                  />
                  <text
                    x="102"
                    y="196"
                    textAnchor="middle"
                    className="fill-slate-500 text-[10px] font-medium"
                  >
                    Sector 62 Dividing Rd
                  </text>
                  <text
                    x="498"
                    y="196"
                    textAnchor="middle"
                    className="fill-slate-500 text-[10px] font-medium"
                  >
                    Towards Noida Sec 62 IT Park
                  </text>

                  {/* Khora / Sector 62A (Bottom Left) */}
                  <rect
                    x="28"
                    y="222"
                    width="140"
                    height="88"
                    rx="14"
                    fill="#e2e8f0"
                    opacity="0.65"
                  />
                  <text
                    x="98"
                    y="264"
                    textAnchor="middle"
                    className="fill-slate-700 text-[11px] font-semibold"
                  >
                    Khora / Sec 62A
                  </text>
                  <text
                    x="98"
                    y="280"
                    textAnchor="middle"
                    className="fill-slate-500 text-[10px]"
                  >
                    Residential Access
                  </text>

                  {/* Fortis Hospital (Bottom Center) */}
                  <rect
                    x="204"
                    y="222"
                    width="192"
                    height="88"
                    rx="14"
                    fill="#f1f5f9"
                    stroke="#cbd5e1"
                  />
                  <circle cx="242" cy="266" r="12" fill="#fee2e2" />
                  <path
                    d="M242 260 v12 M236 266 h12"
                    stroke="#dc2626"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  <text
                    x="314"
                    y="262"
                    textAnchor="middle"
                    className="fill-slate-900 text-[12px] font-bold"
                  >
                    Fortis Hospital
                  </text>
                  <text
                    x="314"
                    y="278"
                    textAnchor="middle"
                    className="fill-slate-500 text-[10px]"
                  >
                    Nearby Landmark · Sec 62
                  </text>

                  {/* Dashed connector from store pin to road/Fortis */}
                  <line
                    x1="300"
                    y1="148"
                    x2="300"
                    y2="222"
                    stroke="#059669"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                  />

                  {/* Store Pin Card */}
                  <g transform="translate(184, 114)">
                    <rect
                      x="0"
                      y="0"
                      width="232"
                      height="44"
                      rx="12"
                      fill="#064e3b"
                      stroke="#10b981"
                      strokeWidth="1.5"
                    />
                    <circle cx="24" cy="22" r="12" fill="#10b981" />
                    <path
                      d="M24 16 v12 M18 22 h12"
                      stroke="#ffffff"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                    <text
                      x="44"
                      y="19"
                      className="fill-white text-[11px] font-bold"
                    >
                      New Vansh Medicose
                    </text>
                    <text
                      x="44"
                      y="33"
                      className="fill-emerald-200 text-[10px]"
                    >
                      Sec 62 · {STORE_INFO.primaryPhoneDisplay}
                    </text>
                  </g>

                  {/* Compass Rose */}
                  <g transform="translate(566, 26)">
                    <circle
                      cx="0"
                      cy="0"
                      r="14"
                      fill="#ffffff"
                      stroke="#cbd5e1"
                    />
                    <text
                      x="0"
                      y="3.5"
                      textAnchor="middle"
                      className="fill-slate-700 text-[10px] font-bold"
                    >
                      N
                    </text>
                  </g>
                </svg>
              </div>
            )}

            {/* Nearby Landmark Chips */}
            <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {NEARBY_LANDMARKS.map((lm) => {
                const Icon = lm.icon;
                return (
                  <div
                    key={lm.name}
                    className="rounded-xl border border-slate-100 bg-slate-50/80 px-3 py-2"
                  >
                    <div className="flex items-center gap-1.5 text-emerald-700">
                      <Icon className="h-3.5 w-3.5 shrink-0" />
                      <span className="truncate text-[11px] font-semibold text-slate-800">
                        {lm.name}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[10px] text-slate-500">
                      {lm.distance}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
