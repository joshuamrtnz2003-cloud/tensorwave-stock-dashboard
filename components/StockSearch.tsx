"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

/**
 * Search form that allows users to navigate to a stock's details page
 * by entering a ticker symbol.
 */
export default function StockSearch() {
  const [ticker, setTicker] = useState("");
  const router = useRouter();

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();

    // Normalize user input (remove whitespace and convert to uppercase)
    const cleanedTicker = ticker.trim().toUpperCase();

    if (!cleanedTicker) return;

    // Navigate to the stock details page
    router.push(`/stocks/${cleanedTicker}`);
  }

  return (
    <form
      onSubmit={handleSearch}
      className="mb-6 flex flex-col gap-3 sm:mb-8 sm:flex-row"
    >
      <input
        type="text"
        placeholder="Search ticker (e.g. AAPL)"
        value={ticker}
        onChange={(e) => setTicker(e.target.value)}
        className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-black shadow-sm outline-none focus:border-blue-500"
      />
      <button
        type="submit"
        className="rounded-xl bg-blue-600 px-5 py-3 font-medium text-white transition hover:bg-blue-700 sm:w-auto"
      >
        Search
      </button>
    </form>
  );
}