import SyntaxPage from '@/components/syntax'
import React from 'react'

const Summary = [
    "Logging is an essential tool for debugging and monitoring data fetching in Next.js applications.",
    "Using `console.log` is a straightforward method for debugging API calls and responses during development.",
    "Custom middleware can log request details, such as headers and URLs, for server-side debugging.",
    "Structured logging tools like `winston` and `pino` provide advanced logging capabilities, including file outputs and error tracking.",
    "Performance monitoring can be implemented by measuring fetch durations with the `performance` API.",
    "Browser DevTools' Network tab is useful for analyzing HTTP requests and responses during data fetching."
]

const codeSnippets = [
    {
        "title": "Basic Console Logging",
        "code": `console.log('Fetching data:', { url, params });
  const response = await fetch(url, params);
  console.log('Response:', response);`
    },
    {
        "title": "Logging in API Routes",
        "code": `export async function GET(req) {
    console.log('API Route Request:', req.method, req.url);
    const data = { message: 'Hello World' };
    console.log('Response Data:', data);
    return new Response(JSON.stringify(data), { status: 200 });
  }`
    },
    {
        "title": "Using Middleware for Logging Requests",
        "code": `import { NextResponse } from 'next/server';
  
  export function middleware(req) {
    console.log('Request Info:', req.url, req.method);
    return NextResponse.next();
  }`
    },
    {
        "title": "Error Logging in Try-Catch Blocks",
        "code": `try {
    const response = await fetch(url, params);
    console.log('Fetched Response:', response);
  } catch (error) {
    console.error('Fetch Error:', error);
  }`
    },
    {
        "title": "Performance Logging with Console.time",
        "code": `console.time('Fetch Time');
  await fetch(url, params);
  console.timeEnd('Fetch Time');`
    },
    {
        "title": "Debugging Data Transformations",
        "code": `const data = await fetch(url).then(res => res.json());
  console.log('Raw Data:', data);
  const transformedData = data.map(item => ({ id: item.id, name: item.name }));
  console.log('Transformed Data:', transformedData);`
    }
]


const Challenge20Page = () => {
    return (
        <div>
            <h1>Challenge 20 Page</h1>
            <ul className="list-disc  bg-white border-2  rounded pl-8 pr-4 py-4">
                {Summary.map((note, index) => {
                    const parts = note.split(/(`[^`]+`)/);
                    return (<li key={index} className="text-lg font-medium leading-8">
                        {parts.map((part, i) =>
                            part.startsWith("`") && part.endsWith("`") ? (
                                <span
                                    key={i}
                                    className="bg-slate-800 text-secondary_green px-2 py-1 rounded font-semibold font-mono"
                                >
                                    {part.slice(1, -1)}
                                </span>
                            ) : (part))}
                    </li>)
                })}
            </ul>
            <div className='mt-4 mb-2 space-y-3'>
                {codeSnippets.map((each, index) => (
                    <SyntaxPage key={index} syntaxTitle={each.title} fileData={each.code} isShowSubHeading={false} />
                ))}
            </div>
        </div>
    )
}

export default Challenge20Page