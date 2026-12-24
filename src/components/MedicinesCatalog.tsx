"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  Phone,
  Search,
  X,
} from "lucide-react";
import { StatusBadge } from "@/components/StatusBadge";
import {
  MEDICINE_CATEGORIES,
  MEDICINES,
  formatINR,
  type MedicineCategory,
  type StockStatus,
} from "@/data/medicines";
import { SITE_CONFIG, getWhatsAppUrl } from "@/data/site";

type AvailabilityFilter = "All" | StockStatus;
type SortOption = "name-asc" | "mrp-asc";

const ITEMS_PER_PAGE = 8;

function fuzzyMatches(text: string, query: string): boolean {
  const normalizedText = text.toLowerCase();
  const tokens = query
    .toLowerCase()
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  if (tokens.length === 0) return true;

  return tokens.every((token) => {
    if (normalizedText.includes(token)) return true;
    // Subsequence check for light typo/fuzzy matching
    let tIdx = 0;
    for (let i = 0; i < normalizedText.length && tIdx < token.length; i++) {
      if (normalizedText[i] === token[tIdx]) {
        tIdx++;
      }
    }
    return tIdx === token.length && token.length >= 3;
  });
}

export function MedicinesCatalog() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") ?? "";

  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState<"All" | MedicineCategory>("All");
  const [availability, setAvailability] = useState<AvailabilityFilter>("All");
  const [sortBy, setSortBy] = useState<SortOption>("name-asc");
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    setSearchQuery(initialQuery);
    setCurrentPage(1);
  }, [initialQuery]);

  const filteredMedicines = useMemo(() => {
    const filtered = MEDICINES.filter((item) => {
      if (selectedCategory !== "All" && item.category !== selectedCategory) {
        return false;
      }
      if (availability !== "All" && item.status !== availability) {
        return false;
      }
      return fuzzyMatches(`${item.name} ${item.category} ${item.packSize}`, searchQuery);
    });

    return filtered.sort((a, b) => {
      if (sortBy === "mrp-asc") {
        return a.mrp - b.mrp;
      }
      return a.name.localeCompare(b.name);
    });
  }, [searchQuery, selectedCategory, availability, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredMedicines.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedItems = filteredMedicines.slice(
    (safePage - 1) * ITEMS_PER_PAGE,
    safePage * ITEMS_PER_PAGE
  );

  function handleCategoryChange(cat: "All" | MedicineCategory) {
    setSelectedCategory(cat);
    setCurrentPage(1);
  }

  function handleAvailabilityChange(status: AvailabilityFilter) {
    setAvailability(status);
    setCurrentPage(1);
  }

  function handleClearFilters() {
    setSearchQuery("");
    setSelectedCategory("All");
    setAvailability("All");
    setSortBy("name-asc");
    setCurrentPage(1);
  }

  return (
    <div className="space-y-6">
      {/* Search, Availability & Sort Controls */}
      <div className="rounded-[10px] border border-[#D2E0EF] bg-[#F3F8FD] p-4 sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1">
            <label htmlFor="medicine-filter-search" className="sr-only">
              Search medicine name
            </label>
            <Search
              className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#50627C]"
              aria-hidden="true"
            />
            <input
              id="medicine-filter-search"
              type="search"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search by medicine name (e.g., Betadine, Becosules, Bandage)..."
              className="w-full rounded-[10px] border border-[#D2E0EF] bg-white py-2.5 pl-11 pr-10 text-sm text-[#10233F] placeholder:text-[#50627C] focus:border-[#0B5FB5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B5FB5] focus-visible:ring-offset-2"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setCurrentPage(1);
                }}
                aria-label="Clear search query"
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-[10px] p-1 text-[#50627C] hover:text-[#10233F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B5FB5]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div
              role="group"
              aria-label="Filter by availability"
              className="flex flex-wrap items-center gap-2"
            >
              {(["All", "In Stock", "Low Stock"] as const).map((status) => {
                const active = availability === status;
                return (
                  <button
                    key={status}
                    type="button"
                    onClick={() => handleAvailabilityChange(status)}
                    aria-pressed={active}
                    className={`rounded-[10px] px-4 py-2 text-sm font-medium transition-colors duration-150 motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B5FB5] focus-visible:ring-offset-2 ${
                      active
                        ? "bg-[#0B5FB5] text-white"
                        : "border border-[#D2E0EF] bg-white text-[#10233F] hover:bg-[#E6F1FC]"
                    }`}
                  >
                    {status}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <label htmlFor="medicine-sort" className="sr-only">
                Sort medicines
              </label>
              <ArrowUpDown className="h-4 w-4 text-[#50627C]" aria-hidden="true" />
              <select
                id="medicine-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="rounded-[10px] border border-[#D2E0EF] bg-white px-4 py-2 text-sm font-medium text-[#10233F] focus:border-[#0B5FB5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B5FB5] focus-visible:ring-offset-2"
              >
                <option value="name-asc">Name A–Z</option>
                <option value="mrp-asc">MRP Low–High</option>
              </select>
            </div>
          </div>
        </div>

        {/* Category Filter Pills (10px radius) */}
        <div
          role="group"
          aria-label="Filter by category"
          className="mt-4 flex flex-wrap items-center gap-2 border-t border-[#D2E0EF] pt-4"
        >
          {MEDICINE_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => handleCategoryChange(category)}
                aria-pressed={active}
                className={`rounded-[10px] px-4 py-2 text-sm font-medium transition-colors duration-150 motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B5FB5] focus-visible:ring-offset-2 ${
                  active
                    ? "bg-[#0A2A57] text-white"
                    : "border border-[#D2E0EF] bg-white text-[#50627C] hover:bg-[#E6F1FC] hover:text-[#10233F]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Count */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-[#50627C]">
        <p>
          Showing{" "}
          <span className="font-semibold text-[#10233F]">
            {filteredMedicines.length}
          </span>{" "}
          {filteredMedicines.length === 1 ? "medicine" : "medicines"}
          {searchQuery.trim() ? ` matching "${searchQuery.trim()}"` : ""}
        </p>
        {(searchQuery || selectedCategory !== "All" || availability !== "All") && (
          <button
            type="button"
            onClick={handleClearFilters}
            className="rounded-[10px] px-3 py-1.5 text-sm font-semibold text-[#0B5FB5] hover:bg-[#F3F8FD] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B5FB5]"
          >
            Reset Filters
          </button>
        )}
      </div>

      {/* Clean Public Table */}
      {paginatedItems.length === 0 ? (
        <div className="rounded-[10px] border border-[#D2E0EF] bg-white p-8 text-center">
          <h2 className="text-xl font-semibold text-[#0A2A57]">
            No matching medicines found
          </h2>
          <p className="mt-2 text-sm text-[#50627C]">
            Call {SITE_CONFIG.brandName} at{" "}
            <a
              href={SITE_CONFIG.phoneHref}
              className="font-semibold text-[#0B5FB5] underline"
            >
              {SITE_CONFIG.phone}
            </a>{" "}
            to check special orders or hospital stock.
          </p>
          <button
            type="button"
            onClick={handleClearFilters}
            className="mt-4 inline-flex items-center rounded-[10px] bg-[#0B5FB5] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#084A90] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B5FB5] focus-visible:ring-offset-2"
          >
            Show All Medicines
          </button>
        </div>
      ) : (
        <div className="overflow-hidden rounded-[10px] border border-[#D2E0EF] bg-white">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-[#D2E0EF] bg-[#F3F8FD]">
                  <th
                    scope="col"
                    className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-[#0A2A57]"
                  >
                    Medicine Name
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-[#0A2A57]"
                  >
                    Status
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-[#0A2A57]"
                  >
                    MRP (₹)
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-4 text-right text-xs font-semibold uppercase tracking-wider text-[#0A2A57]"
                  >
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D2E0EF]">
                {paginatedItems.map((med) => {
                  const whatsappHref = getWhatsAppUrl(
                    `Hello PS Pharmacy, I would like to inquire about ${med.name} (${med.packSize}).`
                  );
                  return (
                    <tr
                      key={med.id}
                      className="transition-colors hover:bg-[#F3F8FD]/60 motion-reduce:transition-none"
                    >
                      <td className="px-6 py-4">
                        <div className="font-semibold text-[#10233F]">
                          {med.name}
                        </div>
                        <div className="mt-1 text-xs text-[#50627C]">
                          {med.category} · {med.packSize}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <StatusBadge
                          label={med.status}
                          variant={med.status === "In Stock" ? "green" : "amber"}
                        />
                      </td>
                      <td className="px-6 py-4 font-semibold text-[#10233F] tabular-nums">
                        {formatINR(med.mrp)}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="inline-flex flex-wrap items-center justify-end gap-2">
                          <a
                            href={SITE_CONFIG.phoneHref}
                            className="inline-flex items-center gap-1.5 rounded-[10px] border border-[#D2E0EF] bg-white px-4 py-2 text-xs font-semibold text-[#0B5FB5] transition-colors hover:bg-[#E6F1FC] motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B5FB5] focus-visible:ring-offset-2"
                          >
                            <Phone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>Call</span>
                          </a>
                          <a
                            href={whatsappHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-[10px] bg-[#0B5FB5] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#084A90] motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B5FB5] focus-visible:ring-offset-2"
                          >
                            <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>Inquire</span>
                          </a>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <nav
          aria-label="Medicines pagination"
          className="flex flex-wrap items-center justify-between gap-4 pt-2"
        >
          <p className="text-sm text-[#50627C]">
            Page <span className="font-semibold text-[#10233F]">{safePage}</span> of{" "}
            <span className="font-semibold text-[#10233F]">{totalPages}</span>
          </p>

          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              className="inline-flex items-center gap-1.5 rounded-[10px] border border-[#D2E0EF] bg-white px-4 py-2 text-sm font-medium text-[#10233F] transition-colors hover:bg-[#F3F8FD] disabled:cursor-not-allowed disabled:opacity-50 motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B5FB5] focus-visible:ring-offset-2"
            >
              <ChevronLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Previous</span>
            </button>

            {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((page) => (
              <button
                key={page}
                type="button"
                onClick={() => setCurrentPage(page)}
                aria-current={page === safePage ? "page" : undefined}
                className={`rounded-[10px] px-4 py-2 text-sm font-semibold transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B5FB5] focus-visible:ring-offset-2 ${
                  page === safePage
                    ? "bg-[#0B5FB5] text-white"
                    : "border border-[#D2E0EF] bg-white text-[#10233F] hover:bg-[#F3F8FD]"
                }`}
              >
                {page}
              </button>
            ))}

            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              className="inline-flex items-center gap-1.5 rounded-[10px] border border-[#D2E0EF] bg-white px-4 py-2 text-sm font-medium text-[#10233F] transition-colors hover:bg-[#F3F8FD] disabled:cursor-not-allowed disabled:opacity-50 motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B5FB5] focus-visible:ring-offset-2"
            >
              <span>Next</span>
              <ChevronRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </nav>
      )}
    </div>
  );
}
