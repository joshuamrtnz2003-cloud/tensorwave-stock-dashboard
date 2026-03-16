import LoadingSpinner from "@/components/LoadingSpinner";

/**
 * Loading UI displayed while route data is being fetched.
 * Next.js automatically renders this component during page loading.
 */
export default function Loading() {
  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <div className="mx-auto max-w-5xl rounded-xl bg-white p-8 shadow-md">
        <LoadingSpinner />
      </div>
    </main>
  );
}