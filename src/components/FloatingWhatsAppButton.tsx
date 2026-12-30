import React from "react";
import { MessageCircle } from "lucide-react";
import { STORE_INFO } from "@/data/outletData";

const WHATSAPP_NUMBER = "919891511817";

const PREFILLED_MESSAGE = [
  `Hello ${STORE_INFO.shortName} Pharmacy,`,
  "I would like to place a medicine order / prescription request.",
  "",
  "*Name:* ",
  "*Phone / Address:* ",
  "*Fulfillment:* Home Delivery / Store Pickup",
  "*Medicines / Notes:* (Attaching prescription photo or typing list below)",
].join("\n");

export default function FloatingWhatsAppButton() {
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    PREFILLED_MESSAGE
  )}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Order on WhatsApp"
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2.5 rounded-full bg-emerald-600 px-4 py-3 text-xs font-semibold text-white shadow-lg shadow-emerald-950/20 ring-1 ring-emerald-500/50 transition-all hover:bg-emerald-700 hover:shadow-xl sm:bottom-6 sm:right-6 sm:px-5 sm:py-3 sm:text-sm"
    >
      <MessageCircle className="h-4 w-4 shrink-0 sm:h-5 sm:w-5" />
      <span>Order on WhatsApp</span>
    </a>
  );
}
