import React from "react";
import { PHARMACISTS } from "@/data/outletData";

export default function PharmacistSection() {
  return (
    <section id="pharmacists" className="scroll-mt-20 border-t border-slate-200 py-12">
      <div>
        <p className="text-xs font-medium tracking-wide text-slate-500">
          UP State Pharmacy Council · Sample duty roster
        </p>
        <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-[28px] sm:leading-tight">
          Registered pharmacist on duty
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
          Under Rule 65(2) of the Drugs Rules, prescription medicines at this
          outlet are dispensed strictly under the personal supervision of a
          registered pharmacist.
        </p>
      </div>

      <div className="mt-7 grid grid-cols-1 gap-5 lg:grid-cols-2">
        {PHARMACISTS.map((person) => (
          <div
            key={person.id}
            className="rounded-2xl border border-slate-200 bg-white p-6"
          >
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-sm font-semibold text-emerald-700 ring-1 ring-emerald-200/80">
                {person.initials}
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500">
                  {person.role}
                </p>
                <h3 className="mt-0.5 text-lg font-bold text-slate-900">
                  {person.name}
                </h3>
                <p className="mt-0.5 text-xs text-slate-500">
                  {person.qualification}
                </p>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <p className="text-[11px] font-medium text-slate-500">
                  Registration number (sample)
                </p>
                <p className="mt-0.5 font-mono text-xs font-bold text-slate-900">
                  {person.registrationNumber}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-medium text-slate-500">
                  Languages
                </p>
                <p className="mt-0.5 text-xs font-medium text-slate-800">
                  {person.languages}
                </p>
              </div>
            </div>

            <div className="mt-4">
              <p className="text-[11px] font-medium text-slate-500">Council</p>
              <p className="mt-0.5 text-xs font-medium text-slate-800">
                {person.council}
              </p>
            </div>

            <div className="mt-4">
              <p className="text-[11px] font-medium text-slate-500">
                Duty hours
              </p>
              <p className="mt-0.5 text-xs font-semibold text-slate-800">
                {person.dutyHours}
              </p>
            </div>

            <div className="mt-5 border-t border-slate-100 pt-4">
              <p className="text-[11px] font-semibold text-slate-700">
                Key responsibilities
              </p>
              <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {person.responsibilities.map((resp) => (
                  <p key={resp} className="text-xs text-slate-600">
                    {resp}
                  </p>
                ))}
              </div>
            </div>

            <div className="mt-4 border-t border-slate-100 pt-3">
              <p className="text-[11px] text-slate-400">
                {person.verifiedNote}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
