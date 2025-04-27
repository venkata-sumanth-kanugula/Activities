"use client";
import { ITodoData } from '@/app/challenges/(challenge)/challenge11/lib';
import { FC, useTransition } from 'react';

const CheckboxUpdate: FC<{ todoData: ITodoData, UpdateTodo: any }> = ({ todoData, UpdateTodo }) => {
    const [isPending, startTransition] = useTransition()
    return (
        <input type='checkbox'
            id={`isComplted_${todoData.id}`}
            name={`isComplted_${todoData.id}`}
            defaultChecked={todoData.isCompleted}
            onChange={() => startTransition(async () => {
                await UpdateTodo(todoData.id as string)
            })}
            disabled={isPending}
            className='size-6 accent-primary_green cursor-pointer rounded-xl'
        />
    )
}

export default CheckboxUpdate