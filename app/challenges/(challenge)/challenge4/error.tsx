// app/error.js
"use client";

import { ArrowLeftIcon } from "@heroicons/react/24/outline";
import Link from "next/link";
import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body>
        <div className="flex flex-col items-center justify-center h-screen bg-red-50 gap-2">
          <p className="text-red-800 bg-red-200 mt-2">{error.message}</p>
          <button
            onClick={() => reset()} // Resets the error boundary and retries the operation. If real time error occurs reset is used.
            className="mt-4 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
          >
            Try Again
          </button>
          <Link
            href={"/challenges/challenge4"}
            className="text-md font-medium flex items-center gap-2 bg-slate-500 rounded px-4 py-2"
            replace
          >
            <ArrowLeftIcon className="size-4" />
            <span>Go back</span>
          </Link>
        </div>
      </body>
    </html>
  );
}
