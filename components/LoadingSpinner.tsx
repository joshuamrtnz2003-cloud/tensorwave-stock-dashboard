"use client";

import { PulseLoader } from "react-spinners";

/**
 * Reusable loading spinner component displayed while data is being fetched.
 * Uses react-spinners for a lightweight animated loading indicator.
 */
export default function LoadingSpinner() {
  return (
    <div className="flex min-h-[300px] items-center justify-center">
      <PulseLoader color="#2563eb" size={60} speedMultiplier={1} />
    </div>
  );
}