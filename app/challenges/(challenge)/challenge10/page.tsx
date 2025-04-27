"use server";
import SubHeading from '@/components/subHeading';
import SyntaxPage from '@/components/syntax';
import { Base_Url } from '@/utils/constants';
import { GetFileData } from '@/utils/getFileData';

const api_url = `${Base_Url}/api/challenge10`;
const GetApiData = async (method: "GET"
    | "POST", data?: any) => {
    const response = await fetch(api_url, { method, body: JSON.stringify(data), cache: "no-store" });
    const result = await response.json();
    return result;
}

const Challenge10Page = async () => {
    const getData = await GetApiData("GET");
    const postData = await GetApiData("POST", { items: ["React.js", "Next.js", "Tailwind"] });
    const fileData = GetFileData("/app/challenges/(challenge)/challenge10/page.tsx");
    const apiFileData = GetFileData("/app/api/challenge10/route.ts");
    return (
        <div className='flex flex-col gap-4'>
            <h1 className='text-xl font-medium'>challenge 10 Page</h1>
            <SubHeading>Output</SubHeading>
            <pre>{JSON.stringify(getData, null, 2)}</pre>
            <SyntaxPage fileData={`const api_url = ${api_url};\n${JSON.stringify(getData, null, 2)}`} syntaxTitle='GET Method response' isShowSubHeading={false} />
            <SyntaxPage fileData={`const api_url = ${api_url};\n${JSON.stringify(postData, null, 2)}`} syntaxTitle='POST Method response' isShowSubHeading={false} />
            <SyntaxPage fileData={fileData} syntaxTitle={"/app/challenges/(challenge)/challenge10/page.tsx"} isCopyData />
            <SyntaxPage fileData={apiFileData} syntaxTitle={"/app/api/challenge10/route.ts"} isCopyData />
        </div>
    )
}

export default Challenge10Page
