"use client";
import { ArrowLeftIcon } from "@heroicons/react/24/outline";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FC } from "react";

export const GoBackButton: FC<{ routeUrl?: string }> = ({ routeUrl }) => {
  const router = useRouter();
  if (routeUrl) {
    return (
      <Link href={routeUrl} className="flex justify-start mt-3">
        <div className="flex items-center gap-2 bg-slate-400 rounded px-3 py-2 font-medium">
          <ArrowLeftIcon className="size-4" />
          <span>Go back</span>
        </div>
      </Link>
    );
  } else
    return (
      <button
        onClick={() => router.back()}
        className="flex items-center gap-2 bg-slate-400 rounded px-3 py-2 font-medium"
      >
        <ArrowLeftIcon className="size-4" />
        <span>Go back</span>
      </button>
    );
};
