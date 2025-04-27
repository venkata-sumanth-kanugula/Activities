import { ArrowUpTrayIcon } from '@heroicons/react/24/outline';
import Form from 'next/form';

const AddTodoForm = async ({ PostTodo }: { PostTodo: any }) => {

    const handleSubmit = async (formData: FormData) => {
        "use server";
        const todo: any = formData.get("todo");
        await PostTodo({ todo })
    }

    return (
        <Form className='flex gap-5 items-center bg-slate-800 p-4 rounded-xl w-full mb-2' action={handleSubmit}>
            <textarea
                placeholder='Enter Task Todo'
                required
                id='todo'
                name='todo'
                rows={3}
                className='text-xl border border-secondary_green outline-primary_green px-3 py-1 rounded-[4px] w-full text-primary_green placeholder:font-normal font-medium'
            />
            <button type='submit' name='submmit-btn' className="flex items-center gap-2 bg-primary_green text-secondary_green px-3 py-2 rounded font-medium text-xl">
                <p>Submit</p>
                <ArrowUpTrayIcon className='size-5' />
            </button>
        </Form>
    )
}

export default AddTodoForm