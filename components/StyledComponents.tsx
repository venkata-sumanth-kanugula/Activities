"use client";
import { ArrowLeftIcon } from "@heroicons/react/24/outline";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FC, ReactNode, useEffect, useMemo, useState } from "react";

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

export const HydrateComponent: FC<{ children: ReactNode }> = (props) => {
  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => { setIsMounted(true) }, []);
  if (isMounted) return props.children;
  else return <></>
}

export const TextHighlighter: FC<{ text: string, wrapper?: string, wrapperClassName?: string, nonWrapperClassName?: string }> = (props) => {
  const splittedParts = useMemo(() => {
    let highlightedText = props.text;
    if (props?.wrapper) {
      highlightedText.replaceAll(props.wrapper, "`");
    }
    return highlightedText.split(/(`[^`]+`)/);
  }, [props])

  if (splittedParts) return (
    splittedParts.map((part, i) =>
      part.startsWith("`") && part.endsWith("`") ? (
        <span
          key={i}
          className={props?.wrapperClassName ? props.wrapperClassName : "bg-slate-800 text-secondary_green px-2 py-1 rounded font-semibold font-mono"}
        >
          {part.slice(1, -1)}
        </span>
      ) : (
        <span key={i} className={props?.nonWrapperClassName || ""}>{part}</span>
      )
    )
  )
  else return <span className={props?.nonWrapperClassName || ""}>{props.text}</span>
}
