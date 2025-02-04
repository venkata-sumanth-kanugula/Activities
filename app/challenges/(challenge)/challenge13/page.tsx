import Link from 'next/link';


const featuresData = [
    {
        feature: 'Caching',
        'force-cache': 'Static Site Generation(SSG)',
        'no-cache': 'Server Side Rendering(SSR) - with validation',
        'no-store': 'Server Side Rendering(SSR)',
    },
    {
        feature: 'Caching',
        'force-cache': 'Cached data is used without validation until it expires.',
        'no-cache': 'Cached data is validated with the server before use.',
        'no-store': 'No caching at all; data is always fetched fresh.',
    },
    {
        feature: 'Performance',
        'force-cache': 'Highest performance as cached data is reused.',
        'no-cache': 'Slightly better performance due to validation step.',
        'no-store': 'No caching makes it slower but ensures real-time data.',
    },
    {
        feature: 'Use Cases',
        'force-cache': 'Static or rarely changing data, such as documentation.',
        'no-cache': 'Moderately dynamic data with performance needs.',
        'no-store': 'Highly dynamic or sensitive data requiring accuracy.',
    },
    {
        feature: 'Data Accuracy',
        'force-cache': 'May serve stale data until the cache expires.',
        'no-cache': 'Ensures relatively fresh data.',
        'no-store': 'Ensures completely fresh data.',
    },
    {
        feature: 'Security',
        'force-cache': 'Not recommended for sensitive or dynamic data.',
        'no-cache': 'Not suitable for highly sensitive data.',
        'no-store': 'Suitable for sensitive or secure data handling.',
    },
];


const Challenge13Page = async () => {
    return (
        <div>
            <h1 className='text-xl font-medium'>Challenge 13 Page</h1>
            <div className='flex flex-row gap-5 my-5 items-center'>
                <Link
                    href={"/challenges/challenge13/server-side-rendering"}
                    className='rounded bg-orange-200 py-3 px-4 font-medium text-orange-700'
                >
                    {"Server Side Rendering(SSR)"}
                </Link>
                <Link
                    href={"/challenges/challenge13/static-site-generation"}
                    className='rounded bg-green-200 py-3 px-4 font-medium text-green-700'
                >
                    {"Static Site Generation(SSG)"}
                </Link>
            </div>
            <div className="overflow-x-auto my-3">
                <table className="min-w-full table-auto border-collapse border border-gray-300">
                    <thead>
                        <tr>
                            <th className="border border-gray-300 p-2 bg-blue-300 font-bold text-lg">Feature</th>
                            <th className="border border-gray-300 p-2 bg-green-300 font-bold text-lg">{"force-cache"}</th>
                            <th className="border border-gray-300 p-2 bg-orange-300 font-bold text-lg">{"no-cache"}</th>
                            <th className="border border-gray-300 p-2 bg-red-300 font-bold text-lg">{"no-store"}</th>
                        </tr>
                    </thead>
                    <tbody>
                        {featuresData.map((row, index) => (
                            <tr key={index}>
                                <td className="border border-gray-300 p-2 text-center font-bold bg-blue-300 text-lg">{row.feature}</td>
                                <td className="border border-gray-300 p-2 bg-green-300 font-medium text-md">{row['force-cache']}</td>
                                <td className="border border-gray-300 p-2 bg-orange-300 font-medium text-md">{row['no-cache']}</td>
                                <td className="border border-gray-300 p-2 bg-red-300 font-medium text-md">{row['no-store']}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default Challenge13Page