import React from 'react'
import { CreateTodoPrisma, DeleteteTodoPrisma, GetTodoPrisma, UpdateTodoPrisma } from './lib'
import AddTodoForm from '@/components/challenges/day11/addTodoForm';
import TodoViewer from '@/components/challenges/day11/todoViewer';
import prismaClient from './prismaClient';

const Day12Page = async () => {
    const todosData = await prismaClient.todos.findMany();
    console.log({ todosData }, "😂😂😂😂😂😂😂😂")
    return (
        <div>
            <h1 className='text-2xl mb-4 font-semibold text-center'>Todo task using server actions and mutations</h1>
            <div className='flex flex-col items-center'>
                <div className='flex flex-col gap-3 items-center bg-secondary_green p-4 rounded xl:w-[40vw] lg:w-[35vw] md:w-[45vw] sm:w-[60vw]'>
                    <AddTodoForm PostTodo={CreateTodoPrisma} />
                    <div className='w-full flex flex-col gap-2 min-h-[25vh] h-[30vh] max-h-full overflow-y-auto pr-3'>
                        {!!todosData?.length ? todosData?.map((each: any, index: number) => (
                            <TodoViewer todoData={each} key={each.id} UpdateTodo={UpdateTodoPrisma} DeleteTodo={DeleteteTodoPrisma} />
                        )) :
                            <p className='text-center flex h-full items-center justify-center text-slate-700 text-lg'>Add todos above to view here</p>
                        }
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Day12Page