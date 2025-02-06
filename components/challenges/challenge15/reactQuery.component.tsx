"use client";
import { useQuery } from '@tanstack/react-query';
import QueryProvider from './queryProvider';
import UserCard, { LoaderCards } from '../challenge13/UserCard';
import { useEffect, useState } from 'react';

const GetResults = async (total: number, signal: any) => {
    const response = await fetch(`https://randomuser.me/api/?results=${total}`, { cache: "no-store", signal });
    const { results } = await response.json();
    if (response.ok) return results;
    else return [];
}

const QueryComponent = ({ totalRecords }: { totalRecords?: number }) => {
    const [abortController, setAbortController] = useState<AbortController | null>(null)
    const { data, isLoading } = useQuery({
        queryKey: ["results"],
        queryFn: async () => {
            if (abortController) abortController.abort();
            const controller = new AbortController();
            setAbortController(controller);
            return GetResults(totalRecords || 10, controller.signal)
        },
        refetchOnWindowFocus: false,
        refetchOnMount: false,
        refetchOnReconnect: true,
    })

    useEffect(() => {
        return () => {
            abortController?.abort();
            setAbortController(null);
        }
    }, [])
    return (
        <div>
            <h1 className='text-xl font-semibold text-center mb-5'>Data Fetching using React query hook</h1>
            {isLoading ? <LoaderCards /> :
                <div className='grid xl:grid-cols-2 lg:grid-cols-2 md:grid-cols-1 sm:grid-cols-1 xs:grid-cols-1 gap-4 mb-6'>
                    {!!data?.length ? data.map((each: any, index: number) => (
                        <UserCard key={index} userData={each} />
                    )) : <p className='text-lg text-slate-400 font-medium'>No Records found</p>}
                </div>}
        </div>
    )
}

const ReactQueryComponent = ({ totalRecords }: { totalRecords?: number }) => {
    return (
        <QueryProvider >
            <QueryComponent totalRecords={totalRecords} />
        </QueryProvider>
    )
}

export default ReactQueryComponent;