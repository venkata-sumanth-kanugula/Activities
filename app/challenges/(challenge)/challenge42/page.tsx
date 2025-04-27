import { TextHighlighter } from '@/components/StyledComponents';
import SyntaxPage from '@/components/syntax';
import Image from 'next/image';


function Challenge42Page() {
    const content = "To protect your application from malicious users, configuration is required in order to use external images. This ensures that only external images from your account can be served from the Next.js Image Optimization API. These external images can be configured with the `remotePatterns` property in your `next.config.ts` file, as shown";
    return (
        <div className='space-y-5'>
            <h1 className='text-xl font-bold text-center text-slate-800'>Using Next Image Component</h1>
            <div className='relative w-full h-full p-5 rounded-lg border-2 border-secondary_green shadow-[0px_0px_8px_green]  '>
                <Image
                    src={"/next-wallpaper.png"}
                    alt='Next Image'
                    loading='lazy'
                    quality={100}
                    width={1200} height={600}
                    unoptimized
                    className='rounded'
                />
            </div>
            <div>
                <h1 className='text-lg leading-7'><TextHighlighter text={content} /></h1>
            </div>
            <SyntaxPage fileData={`
 import type { NextConfig } from "next";
            
 const nextConfig: NextConfig = {
    eslint: {
        ignoreDuringBuilds: true,
    },
    images: {
        remotePatterns: [
            { protocol: "https", hostname: "fakestoreapi.com" },
            { protocol: "https", hostname: "picsum.photos" },
        ]   
    }
};
            
export default nextConfig;
            `}
                syntaxTitle='next.config.ts'
                isShowSubHeading={false} />
        </div>
    )
}

export default Challenge42Page