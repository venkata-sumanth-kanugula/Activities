import SyntaxPage from '@/components/syntax'
import { GetFileData } from '@/utils/getFileData'
import Link from 'next/link'
import React from 'react'

function Day25Page() {
    const fileData = GetFileData("/redux/ReduxStore.ts")
    return (
        <div>
            <h1 className='text-2xl font-bold mb-3'>Persisting Global State using redux persist</h1>
            <Link href={"/challenges/day23"} passHref>
                <button className='bg-blue-600 p-3 rounded font-medium text-xl text-blue-100 mb-2'>Refer Day 23 page for persisted redux User Database</button>
            </Link>
            <SyntaxPage fileData={fileData} syntaxTitle="/redux/ReduxStore.ts" isCopyData />
        </div>
    )
}

export default Day25Page