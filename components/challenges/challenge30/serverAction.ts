"use server";

import { revalidatePath } from "next/cache";

let posts = [
    {
        title: "Getting Started with Next.js 14",
        description: "Learn the fundamentals of Next.js 14 and server components architecture",
        image_url: "https://picsum.photos/600/400?random=1",
        likes: 45
    },
    {
        title: "Mastering TypeScript in 2024",
        description: "Advanced TypeScript patterns for modern web development",
        image_url: "https://picsum.photos/600/400?random=2",
        likes: 38
    },
    {
        title: "The Future of AI in Web Development",
        description: "Exploring GPT-4 and AI-assisted coding tools",
        image_url: "https://picsum.photos/600/400?random=3",
        likes: 52
    },
    {
        title: "Responsive Design Best Practices",
        description: "Modern techniques for building adaptive UIs",
        image_url: "https://picsum.photos/600/400?random=4",
        likes: 29
    }
];

export interface IPosts {
    title: string;
    description: string;
    image_url: string;
    likes: number
}

export async function GetAllPosts(): Promise<IPosts[]> {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(posts)
        }, 3000)
    })
}

export async function UpdateLikes(index: number) {
    posts[index].likes = posts[index].likes + 1;
    revalidatePath("/challenges/challenge30")

}