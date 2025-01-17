import SubHeading from '@/components/subHeading';
import SyntaxPage from '@/components/syntax';
import { GetFileData } from '@/utils/getFileData';
import React from 'react';
import { getCurrentOrigin } from '../day11/lib';

const GetApiData = async (method: "GET" | "POST", data?: any) => {
    const api_url = `${await getCurrentOrigin()}/api/day10`;
    const response = await fetch(api_url, { method, body: data ? JSON.stringify(data) : null, cache: "no-store" });
    const result = await response.json();
    return result;
}

const Day10Page = async () => {
    const api_url = `${await getCurrentOrigin()}/api/day10`;
    const getData = await GetApiData("GET");
    const postData = await GetApiData("POST", { items: ["React.js", "Next.js", "Tailwind"] });
    const fileData = GetFileData("/app/challenges/(challenge)/day10/page.tsx");
    const apiFileData = GetFileData("/app/api/day10/route.ts");
    console.log({ getData, postData }, "😂😂😂😂😂😂😂😂😂")
    return (
        <div className='flex flex-col gap-4'>
            <h1 className='text-xl font-medium'>Day 10 Page</h1>
            <SubHeading>Output</SubHeading>
            <pre>{JSON.stringify({ getData, postData }, null, 2)}</pre>
            {/* <SyntaxPage fileData={`const api_url = ${api_url}\n${JSON.stringify(getData, null, 2)}`} syntaxTitle='GET Method response' isShowSubHeading={false} />
            <SyntaxPage fileData={`const api_url = ${api_url}\n${JSON.stringify(postData, null, 2)}`} syntaxTitle='POST Method response' isShowSubHeading={false} />
            <SyntaxPage fileData={fileData} syntaxTitle={"/app/challenges/(challenge)/day10/page.tsx"} isCopyData />
            <SyntaxPage fileData={apiFileData} syntaxTitle={"/app/api/day10/route.ts"} isCopyData /> */}
        </div>
    )
}

export default Day10Page