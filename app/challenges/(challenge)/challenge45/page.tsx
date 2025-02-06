import { TextHighlighter } from '@/components/StyledComponents';
import SyntaxPage from '@/components/syntax';
import { GetFileData } from '@/utils/getFileData';
import { Josefin_Sans } from 'next/font/google';
import localFont from "next/font/local";

//google font
const josefinSans = Josefin_Sans({
    weight: ["100", "300", "400", "500", "600", "700"],
    subsets: ["latin"],
    variable: "--font-josefinSans"
});

//local font
const spaceGrotesk = localFont({
    src: [
        {
            path: "../../../../public/local_fonts/space_grotesk/SpaceGrotesk-Bold.ttf",
            weight: "700",
            style: "normal"
        },
        {
            path: "../../../../public/local_fonts/space_grotesk/SpaceGrotesk-Medium.ttf",
            weight: "500",
            style: "normal"
        }
    ],
    variable: "--font-spaceGrotesk"
})

const aboutNext = [
    "Next.js is a powerful React framework that enables developers to build fast, scalable, and SEO-friendly web applications. It supports multiple rendering strategies, including server-side rendering (SSR), static site generation (SSG), and client-side rendering (CSR), offering flexibility for different use cases.",
    "One of Next.js's key features is its automatic code splitting, which optimizes performance by loading only the necessary JavaScript for each page. Additionally, built-in image optimization, API routes, and middleware enhance both efficiency and developer experience.",
    "With seamless integration with Vercel, Next.js provides an effortless deployment experience, including support for edge functions and incremental static regeneration (ISR). Its rich ecosystem and growing community make it a top choice for modern web development."
]

const aboutNextFont = [
    "The next/font module in Next.js provides a built-in solution for optimizing font loading, reducing external requests, and improving performance. It supports both Google Fonts and local fonts while enabling automatic subsetting, preloading, and render-blocking prevention.",
    "By using next/font, developers can eliminate the need for external CSS imports, leading to faster page loads and better Core Web Vitals scores. This approach enhances user experience and SEO by ensuring fonts are efficiently loaded without unnecessary delays."
]

function Challenge45Page() {
    const fileData = GetFileData("/app/challenges/(challenge)/challenge45/page.tsx");
    return (
        <div className='space-y-10'>
            <div className='bg-yellow-100 py-5 px-10 rounded tracking-wide'>
                <h1 className={`${josefinSans.className} text-xl font-bold text-center mb-6`}><TextHighlighter
                    text={"Using `Josefin_Sans` font from `next/font/google`"}
                    wrapperClassName={"bg-slate-800 text-secondary_green px-2 py-1 tracking-wide rounded text-xl"}
                /></h1>
                <ul className='space-y-6'>
                    {aboutNext.map((each, index) => (
                        <li className={`text-lg ${josefinSans.className} font-medium tracking-wide`} key={index}>{each}</li>
                    ))}
                </ul>
            </div>

            <div className='bg-green-100 py-5 px-10 rounded tracking-wide'>
                <h1 className={`${spaceGrotesk.className} text-xl font-bold text-center mb-6`}><TextHighlighter
                    text={"Using `Space Grotesk` as `localFont`"}
                    wrapperClassName={"bg-slate-800 text-secondary_green px-2 py-1 tracking-wide rounded text-xl"}
                /></h1>
                <ul className='space-y-6'>
                    {aboutNextFont.map((each, index) => (
                        <li className={`text-lg ${spaceGrotesk.className} font-medium tracking-wide`} key={index}>{each}</li>
                    ))}
                </ul>
            </div>

            <SyntaxPage fileData={fileData} syntaxTitle={"/app/challenges/challenge45/page.tsx"} isCopyData />

        </div>
    )
}

export default Challenge45Page;


/*

To apply a font family globally in your Next.js project, follow the steps below.

layout.tsx
import { Roboto } from 'next/font/google';
const roboto = Roboto({
    weight: ["100", "300", "400", "500", "600", "700"],
    subsets: ["latin"],
    variable: "--font-roboto"
});
<html lang="en" className={roboto.variable}>........

tailwind.config.ts
fontFamily: {
    roboto: ["var(--font-roboto)", "sans-serif"]
}

*/