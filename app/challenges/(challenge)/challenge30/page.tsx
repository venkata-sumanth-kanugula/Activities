import PostsComponent from '@/components/challenges/challenge30/PostsComponent';
import { GetAllPosts } from '@/components/challenges/challenge30/serverAction';

async function Challenge30Page() {
    const posts = await GetAllPosts();
    return (
        <div>
            <h1 className='text-xl font-semibold mb-4'>Challenge 30 Page</h1>
            <PostsComponent posts={posts} />
        </div>
    )
}

export default Challenge30Page