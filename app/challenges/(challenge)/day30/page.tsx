import PostsComponent from '@/components/challenges/day30/PostsComponent';
import { GetAllPosts } from '@/components/challenges/day30/serverAction';

async function Day30Page() {
    const posts = await GetAllPosts();
    return (
        <div>
            <h1>Day30Page</h1>
            <PostsComponent posts={posts} />
        </div>
    )
}

export default Day30Page