"use client";
import React, { useReducer } from 'react'
import { Decrement, Increment, InputComp } from '../challenge22/ZustandComponent'
import CounterReducer, { CounterActions, CounterInitialState } from './Reducer';

const CounterComponent = () => {
    const [state, dispatch] = useReducer(CounterReducer, CounterInitialState)
    const increment = (value?: any) => {
        dispatch({ type: CounterActions.INCREMENT, payload: value })
    }

    const decrement = (value?: any) => {
        dispatch({ type: CounterActions.DECREMENT, payload: value })
    }


    return (
        <div className='flex flex-col items-center bg-slate-200 p-5 rounded space-y-6'>
            <div>
                <h6 className='text-xl text-center font-medium mb-2'>Decrement by value</h6>
                <div className='flex gap-2 items-center'>
                    {[5, 10, 20, 25, 30, 35, 40, 45].map((each, index) => (
                        <button key={index} onClick={() => decrement(each)} className='bg-red-300 rounded px-4 py-1.5 text-red-600 font-medium text-lg active:text-red-300 active:bg-red-600 transition-all duration-150'>{each}</button>
                    ))}
                </div>
            </div>
            <div className='flex gap-3 items-center my-3  justify-center '>
                <Decrement decrement={decrement} />
                <InputComp value={state.count} />
                <Increment increment={increment} />
            </div>
            <div>
                <h6 className='text-xl text-center font-medium mb-2'>Increment by value</h6>
                <div className='flex gap-2 items-center'>
                    {[5, 10, 20, 25, 30, 35, 40, 45].map((each, index) => (
                        <button key={index} onClick={() => increment(each)} className='bg-green-300 rounded px-4 py-1.5 text-green-600 font-medium text-lg active:text-green-300 active:bg-green-600 transition-all duration-150'>{each}</button>
                    ))}
                </div>
            </div>


        </div>

    )
}

export default CounterComponent