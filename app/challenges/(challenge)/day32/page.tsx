import Link from 'next/link'
import React from 'react'

function Day32page() {
    return (
        <div className=' flex items-center flex-col gap-6 text-center bg-green-200 rounded p-5'>
            <h1 className='text-xl font-bold'>Refer to the following for a Prisma-integrated Todo app using Server Actions and a MongoDB database</h1>
            <Link href={"/challenges/day12"} className='px-5 py-3 bg-primary_green text-secondary_green rounded font-medium border-green-400 border'><button>{"Day 12"}</button></Link>
        </div>
    )
}

export default Day32page