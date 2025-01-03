"use client";
import {
  ClipboardDocumentCheckIcon,
  ClipboardIcon,
} from "@heroicons/react/24/outline";
import { FC, useEffect, useState } from "react";

const CopyCode: FC<{ data: string }> = ({ data }) => {
  const [isCopied, setIsCopied] = useState(false);
  useEffect(() => {
    if (isCopied) {
      setTimeout(() => {
        setIsCopied(false);
      }, 3000);
    }
  }, [isCopied]);
  if (isCopied)
    return (
      <span className="font-medium text-md text-primary_green flex items-center gap-1 cursor-default">
        <span>
          <ClipboardDocumentCheckIcon className="size-5" />
        </span>
        <span> {"Code Copied"}</span>
      </span>
    );
  else
    return (
      <button
        className="font-medium text-md text-gray-800 flex items-center gap-1"
        onClick={async () => {
          if (typeof window !== undefined) {
            await window.navigator.clipboard.writeText(data).then(() => {
              setIsCopied(true);
            });
          }
        }}
      >
        <span>
          <ClipboardIcon className="size-5" />
        </span>
        <span> {"Copy Code"}</span>
      </button>
    );
};

export default CopyCode;
