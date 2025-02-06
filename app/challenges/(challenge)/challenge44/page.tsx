import React from 'react'

const lightHouseAnalysis = [
    "Lighthouse audits web pages for performance, accessibility, SEO, and best practices.",
    "It provides a performance score based on metrics like First Contentful Paint (FCP) and Largest Contentful Paint (LCP).",
    "Chrome DevTools, Lighthouse CLI, and PageSpeed Insights can be used to generate Lighthouse reports.",
    "Common optimizations include reducing JavaScript execution time, optimizing images, and leveraging browser caching.",
    "Lighthouse evaluates Time to Interactive (TTI), which measures how long it takes for a page to become fully interactive.",
    "Total Blocking Time (TBT) is another key metric that helps in identifying main thread blocking operations.",
    "Lighthouse recommends preloading critical assets to improve performance and reduce render-blocking resources.",
    "Lighthouse can be automated with CI/CD pipelines using Lighthouse CI to continuously monitor performance.",
    "Using lazy loading for images and videos helps improve Lighthouse performance scores.",
    "It helps identify inefficient third-party scripts that may slow down your web app."
]

const webVitalsAnalysis = [
    "Web Vitals focus on user-centric performance metrics such as LCP, FID, and CLS.",
    "Largest Contentful Paint (LCP) measures loading speed, with a target of under 2.5 seconds.",
    "First Input Delay (FID) assesses interactivity, ideally staying below 100ms.",
    "Cumulative Layout Shift (CLS) evaluates visual stability, aiming for a score under 0.1.",
    "Google PageSpeed Insights and Chrome User Experience Report help track Web Vitals performance.",
    "The Interaction to Next Paint (INP) metric is replacing FID to measure responsiveness more accurately.",
    "Poor LCP scores can be improved by optimizing images, using a fast CDN, and enabling server-side rendering (SSR).",
    "CLS issues arise from elements shifting unexpectedly; fixing this requires setting explicit dimensions for images and ads.",
    "Web Vitals can be tracked in real-time using the web-vitals JavaScript library from Google.",
    "Google Search ranking now considers Core Web Vitals as a ranking factor for better SEO performance.",
    "Web Vitals performance data can be collected using Google Analytics or the Chrome User Experience Report (CrUX)."
]


function Challenge44Page() {
    return (
        <div className='space-y-12'>
            <div>
                <h1 className='text-xl font-bold mb-3 text-center text-slate-800'>Lighthouse Analysis</h1>
                <ul className='bg-blue-100 py-3 px-6 rounded space-y-1'>
                    {lightHouseAnalysis.map((each, index) => (
                        <li className="font-medium text-lg" key={index}>{`➡️ ${each}`}</li>
                    ))}
                </ul>
            </div>

            <div>
                <h1 className='text-xl font-bold mb-3 text-center text-slate-800'>Web Vitals Analysis</h1>
                <ul className='bg-blue-100 py-3 px-6 rounded space-y-1'>
                    {webVitalsAnalysis.map((each, index) => (
                        <li className="font-medium text-lg" key={index}>{`➡️ ${each}`}</li>
                    ))}
                </ul>
            </div>

        </div>
    )
}

export default Challenge44Page