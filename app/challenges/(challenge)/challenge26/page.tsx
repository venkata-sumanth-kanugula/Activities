import ReactQueryComponent from '@/components/challenges/challenge15/reactQuery.component'
import SyntaxPage from '@/components/syntax';
import { GetFileData } from '@/utils/getFileData';
import React from 'react'

const UseCases = [
    "Canceling previous API requests when a new request is made (e.g., search input updates).",
    "Preventing memory leaks by aborting fetch calls when a component unmounts.",
    "Avoiding race conditions in concurrent API calls, ensuring only the latest response is used.",
    "Improving performance by stopping unnecessary background requests.",
    "Handling user-triggered actions like canceling an ongoing file upload.",
    "Ensuring cleanup of long-running requests in single-page applications (SPAs).",
    "Managing timeouts by aborting requests that take too long to complete.",
    "Preventing duplicate form submissions by canceling previous in-flight requests.",
    "Handling race conditions in state updates by aborting outdated fetch calls.",
    "Ensuring that only the most recent user interaction triggers an API response."
];

function Challenge26Page() {
    const fileData = GetFileData("/components/challenges/challenge15/reactQuery.component.tsx")
    return (
        <div>
            <h1 className='text-2xl font-bold mb-2 text-center'>Handling race conditions in react query using abort controller</h1>
            <ReactQueryComponent />
            <SyntaxPage fileData={fileData} syntaxTitle='React Query Component' isCopyData />
            <div className='bg-green-200 rounded p-5 mt-4'>
                <h6 className='font-bold text-2xl text-center text-primary_green mb-3'>Abort Controller Use Cases</h6>
                <ul className='list-disc pl-10'>
                    {UseCases.map((each, index) => (
                        <li key={index} className='text-lg font-medium font-mono tracking-wide text-slate-700'>{each}</li>
                    ))}
                </ul>
            </div>
        </div>
    )
}

export default Challenge26Page