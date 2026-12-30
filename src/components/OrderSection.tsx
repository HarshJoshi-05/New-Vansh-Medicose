"use client";

import React, { useMemo, useState } from "react";
import {
  Camera,
  Home,
  MessageCircle,
  Send,
  Store,
} from "lucide-react";
import { STORE_INFO } from "@/data/outletData";

type FulfillmentType = "Home Delivery" | "Store Pickup";

const WHATSAPP_NUMBER = "919891511817";

export default function OrderSection() {
  const [customerName, setCustomerName] = useState("");
  const [phoneOrAddress, setPhoneOrAddress] = useState("");
  const [fulfillment, setFulfillment] =
    useState<FulfillmentType>("Home Delivery");
  const [notes, setNotes] = useState("");

  const messageText = useMemo(() => {
    const nameLine = customerName.trim() || "(Not provided)";
    const addressLine = phoneOrAddress.trim() || "(Not provided)";
    const notesLine =
      notes.trim() || "Will share prescription photo next.";

    return [
      `Hello ${STORE_INFO.shortName} Pharmacy,`,
      "I would like to place a medicine order / prescription request.",
      "",
      `*Name:* ${nameLine}`,
      `*Phone / Flat & Tower:* ${addressLine}`,
      `*Fulfillment:* ${fulfillment}`,
      `*Medicines / Notes:* ${notesLine}`,
      "",
      "_(Please confirm availability, discount, and estimated ready/delivery time.)_",
    ].join("\n");
  }, [customerName, phoneOrAddress, fulfillment, notes]);

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    messageText
  )}`;

  return (
    <section
      id="order"
      className="scroll-mt-20 border-t border-slate-200 py-12"
    >
      <div>
        <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-[28px] sm:leading-tight">
          WhatsApp Prescription &amp; Quick-Order Builder
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
          Build a clean order message in seconds — no account, password, or
          server data storage. Clicking Send opens WhatsApp directly to{" "}
          <span className="font-semibold text-slate-900">
            {STORE_INFO.primaryPhone}
          </span>
          .
        </p>
      </div>

      <div className="mt-7 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
        {/* Left: Order Form */}
        <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-6">
          <div className="space-y-5">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="order-customer-name"
                  className="block text-xs font-semibold text-slate-800"
                >
                  Customer Name
                </label>
                <input
                  id="order-customer-name"
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="e.g., Ananya Sharma"
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600/15"
                />
              </div>

              <div>
                <label
                  htmlFor="order-phone-address"
                  className="block text-xs font-semibold text-slate-800"
                >
                  Phone / Flat &amp; Tower
                </label>
                <input
                  id="order-phone-address"
                  type="text"
                  value={phoneOrAddress}
                  onChange={(e) => setPhoneOrAddress(e.target.value)}
                  placeholder="e.g., B-Block, Shiv Park, Sector 62 Noida"
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600/15"
                />
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold text-slate-800">
                Fulfillment Type
              </p>
              <div className="mt-1.5 grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setFulfillment("Home Delivery")}
                  className={`inline-flex items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-semibold transition-colors ${
                    fulfillment === "Home Delivery"
                      ? "border-emerald-600 bg-emerald-50/80 text-emerald-800"
                      : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  }`}
                >
                  <Home className="h-4 w-4" />
                  <span>Home Delivery</span>
                </button>

                <button
                  type="button"
                  onClick={() => setFulfillment("Store Pickup")}
                  className={`inline-flex items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-semibold transition-colors ${
                    fulfillment === "Store Pickup"
                      ? "border-emerald-600 bg-emerald-50/80 text-emerald-800"
                      : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  }`}
                >
                  <Store className="h-4 w-4" />
                  <span>Store Pickup</span>
                </button>
              </div>
            </div>

            <div>
              <label
                htmlFor="order-medicine-notes"
                className="block text-xs font-semibold text-slate-800"
              >
                Medicine List or Notes
              </label>
              <textarea
                id="order-medicine-notes"
                rows={4}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder={
                  "e.g.,\n1. Paracetamol 650mg - 1 strip\n2. Vitamin D3 60K - 1 pack\n(Or leave blank if attaching a prescription photo)"
                }
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600/15"
              />
            </div>

            <div className="flex items-start gap-2.5 rounded-xl border border-emerald-200/80 bg-emerald-50/60 px-4 py-3 text-xs leading-relaxed text-emerald-900">
              <Camera className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
              <p>
                <span className="font-semibold">Prescription reminder:</span>{" "}
                You can attach your doctor&apos;s prescription photo directly in
                WhatsApp after clicking Send.
              </p>
            </div>
          </div>

          <div className="mt-5">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-700"
            >
              <Send className="h-4 w-4" />
              <span>Send Order on WhatsApp</span>
            </a>
          </div>
        </div>

        {/* Right: Live WhatsApp Preview */}
        <div className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white lg:col-span-6">
          <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-5 py-4">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200/80">
                <MessageCircle className="h-4 w-4" />
              </span>
              <div>
                <p className="text-xs font-bold text-slate-900">
                  Live Message Preview
                </p>
                <p className="font-mono text-[11px] text-slate-500">
                  wa.me/{WHATSAPP_NUMBER}
                </p>
              </div>
            </div>

            <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 ring-1 ring-emerald-200/80">
              Ready
            </span>
          </div>

          <div className="flex-1 bg-[#f2efe9] p-5 sm:p-6">
            <div className="rounded-2xl rounded-tl-sm border border-emerald-200/90 bg-[#d9fdd3] p-4 text-xs leading-relaxed text-slate-800 shadow-2xs sm:p-5">
              <p className="whitespace-pre-wrap font-sans">{messageText}</p>
            </div>
          </div>

          <div className="border-t border-slate-100 bg-white px-5 py-3.5">
            <p className="text-xs font-semibold text-slate-800">
              Fast local fulfillment across Sector 62, Noida
            </p>
            <div className="mt-1 flex flex-wrap items-center gap-2 text-[11px] text-slate-500">
              <span>
                Genuine Medicines &amp; Departmental Essentials · Local Delivery
                in Sector 62 &amp; Nearby
              </span>
              <span className="rounded bg-amber-50 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-amber-700 ring-1 ring-amber-200/70">
                SAMPLE
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
