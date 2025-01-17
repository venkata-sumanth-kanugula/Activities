import AddTodoForm from '@/components/challenges/day11/addTodoForm';
import { DeleteTodo, GetTodos, PostTodo, UpdateTodo } from './lib';
import dynamic from 'next/dynamic';

const TodoViewer = dynamic(() => import('@/components/challenges/day11/todoViewer'), { loading: () => <p>Loading</p> })

const Day11Page = async () => {
    const todosData = await GetTodos();
    console.log({ todosData }, "😂😂😂😂😂😂")
    return (
        <div>
            <h1 className='text-2xl mb-4 font-semibold text-center'>Todo task using server actions and mutations</h1>
            <div className='flex flex-col items-center'>
                <div className='flex flex-col gap-3 items-center bg-secondary_green p-4 rounded xl:w-[40vw] lg:w-[35vw] md:w-[45vw] sm:w-[60vw]'>
                    <AddTodoForm PostTodo={PostTodo} />
                    <div className='w-full flex flex-col gap-2 min-h-[25vh] h-[30vh] max-h-full overflow-y-auto pr-3'>
                        {!!todosData?.jsonData?.length ? todosData?.jsonData.map((each, index) => (
                            <TodoViewer todoData={each} key={each.id} UpdateTodo={UpdateTodo} DeleteTodo={DeleteTodo} />
                        )) :
                            <p className='text-center flex h-full items-center justify-center text-slate-700 text-lg'>Add todos above to view here</p>
                        }
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Day11Page