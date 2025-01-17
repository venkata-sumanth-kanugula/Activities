// "use server";
// import SubHeading from '@/components/subHeading';
// import SyntaxPage from '@/components/syntax';
// import { GetFileData } from '@/utils/getFileData';
// import React from 'react';
// import { getCurrentOrigin } from '../day11/lib';
// import { headers } from 'next/headers';

// const getApiUrl = async () => {
//     const customHeaders = await headers()
//     const host = customHeaders.get("host");
//     const protocol = host?.includes("localhost") ? "http" : "https";
//     const origin = `${protocol}://${host}`;
//     const api_url = `${origin}/api/day10`;
//     return api_url;

// }

// import { headers } from 'next/headers';
// const GetApiData = async (api_url: string, method: "GET" | "POST", data?: any) => {
//     const response = await fetch(api_url, { method, body: JSON.stringify(data), cache: "no-store" });
//     const result = await response.json();
//     return result;
// }

// const Day10Page = async () => {
//     const api_url = await getApiUrl();
//     const response = await fetch(api_url, { cache: "no-store" });
//     const getData = await response.json();
//     // const postData = await GetApiData("POST", { items: ["React.js", "Next.js", "Tailwind"] });
//     // const fileData = GetFileData("/app/challenges/(challenge)/day10/page.tsx");
//     // const apiFileData = GetFileData("/app/api/day10/route.ts");
//     return (
//         <div className='flex flex-col gap-4'>
//             <h1 className='text-xl font-medium'>Day 10 Page - {api_url}</h1>
//             <SubHeading>Output</SubHeading>
//             <pre>{JSON.stringify(getData, null, 2)}</pre>
//             {/* <SyntaxPage fileData={`const api_url = ${api_url}\n${JSON.stringify(getData, null, 2)}`} syntaxTitle='GET Method response' isShowSubHeading={false} /> */}
//             {/* <SyntaxPage fileData={`const api_url = ${api_url}\n${JSON.stringify(postData, null, 2)}`} syntaxTitle='POST Method response' isShowSubHeading={false} /> */}
//             {/* <SyntaxPage fileData={fileData} syntaxTitle={"/app/challenges/(challenge)/day10/page.tsx"} isCopyData />
//             <SyntaxPage fileData={apiFileData} syntaxTitle={"/app/api/day10/route.ts"} isCopyData /> */}
//         </div>
//     )
// }

// export default Day10Page


import React from 'react';

const getApiHandlerData = async () => {
    const api_url = `https://activities-git-stage-sumanthvenkatas-projects.vercel.app/api/day10`;
    const response = await fetch(api_url, { cache: "no-store" });
    const result = await response.json();

}

const Day10Page = async () => {
    const getData = await getApiHandlerData();
    return (
        <div>
            <h1>Day10Pagee</h1>
            <p>{JSON.stringify(getData, null, 2)}</p>
        </div>
    )
}

export default Day10Page