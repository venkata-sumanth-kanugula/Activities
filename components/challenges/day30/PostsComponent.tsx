
"use client";
import Image from "next/image";
import { useRouter } from 'next/navigation';
import { FC, startTransition, useOptimistic } from 'react';
import { IPosts, UpdateLikes } from './serverAction';
import { HeartIcon } from "@heroicons/react/24/solid";

const PostsComponent: FC<{ posts: IPosts[] }> = ({ posts }) => {
    const router = useRouter();
    const [optimisticPosts, setOptimisticPosts] = useOptimistic(posts);

    async function handleLikeClick(index: number) {
        startTransition(() => {
            setOptimisticPosts((prev) => {
                let newPosts = [...prev];
                newPosts[index] = { ...newPosts[index], likes: newPosts[index].likes + 1 };
                return newPosts;
            });
        })

        await UpdateLikes(index);
        router.refresh();
    }
    return (
        <div>

            <div className='grid gap-6 xl:grid-cols-2 lg:grid-cols-2 md:grid-cols-1 sm:grid-cols-1 xs:grid-cols-1'>
                {optimisticPosts.map((each, index) => (
                    <div key={index} className='h-full relative bg-orange-100 shadow-md border border-slate-300 px-8 py-5 rounded-lg space-y-2'>
                        <h1 className='text-xl font-bold tracking-wide text-slate-800'>{each.title}</h1>
                        <Image
                            src={each.image_url}
                            key={index}
                            width={100}
                            height={100}
                            className='rounded-lg w-full'
                            alt={each.title}
                            objectFit='contain'
                        />
                        <p className='text-lg font-medium text-neutral-800'>{each.description}</p>
                        <button className='group  flex items-center justify-self-end bg-blue-200 px-4 py-3 rounded' onClick={() => handleLikeClick(index)}>
                            <HeartIcon className="size-8 fill-green-400 group-active:fill-green-700  group-active:scale-125 transition-all duration-75" />
                            <span className="text-lg font-semibold text-slate-800">{each.likes}Likes</span>
                        </button>
                    </div>
                ))}
            </div>
        </div>

    )
}

export default PostsComponent