import SyntaxPage from '@/components/syntax';
import { GetFileData } from '@/utils/getFileData';
import dynamic from 'next/dynamic'
import React from 'react'

const ReactQueryComponent = dynamic(() => import("../../../../components/challenges/challenge15/reactQuery.component"), {
    loading: () => <h1 className='text-lg text-primary_green font-medium'>{"Dynamic Import Loading ...."}</h1>,
    ssr: true
});

function Challenge43Page() {
    const fileData = GetFileData("/app/challenges/(challenge)/challenge43/page.tsx")

    return (
        <div className='space-y-4'>
            <h1 className='text-xl font-bold text-center'>Rendering React Query component using Dynamic import</h1>
            <ReactQueryComponent totalRecords={4} />
            <SyntaxPage fileData={fileData} syntaxTitle={"/app/challenges/challenge43/page.tsx"} />
        </div>
    )
}

export default Challenge43Page;