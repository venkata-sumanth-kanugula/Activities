import SyntaxPage from '@/components/syntax';
import { GetFileData } from '@/utils/getFileData';

const Challenge14Page = async () => {
    const response = await fetch("https://jsonplaceholder.typicode.com/photos?_limit=3", { cache: "force-cache" });
    const result = await response.json();
    const fileData = GetFileData("/app/challenges/(challenge)/challenge14/page.tsx")
    return (
        <div className='gap-6 flex flex-col'>
            <h1 className='text-xl font-medium'>Challenge 14 page</h1>
            <SyntaxPage fileData={JSON.stringify(result, null, 2)} syntaxTitle='API response using fetch' isShowSubHeading={false} />
            <SyntaxPage fileData={fileData} syntaxTitle={"/app/challenges/(challenge)/challenge14/page.tsx"} isCopyData />
        </div>
    )
}

export default Challenge14Page;