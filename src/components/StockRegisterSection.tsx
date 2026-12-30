"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  ArrowUpDown,
  Search,
  X,
  ThermometerSnowflake,
  ShieldAlert,
} from "lucide-react";
import {
  MedicineCategory,
  STOCK_ITEMS,
  StockItem,
} from "@/data/outletData";

type SortKey = "brandName" | "expirySortKey" | "units" | "mrp";
type SortDir = "asc" | "desc";

const CATEGORIES: MedicineCategory[] = [
  "All",
  "Allopathic",
  "Cold-Chain",
  "Schedule H1",
  "Ayurvedic",
  "Surgical & OTC",
];

export default function StockRegisterSection() {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] =
    useState<MedicineCategory>("All");
  const [sortKey, setSortKey] = useState<SortKey>("brandName");
  const [sortDir, setSortDir] = useState<SortDir>("asc");
  const [selectedItem, setSelectedItem] = useState<StockItem | null>(null);

  useEffect(() => {
    if (!selectedItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedItem(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedItem]);

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir((prev) => (prev === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir("asc");
    }
  };

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();

    const list = STOCK_ITEMS.filter((item) => {
      const matchesCategory =
        selectedCategory === "All" ||
        item.categories.includes(selectedCategory);

      if (!matchesCategory) return false;
      if (!q) return true;

      return (
        item.brandName.toLowerCase().includes(q) ||
        item.composition.toLowerCase().includes(q) ||
        item.manufacturer.toLowerCase().includes(q) ||
        item.hsn.toLowerCase().includes(q) ||
        item.batchNo.toLowerCase().includes(q) ||
        item.schedule.toLowerCase().includes(q)
      );
    });

    list.sort((a, b) => {
      let cmp = 0;
      if (sortKey === "brandName") {
        cmp = a.brandName.localeCompare(b.brandName);
      } else if (sortKey === "expirySortKey") {
        cmp = a.expirySortKey - b.expirySortKey;
      } else if (sortKey === "units") {
        cmp = a.units - b.units;
      } else {
        cmp = a.mrp - b.mrp;
      }
      return sortDir === "asc" ? cmp : -cmp;
    });

    return list;
  }, [query, selectedCategory, sortKey, sortDir]);

  return (
    <section
      id="stock"
      className="scroll-mt-20 border-t border-slate-200 py-12"
    >
      <div>
        <p className="text-xs font-medium tracking-wide text-slate-500">
          Batch-tracked retail inventory · Sample snapshot (16 SKUs)
        </p>
        <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-[28px] sm:leading-tight">
          Sample medicine stock &amp; batch register
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
          Search by brand name, salt composition, manufacturer, HSN, or batch
          number. Click any row to inspect full storage and prescription rules.
        </p>
      </div>

      {/* Search Bar & Category Filter Pills */}
      <div className="mt-6 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative w-full lg:max-w-sm">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search medicine, salt, batch, or HSN..."
            className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-9 text-sm text-slate-800 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/15"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded p-0.5 text-slate-400 hover:text-slate-600"
              aria-label="Clear search"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <div
          role="tablist"
          aria-label="Medicine categories"
          className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-slate-200 bg-white p-1"
        >
          {CATEGORIES.map((category) => {
            const isSelected = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedCategory(category)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  isSelected
                    ? "bg-emerald-600 text-white shadow-xs"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Mobile Card List (< md) */}
      <div className="mt-5 space-y-3 md:hidden">
        {filteredItems.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white px-5 py-10 text-center text-sm text-slate-500">
            No matching medicines found
            {selectedCategory !== "All" ? ` in ${selectedCategory}` : ""}
            {query ? ` for “${query}”` : ""}.
          </div>
        ) : (
          filteredItems.map((item) => {
            const isLowStock = item.units <= 10;
            return (
              <button
                key={`mobile-${item.id}`}
                type="button"
                onClick={() => setSelectedItem(item)}
                className="w-full rounded-2xl border border-slate-200 bg-white p-4 text-left transition-colors hover:border-emerald-500"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-slate-900">
                      {item.brandName}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500">
                      {item.composition} · {item.manufacturer}
                    </p>
                  </div>
                  <span
                    className={`shrink-0 text-xs font-semibold ${
                      isLowStock ? "text-amber-600" : "text-emerald-700"
                    }`}
                  >
                    {isLowStock ? "Low Stock" : "In Stock"}
                  </span>
                </div>

                <div className="mt-3 grid grid-cols-3 gap-2 border-t border-slate-100 pt-3 text-xs">
                  <div>
                    <p className="text-[10px] text-slate-400">Batch / Exp</p>
                    <p className="font-mono font-medium text-slate-800">
                      {item.batchNo}
                    </p>
                    <p className="text-[11px] text-slate-500">{item.expiry}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-400">Units</p>
                    <p className="font-mono font-semibold text-slate-900">
                      {item.units}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] text-slate-400">MRP</p>
                    <p className="font-mono font-semibold text-slate-900">
                      ₹{item.mrp.toFixed(2)}
                    </p>
                  </div>
                </div>
              </button>
            );
          })
        )}
      </div>

      {/* Desktop Table (>= md) */}
      <div className="mt-5 hidden overflow-hidden rounded-2xl border border-slate-200 bg-white md:block">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] border-collapse text-left">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/70 text-xs font-medium text-slate-600">
                <th className="px-5 py-3.5">
                  <button
                    type="button"
                    onClick={() => handleSort("brandName")}
                    className="group inline-flex items-center gap-1.5 font-medium text-slate-600 transition-colors hover:text-black"
                  >
                    <span>Medicine &amp; composition</span>
                    <ArrowUpDown className="h-3.5 w-3.5 text-slate-400 transition-colors group-hover:text-black" />
                  </button>
                </th>
                <th className="px-4 py-3.5 font-medium text-slate-600">
                  Schedule
                </th>
                <th className="px-4 py-3.5 font-medium text-slate-600">
                  Batch No.
                </th>
                <th className="px-4 py-3.5">
                  <button
                    type="button"
                    onClick={() => handleSort("expirySortKey")}
                    className="group inline-flex items-center gap-1.5 font-medium text-slate-600 transition-colors hover:text-black"
                  >
                    <span>Expiry</span>
                    <ArrowUpDown className="h-3.5 w-3.5 text-slate-400 transition-colors group-hover:text-black" />
                  </button>
                </th>
                <th className="px-4 py-3.5 text-right">
                  <button
                    type="button"
                    onClick={() => handleSort("units")}
                    className="group inline-flex items-center justify-end gap-1.5 font-medium text-slate-600 transition-colors hover:text-black"
                  >
                    <span>Units</span>
                    <ArrowUpDown className="h-3.5 w-3.5 text-slate-400 transition-colors group-hover:text-black" />
                  </button>
                </th>
                <th className="px-4 py-3.5 text-right">
                  <button
                    type="button"
                    onClick={() => handleSort("mrp")}
                    className="group inline-flex items-center justify-end gap-1.5 font-medium text-slate-600 transition-colors hover:text-black"
                  >
                    <span>MRP (₹)</span>
                    <ArrowUpDown className="h-3.5 w-3.5 text-slate-400 transition-colors group-hover:text-black" />
                  </button>
                </th>
                <th className="px-5 py-3.5 font-medium text-slate-600">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {filteredItems.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    className="px-5 py-10 text-center text-sm text-slate-500"
                  >
                    No matching medicines found
                    {selectedCategory !== "All"
                      ? ` in ${selectedCategory}`
                      : ""}
                    {query ? ` for “${query}”` : ""}.
                  </td>
                </tr>
              ) : (
                filteredItems.map((item) => {
                  const isLowStock = item.units <= 10;
                  return (
                    <tr
                      key={item.id}
                      onClick={() => setSelectedItem(item)}
                      className="cursor-pointer transition-colors hover:bg-slate-50/80"
                    >
                      <td className="px-5 py-4 align-top">
                        <p className="font-semibold text-slate-900">
                          {item.brandName}
                        </p>
                        <p className="mt-0.5 text-xs text-slate-500">
                          {item.composition} · {item.manufacturer}
                        </p>
                      </td>
                      <td className="px-4 py-4 align-top text-xs text-slate-600">
                        <span className="inline-block max-w-[125px] leading-snug">
                          {item.schedule}
                        </span>
                      </td>
                      <td className="px-4 py-4 align-top font-mono text-xs font-medium text-slate-700">
                        {item.batchNo}
                      </td>
                      <td className="px-4 py-4 align-top text-xs whitespace-nowrap text-slate-600">
                        {item.expiry}
                      </td>
                      <td className="px-4 py-4 align-top text-right font-mono text-xs font-semibold text-slate-900">
                        {item.units}
                      </td>
                      <td className="px-4 py-4 align-top text-right font-mono text-xs font-medium whitespace-nowrap text-slate-800">
                        ₹{item.mrp.toFixed(2)}
                      </td>
                      <td className="px-5 py-4 align-top text-xs font-semibold whitespace-nowrap">
                        <span
                          className={
                            isLowStock ? "text-amber-600" : "text-emerald-700"
                          }
                        >
                          {isLowStock ? "Low Stock" : "In Stock"}
                        </span>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Medicine Row Detail Modal */}
      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedItem.brandName} storage and prescription details`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-[2px]"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-emerald-700">
                  {selectedItem.schedule} · HSN {selectedItem.hsn}
                </p>
                <h3 className="mt-1 text-lg font-bold text-slate-900">
                  {selectedItem.brandName}
                </h3>
                <p className="mt-0.5 text-xs text-slate-500">
                  {selectedItem.composition} · {selectedItem.manufacturer}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
                aria-label="Close modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:grid-cols-4">
              <div>
                <p className="text-[11px] text-slate-500">Batch No.</p>
                <p className="mt-0.5 font-mono text-xs font-bold text-slate-900">
                  {selectedItem.batchNo}
                </p>
              </div>
              <div>
                <p className="text-[11px] text-slate-500">Expiry</p>
                <p className="mt-0.5 text-xs font-semibold text-slate-800">
                  {selectedItem.expiry}
                </p>
              </div>
              <div>
                <p className="text-[11px] text-slate-500">Stock Units</p>
                <p className="mt-0.5 font-mono text-xs font-bold text-slate-900">
                  {selectedItem.units}
                </p>
              </div>
              <div>
                <p className="text-[11px] text-slate-500">MRP</p>
                <p className="mt-0.5 font-mono text-xs font-bold text-slate-900">
                  ₹{selectedItem.mrp.toFixed(2)}
                </p>
              </div>
            </div>

            <div className="mt-4 space-y-3 text-xs leading-relaxed">
              <div className="flex items-start gap-2.5 rounded-xl border border-slate-100 bg-slate-50/50 p-3">
                <ThermometerSnowflake className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <div>
                  <p className="font-semibold text-slate-800">Storage Rule</p>
                  <p className="mt-0.5 text-slate-600">
                    {selectedItem.storageRule}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2.5 rounded-xl border border-slate-100 bg-slate-50/50 p-3">
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <div>
                  <p className="font-semibold text-slate-800">
                    Dispensing &amp; Prescription Rule
                  </p>
                  <p className="mt-0.5 text-slate-600">
                    {selectedItem.prescriptionRule}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-5 flex justify-end border-t border-slate-100 pt-4">
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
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
