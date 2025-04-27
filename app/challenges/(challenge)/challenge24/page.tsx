import React from 'react'


const Contents = [
    "All previous challenges demonstrate various approaches to efficiently sharing state between server and client components, enabling seamless data fetching, rendering, and interactivity in Next.js App Router.",
    "Server components fetch data efficiently, while client components enable interactivity.",
    "Server components can pass fetched data as props to client components for further use.",
    "Client components can modify the state locally without needing to refetch data.",
    "Client components run in the browser and can maintain state using React hooks (useState, useReducer, useContext, etc.).",
    "Server components run on the server and are stateless by nature, fetching/rendering data before sending it to the client."
];


function Challenge24Page() {
    return (
        <div>
            <h1 className='text-xl font-semibold mb-4'>Challenge 24 Page</h1>
            <ul className='list-disc pl-10 bg-green-300 rounded p-5'>
                {Contents.map((each, index) => (
                    <li className='text-lg font-medium' key={index}>{each}</li>
                ))}
            </ul>
        </div>
    )
}

export default Challenge24Page;