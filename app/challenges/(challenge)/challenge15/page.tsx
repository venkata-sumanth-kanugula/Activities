"use client";
import ReactQueryComponent from '@/components/challenges/challenge15/reactQuery.component';
import SWRComponent from '@/components/challenges/challenge15/swr.component';
import React, { useState } from 'react';

const reactQueryVsSWR = [
    {
        feature: "Purpose",
        reactQuery: "Focused on managing server state, caching, and synchronization.",
        swr: "Primarily designed for fetching and caching data with a lightweight API.",
    },
    {
        feature: "Caching Mechanism",
        reactQuery: "Has a built-in cache management system with fine-grained controls.",
        swr: "Caches data using a global cache layer and is simple to use.",
    },
    {
        feature: "API Design",
        reactQuery: "Extensive API with features like mutations, query invalidation, and more.",
        swr: "Minimalistic API focused on simplicity and lightweight usage.",
    },
    {
        feature: "Mutations",
        reactQuery: "Supports mutations out of the box with features like rollback and retries.",
        swr: "Requires custom handling or third-party tools for mutations.",
    },
    {
        feature: "Data Synchronization",
        reactQuery: "Automatically keeps server and client data in sync.",
        swr: "Supports data revalidation and deduplication but with less control compared to React Query.",
    },
    {
        feature: "Learning Curve",
        reactQuery: "Higher learning curve due to its comprehensive feature set.",
        swr: "Lower learning curve, suitable for simpler use cases.",
    },
    {
        feature: "Community Support",
        reactQuery: "Widely adopted with extensive community resources and plugins.",
        swr: "Backed by Vercel with good support but a smaller ecosystem than React Query.",
    },
    {
        feature: "Use Cases",
        reactQuery: "Best for complex applications with heavy server-side interactions.",
        swr: "Ideal for lightweight data-fetching scenarios and simpler apps.",
    },
];


const Challenge15Page = () => {
    const [tabValue, setTabValue] = useState<"React Query" | "SWR">("React Query");
    return (
        <div>
            <h1 className='text-xl font-semibold my-3'>Challenge 15 page</h1>
            <div className={`${tabValue === "React Query" ? "border-orange-200" : "border-green-200"} border-2 rounded`}>
                <div className='grid grid-cols-2'>
                    {["React Query", "SWR"].map((each: any, index) => (
                        <button
                            key={index}
                            onClick={() => setTabValue(each)}
                            className={`p-2 font-medium
                                ${each === "React Query" ? "rounded-tl" : "rounded-tr"}
                            ${tabValue === each ? (tabValue === "React Query" ? "bg-orange-200 text-orange-500" : "bg-green-200 text-green-500") : "bg-slate-300"}`}
                        >{each}</button>
                    ))}
                </div>
                <div className='my-4 p-3'>
                    {tabValue === "React Query" ? <ReactQueryComponent /> : <SWRComponent />}
                </div>
            </div>

            <div className="overflow-x-auto my-3">
                <table className="min-w-full table-auto border-collapse border border-gray-300">
                    <thead>
                        <tr>
                            <th className="border border-gray-300 p-2 bg-blue-300 font-bold text-lg">Feature</th>
                            <th className="border border-gray-300 p-2 bg-orange-300 font-bold text-lg">{"React Query"}</th>
                            <th className="border border-gray-300 p-2 bg-green-400 font-bold text-lg">{"SWR"}</th>
                        </tr>
                    </thead>
                    <tbody>
                        {reactQueryVsSWR.map((row, index) => (
                            <tr key={index}>
                                <td className="border border-gray-300 p-2 text-center font-bold bg-blue-300 text-lg">{row.feature}</td>
                                <td className="border border-gray-300 p-2 bg-orange-300 font-medium text-md">{row["reactQuery"]}</td>
                                <td className="border border-gray-300 p-2 bg-green-400 font-medium text-md">{row["swr"]}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default Challenge15Page