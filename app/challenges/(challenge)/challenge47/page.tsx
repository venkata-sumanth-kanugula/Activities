import SyntaxPage from '@/components/syntax';
import { GetFileData } from '@/utils/getFileData';
import { revalidatePath } from 'next/cache';
import { cache } from "react";

const RandomJokeGenerator = cache(async () => {
    try {
        const res = await fetch(`https://official-joke-api.appspot.com/random_joke`, { cache: "no-cache" });
        return res.json();
    } catch (error) {
        return { setup: "", punchline: "" }
    }
});

async function Challenge47Page() {
    const joke = await RandomJokeGenerator();
    const fileData = GetFileData("/app/challenges/(challenge)/challenge47/page.tsx")
    return (
        <>
            <div className='space-y-5 text-center flex flex-col justify-center items-center'>
                <h1 className='text-2xl font-bold'>{"Random Joke😂"}</h1>
                <div className='bg-yellow-100 px-8 py-4 rounded space-y-2 text-left'>
                    <p className='text-blue-600 text-xl font-semibold'>{`Joke: ${joke?.setup || "No joke found"}`}</p>
                    <p className='text-red-500 text-xl font-medium'>{`Punchline: ${joke?.punchline || "No punchline found"}`}</p>
                </div>
                <form action={async () => {
                    "use server"
                    revalidatePath("/challenges/challenge47")
                }}>
                    <button type='submit' className='bg-secondary_green text-primary_green px-4 py-3 text-lg font-semibold rounded scale-100 active:scale-90 transition-all duration-500'>Generate random joke</button>
                </form>
            </div>
            <SyntaxPage fileData={fileData} syntaxTitle={"/app/challenges/(challenge)/challenge47/page.tsx"} isCopyData />
        </>
    )
}

export default Challenge47Page