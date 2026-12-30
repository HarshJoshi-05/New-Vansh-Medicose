import React from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import LicensesSection from "@/components/LicensesSection";
import PharmacistSection from "@/components/PharmacistSection";
import StockRegisterSection from "@/components/StockRegisterSection";
import OrderSection from "@/components/OrderSection";
import ReviewsSection from "@/components/ReviewsSection";
import CounterQrSection from "@/components/CounterQrSection";
import LocationSection from "@/components/LocationSection";
import Footer from "@/components/Footer";
import FloatingWhatsAppButton from "@/components/FloatingWhatsAppButton";

export default function HomePage() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-[#f4f7f5]">
      <Navbar />

      <main className="mx-auto w-full max-w-[1440px] px-4 py-8 sm:px-10 sm:py-12 lg:px-20">
        {/* Top Hero / Outlet Header */}
        <HeroSection />

        <div className="border-t border-slate-200" />

        {/* Section 1: Retail drug licenses & statutory registrations */}
        <LicensesSection />

        {/* Section 2: Registered pharmacist on duty */}
        <PharmacistSection />

        {/* Section 3: Sample medicine stock & batch register */}
        <StockRegisterSection />

        {/* Section 4: WhatsApp Prescription & Quick-Order Builder */}
        <OrderSection />

        {/* Section 5: New Vansh Medicose - Sector 62 Google reviews */}
        <ReviewsSection />

        {/* Section 6: Counter QR */}
        <CounterQrSection />

        {/* Section 7: Visit New Vansh Medicose, Sector 62 + Reference Map */}
        <LocationSection />
      </main>

      <Footer />
      <FloatingWhatsAppButton />
    </div>
  );
}
