import UserCard from '@/components/challenges/challenge13/UserCard';
import { GoBackButton } from '@/components/StyledComponents';

const GetResults = async () => {
    const response = await fetch("https://randomuser.me/api/?results=10", { cache: "no-store" });
    if (response.ok) {
        const { results } = await response.json();
        return results;

    }
    else return [];
}

const StaticSiteGeneration = async () => {
    const results = await GetResults();
    return (
        <div>
            <h1 className='text-xl text-center mb-4 font-semibold'>Static Site Generated Page</h1>
            <div className='grid xl:grid-cols-2 lg:grid-cols-2 md:grid-cols-1 sm:grid-cols-1 xs:grid-cols-1 gap-4 mb-6'>
                {!!results?.length ? results.map((each: any, index: number) => (
                    <UserCard key={index} userData={each} />
                )) : <p className='text-lg text-slate-400 font-medium'>No Records found</p>}
            </div>
            <GoBackButton />
        </div>
    )
}

export default StaticSiteGeneration