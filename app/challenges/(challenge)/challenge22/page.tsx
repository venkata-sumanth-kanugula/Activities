import ZustandComponent from '@/components/challenges/challenge22/ZustandComponent'
import React from 'react'

function Challenge22Page() {
    return (
        <div>
            <h1 className='text-xl font-bold mb-2'>challenge 22 Page</h1>
            <ZustandComponent />
            <div className='border rounded px-6 py-4 mt-6 flex gap-2'>
                <p className='text-lg font-bold tracking-normal font-mono text-amber-500'>{"Note: Vercel is a serverless environment, so Zustand's persistence features (e.g., localStorage or IndexedDB) require client-side implementation and cannot rely on server-side state. Zustand works well for client-side state management in such environments."}</p>
            </div>
        </div>
    )
}

export default Challenge22Page