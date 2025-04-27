import SyntaxPage from '@/components/syntax';
import { GetFileData } from '@/utils/getFileData';
import React from 'react';

const ReactQueryComponent = React.lazy(() => import("../../../../components/challenges/challenge15/reactQuery.component"));

function Challenge43Page() {
    const fileData = GetFileData("/app/challenges/(challenge)/challenge43/page.tsx")

    return (
        <div className='space-y-4'>
            <h1 className='text-xl font-bold text-center'>Rendering React Query component using React Lazy import</h1>
            <React.Suspense fallback={<h1 className='text-lg text-primary_green font-medium'>{"Lazy Import Loading ...."}</h1>}>
                <ReactQueryComponent totalRecords={4} />
            </React.Suspense>
            <SyntaxPage fileData={fileData} syntaxTitle={"/app/challenges/challenge43/page.tsx"} />
        </div>
    )
}

export default Challenge43Page;