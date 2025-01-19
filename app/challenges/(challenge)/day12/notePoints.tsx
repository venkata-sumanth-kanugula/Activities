"use client";
import { ChevronDownIcon, ChevronUpIcon } from "@heroicons/react/24/outline";
import React, { useState, useEffect, useRef } from "react";

const notePoints = [
    "Install the required npm libraries: `prisma` and `@prisma/client`.",
    "Initialize Prisma in your project using the command: `npx prisma init`.",
    "Update the `schema.prisma` file to define your collections/models, then run: `npx prisma generate` to generate the Prisma client.",
    'Add the following script to your `package.json` file: `"postinstall": "prisma generate"`.',
    "In Vercel, go to Build & Development Settings, set the Build Command to `npx prisma generate && next build`, click on override, and redeploy the application.",
    "Create a MongoDB cluster in MongoDB Atlas, navigate to Network Access, and click on `Add IP Address`.",
    "`IMPORTANT` : To access mongodb with prisma client in vercel - Select `Allow Access from Anywhere`, which adds the IP range `0.0.0.0/0`, then click save.",
];

const NotePoints = () => {
    const [isShow, setIsShow] = useState(false);
    const dropdownRef = useRef<any>(null);

    // Close dropdown on outside click
    useEffect(() => {
        const handleClickOutside = (event: any) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsShow(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    return (
        <div className="mt-3 relative group" ref={dropdownRef}>
            <button
                onClick={() => setIsShow(!isShow)}
                className={`flex items-center gap-3 font-medium mb-3 ${!isShow
                    ? "bg-slate-800 text-secondary_green"
                    : "bg-secondary_green text-slate-800"
                    } rounded p-2`}
            >
                <span>Note Points</span>
                {!isShow ? (
                    <ChevronDownIcon className="size-5" />
                ) : (
                    <ChevronUpIcon className="size-5" />
                )}
            </button>
            {isShow && (
                <div className="absolute left-0 top-12">
                    <ul className="list-disc h-[10rem] w-[50vw] max-h-full overflow-y-auto bg-white border-2 border-secondary_green rounded pl-12 pr-6 py-6">
                        {notePoints.map((note, index) => {
                            // Split the note by backticks and map over the parts
                            const parts = note.split(/(`[^`]+`)/); // Match text wrapped in backticks
                            return (
                                <li key={index} className="text-sm font-medium leading-8">
                                    {parts.map((part, i) =>
                                        part.startsWith("`") && part.endsWith("`") ? (
                                            <span
                                                key={i}
                                                className="bg-slate-800 text-secondary_green px-2 py-1 rounded font-semibold font-mono"
                                            >
                                                {part.slice(1, -1)}
                                            </span>
                                        ) : (
                                            part
                                        )
                                    )}
                                </li>
                            );
                        })}
                    </ul>
                </div>
            )}
        </div>
    );
};

export default NotePoints;
