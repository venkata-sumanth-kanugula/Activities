
"use client";
import { MinusCircleIcon, PlusCircleIcon } from '@heroicons/react/24/outline';
import React from 'react'

import { create } from "zustand";

interface ICounterStore {
    count: number;
    increment: (value?: number) => void;
    decrement: (value?: number) => void;
}

export const CounterStore = create<ICounterStore>()((set) => ({
    count: new Date().getFullYear(),
    increment: (value?: number) => set((state) => ({ count: (state.count + (value ? value : 1)) })),
    decrement: (value?: number) => set((state) => ({ count: state.count - (value ? value : 1) })),
}))

export const InputComp = ({ value }: { value: any }) => {
    return (
        <input
            className='flex text-center border rounded-xl  w-48 max-w-full px-4 py-2 text-2xl'
            id="count" name='count'
            placeholder={"Enter number"}
            defaultValue={value} readOnly />
    )
}

export const Decrement = ({ decrement }: { decrement: any }) => {
    return <button
        onClick={() => decrement()}
        className='bg-red-300 text-red-600 p-2.5 rounded-xl transition-all duration-150 active:bg-red-600 active:text-red-300 active:shadow-md active:shadow-red-300'
    >
        <MinusCircleIcon className='size-7' />
    </button>
}

export const Increment = ({ increment }: { increment: any }) => {
    return <button
        onClick={() => increment()}
        className='bg-green-300 text-green-600 p-2.5 rounded-xl transition-all duration-150 active:bg-green-600 active:text-green-300 active:shadow-md active:shadow-green-300'
    >
        <PlusCircleIcon className='size-7' />
    </button>

}


export default function ZustandComponent() {
    const store = CounterStore();
    return (
        <div className='flex flex-col items-center bg-slate-200 p-5 rounded space-y-6'>
            <div>
                <h6 className='text-xl text-center font-medium mb-2'>Decrement by value</h6>
                <div className='flex gap-2 items-center'>
                    {[5, 10, 20, 25, 30, 35, 40, 45].map((each, index) => (
                        <button key={index} onClick={() => store.decrement(each)} className='bg-red-300 rounded px-4 py-1.5 text-red-600 font-medium text-lg active:text-red-300 active:bg-red-600 transition-all duration-150'>{each}</button>
                    ))}
                </div>
            </div>
            <div className='flex gap-3 items-center my-3  justify-center '>
                <Decrement decrement={store.decrement} />
                <InputComp value={store.count} />
                <Increment increment={store.increment} />
            </div>
            <div>
                <h6 className='text-xl text-center font-medium mb-2'>Increment by value</h6>
                <div className='flex gap-2 items-center'>
                    {[5, 10, 20, 25, 30, 35, 40, 45].map((each, index) => (
                        <button key={index} onClick={() => store.increment(each)} className='bg-green-300 rounded px-4 py-1.5 text-green-600 font-medium text-lg active:text-green-300 active:bg-green-600 transition-all duration-150'>{each}</button>
                    ))}
                </div>
            </div>


        </div>
    )
}


