const techniques = [
    "Use Server Components to minimize client-side JavaScript and improve performance.",
    "Implement Suspense for streaming, allowing partial rendering while fetching data asynchronously.",
    "Leverage React Cache and Next.js Data Cache to reduce redundant server requests and improve load times.",
    "Use Partial Hydration by keeping most components server-side and hydrating only interactive UI elements as Client Components.",
    "Optimize image loading with Next.js <Image> component to ensure automatic lazy loading and optimized delivery.",
    "Reduce unnecessary re-renders by fetching data in Server Components instead of fetching in Client Components with useEffect.",
    "Utilize Parallel Data Fetching by using Promise.all() to fetch multiple API calls simultaneously.",
    "Use Edge Functions and Middleware for dynamic content processing closer to the user, improving response times.",
    "Minimize bundle size by dynamically importing large components using React.lazy() or Next.js dynamic imports.",
    "Enable automatic static optimization by keeping pages without blocking data requests server-rendered.",
    "Optimize database queries by using server-side data fetching with ORMs like Prisma to minimize client-server round trips.",
    "Utilize Incremental Static Regeneration (ISR) for pages that require periodic updates without full re-builds.",
    "Use React's useOptimistic hook for smooth UI updates while waiting for server mutations to complete.",
    "Reduce hydration costs by keeping static content server-rendered and avoiding unnecessary Client Components.",
    "Enable Brotli or Gzip compression on the server to reduce response payload size.",
    "Use CDNs and caching strategies to deliver assets and API responses faster.",
    "Leverage React's new Actions API to handle server-side mutations efficiently.",
    "Avoid passing large props to Client Components; instead, fetch data within them to reduce serialization costs.",
    "Optimize fonts using Next.js <Link> component for better loading performance.",
    "Preload critical resources like fonts, scripts, and images to improve first contentful paint (FCP).",
    "Reduce JavaScript execution time by keeping business logic on the server instead of the client.",
    "Profile performance using Next.js' built-in analytics tools and Lighthouse for further optimizations.",
    "Use Web Workers for heavy computations to prevent blocking the main thread.",
    "Optimize API response times by using efficient indexing and caching strategies in databases."
]

function Challenge41Page() {
    return (
        <div className="flex flex-col gap-3">
            <h1 className="text-xl font-bold text-center">{"Techniques for optimizing React Server Components (RSC)."}</h1>
            <ul className="p-6 bg-blue-100 rounded space-y-1">
                {techniques.map((each, index) => (
                    <li key={index} >
                        <span className="font-bold text-lg">{"➡️ "}</span>
                        <span className="font-medium text-slate-800 font-mono text-lg">{each}</span>
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default Challenge41Page