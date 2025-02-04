import React from 'react'
import useSWR from 'swr';
import UserCard, { LoaderCards } from '../challenge13/UserCard';

const GetResults = async (api_url: string) => {
    const response = await fetch(api_url, { cache: "no-store" });
    const { results } = await response.json();
    if (response.ok) return results;
    else return [];
}

const SWRComponent = () => {
    const { data, isLoading, } = useSWR(
        "https://randomuser.me/api/?results=10",
        GetResults, {
        revalidateOnFocus: false,
        revalidateOnReconnect: true,
        revalidateOnMount: true
    });

    return (
        <div>
            <h1 className='text-xl font-semibold text-center mb-5'>Data Fetching using SWR hook</h1>
            {isLoading ? <LoaderCards /> :
                <div className='grid xl:grid-cols-2 lg:grid-cols-2 md:grid-cols-1 sm:grid-cols-1 xs:grid-cols-1 gap-4 mb-6'>
                    {!!data?.length ? data.map((each: any, index: number) => (
                        <UserCard key={index} userData={each} />
                    )) : <p className='text-lg text-slate-400 font-medium'>No Records found</p>}
                </div>}
        </div>
    )
}

export default SWRComponent