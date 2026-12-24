"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";

export function MedicineSearchForm() {
  const router = useRouter();
  const [query, setQuery] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = query.trim();
    if (trimmed) {
      router.push(`/medicines?q=${encodeURIComponent(trimmed)}`);
    } else {
      router.push("/medicines");
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      role="search"
      aria-label="Search medicines"
      className="flex w-full max-w-xl flex-col gap-3 sm:flex-row"
    >
      <div className="relative flex-1">
        <label htmlFor="hero-medicine-search" className="sr-only">
          Search medicines by name
        </label>
        <Search
          className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#50627C]"
          aria-hidden="true"
        />
        <input
          id="hero-medicine-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search medicines (e.g., Betadine, Becosules, Ecosprin)..."
          className="w-full rounded-[10px] border border-[#D2E0EF] bg-white py-3 pl-11 pr-4 text-sm text-[#10233F] placeholder:text-[#50627C] focus:border-[#0B5FB5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B5FB5] focus-visible:ring-offset-2"
        />
      </div>
      <button
        type="submit"
        className="inline-flex items-center justify-center gap-2 rounded-[10px] bg-[#0B5FB5] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#084A90] motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B5FB5] focus-visible:ring-offset-2"
      >
        <Search className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>Check Stock</span>
      </button>
    </form>
  );
}
