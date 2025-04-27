import UserCard from '@/components/challenges/challenge13/UserCard';
import { GoBackButton } from '@/components/StyledComponents';

export const revalidate = 300

export const dynamicParams = true;

const GetResults = async () => {
    const response = await fetch("https://randomuser.me/api/?results=10");
    if (response.ok) {
        const { results } = await response.json();
        return results;
    }
    else return [];
}


const challenge16Page = async () => {
    const results = await GetResults()
    const utcDate = new Date();

    const istOffset = 5 * 60 + 30;
    const istDate = new Date(utcDate.getTime() + istOffset * 60 * 1000);
    const istResult = istDate.toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });
    console.log("IST Time:", istResult);
    return (
        <div>
            <h1 className='text-xl text-center mb-4 font-semibold'>Challenge 16 Page - ISR</h1>
            <div className='bg-secondary_green p-4 rounded mb-5'>
                <p className='font-medium text-slate-900 text-lg'>
                    {"Revalidate the data for every "}
                    <span className='font-bold text-green-600' >{"300 seconds"}</span>
                    {". So, refresh the page to revalidate and generate new data after "}
                    <span className='font-bold text-green-600' >{"300 seconds"}</span>
                </p>
                <p className='font-medium text-slate-900 text-lg mt-2'>
                    {"Current Generated Build: "}
                    <span className='font-bold text-green-600 uppercase' >{istResult}</span>
                </p>
            </div>
            <div className='grid xl:grid-cols-2 lg:grid-cols-2 md:grid-cols-1 sm:grid-cols-1 xs:grid-cols-1 gap-4 mb-6'>
                {!!results?.length ? results.map((each: any, index: number) => (
                    <UserCard key={index} userData={each} />
                )) : <p className='text-lg text-slate-400 font-medium'>No Records found</p>}
            </div>
            <GoBackButton />
        </div>
    )
}

export default challenge16Page;