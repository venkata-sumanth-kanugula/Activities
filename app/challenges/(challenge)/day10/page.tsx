import SubHeading from '@/components/subHeading';
import SyntaxPage from '@/components/syntax';
import { GetFileData } from '@/utils/getFileData';
import React from 'react';
import { getCurrentOrigin } from '../day11/lib';

const getApiUrl = async () => {
    const origin = await getCurrentOrigin();
    const api_url = `${origin}/api/day10`;
    return api_url;

}

const GetApiData = async (method: "GET" | "POST", data?: any) => {
    const api_url = await getApiUrl();
    const response = await fetch(api_url, { method, body: JSON.stringify(data), cache: "no-store" });
    const result = await response.json();
    return result;
}

const Day10Page = async () => {
    const api_url = await getApiUrl();
    const getData = await GetApiData("GET");
    const postData = await GetApiData("POST", { items: ["React.js", "Next.js", "Tailwind"] });
    const fileData = GetFileData("/app/challenges/(challenge)/day10/page.tsx");
    const apiFileData = GetFileData("/app/api/day10/route.ts");
    return (
        <div className='flex flex-col gap-4'>
            <h1 className='text-xl font-medium'>Day 10 Page - {api_url}</h1>
            <SubHeading>Output</SubHeading>
            <SyntaxPage fileData={`const api_url = ${api_url}\n${JSON.stringify(getData, null, 2)}`} syntaxTitle='GET Method response' isShowSubHeading={false} />
            <SyntaxPage fileData={`const api_url = ${api_url}\n${JSON.stringify(postData, null, 2)}`} syntaxTitle='POST Method response' isShowSubHeading={false} />
            <SyntaxPage fileData={fileData} syntaxTitle={"/app/challenges/(challenge)/day10/page.tsx"} isCopyData />
            <SyntaxPage fileData={apiFileData} syntaxTitle={"/app/api/day10/route.ts"} isCopyData />
        </div>
    )
}

export default Day10Page