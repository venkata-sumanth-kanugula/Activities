import { ArrowRightIcon } from '@heroicons/react/24/outline'
import Link from 'next/link'
import React from 'react'

const Challenge19Page = () => {
    return (
        <div>
            <h1 className="font-medium text-xl mb-5">Challenge 19 Page</h1>
            <Link href="/challenges/challenge12" passHref>
                <button className="bg-blue-900 text-white font-medium rounded px-3 py-2 flex items-center justify-start gap-2">
                    <span>Refer Challenge 12 Page for Revalidate tag using Prisma</span>
                    <ArrowRightIcon className="size-4" />
                </button>
            </Link>
        </div>
    )
}

export default Challenge19Page