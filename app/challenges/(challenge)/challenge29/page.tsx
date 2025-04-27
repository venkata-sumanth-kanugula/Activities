import UserDetailsForm from '@/components/challenges/challenge29/form'
import React from 'react'

function Challenge29Page() {
    return (
        <div>
            <h1 className='text-2xl font-bold text-center mb-3'>Validating form fields on the client side using server actions</h1>
            <UserDetailsForm />
            <div className='mt-4 rounded bg-slate-200 px-5 py-2'>
                <h1 className='text-lg font-bold text-slate-800'>{"Note: "}</h1>
                <h3 className='text-lg text-gray-800 font-medium font-mono tracking-wide'>{"Similarly, we can validate a single field during a state update using multiple server actions."}</h3>
            </div>
        </div>
    )
}

export default Challenge29Page;