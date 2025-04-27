"use server";
import { ITodoData } from '@/app/challenges/(challenge)/challenge11/lib';
import { HydrateComponent } from '@/components/StyledComponents';
import { TrashIcon } from '@heroicons/react/24/outline';
import Form from 'next/form';
import CheckboxUpdate from './checkboxUpdate';


const TodoViewer = async ({ todoData, UpdateTodo, DeleteTodo }: { todoData: ITodoData, UpdateTodo: any, DeleteTodo: any }) => {

    async function handleDelete(formData: FormData) {
        "use server";
        await DeleteTodo(todoData.id as string)
    }

    return (
        <div className='flex items-center justify-between w-full bg-slate-100 rounded p-3 '>
            <p className={`w-[85%] font-semibold text-lg text-slate-800 transition-all ${todoData?.isCompleted ? "line-through" : ""}`}>{todoData.todo}</p>
            <div className='flex gap-3 items-center'>
                <HydrateComponent>
                    <CheckboxUpdate todoData={todoData} UpdateTodo={UpdateTodo} />
                </HydrateComponent>
                <Form action={handleDelete}>
                    <button type='submit' className='bg-red-200 p-1.5 rounded text-red-600 hover:text-red-200 hover:bg-red-600 transition-all'><TrashIcon className='size-4' /></button>
                </Form>
            </div>

        </div >
    )
}

export default TodoViewer