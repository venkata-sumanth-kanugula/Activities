import Link from 'next/link'
import React from 'react'

function Challenge32page() {
    return (
        <div className=' flex items-center flex-col gap-6 text-center bg-green-200 rounded p-5'>
            <h1 className='text-xl font-bold'>Refer to the following for a Prisma-integrated Todo app using Server Actions and a MongoDB database</h1>
            <Link href={"/challenges/challenge12"} className='px-5 py-3 bg-primary_green text-secondary_green rounded font-medium border-green-400 border'><button>{"Challenge 12"}</button></Link>
        </div>
    )
}

export default Challenge32page