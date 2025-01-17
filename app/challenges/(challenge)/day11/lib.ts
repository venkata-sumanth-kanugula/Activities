"use server";
import { revalidatePath } from "next/cache";
import { headers } from "next/headers";

export async function getCurrentOrigin() {
    const customHeaders = await headers()
    const host = customHeaders.get("host");
    const protocol = host?.includes("localhost") ? "http" : "https";
    return `${protocol}://${host}`;
}

const getApiUrl = async () => {
    const origin = await getCurrentOrigin();
    console.log(origin, "😂😂😂origin😂😂")
    return `${origin}/api/day11`;
}


interface ICommonResponse {
    message: string;
    success?: boolean;
    error: boolean
}

export interface ITodoData {
    id?: number | string;
    todo: string;
    isCompleted?: boolean;
}

export interface ITodos extends ICommonResponse {
    jsonData: ITodoData[]
}

export const GetTodos = async (): Promise<ITodos> => {
    const api_url = await getApiUrl();
    try {

        const response = await fetch(api_url, { cache: "no-store" });
        const result = await response.json()
        return result;
    } catch (error: any) {
        return { message: error.message, error: true, jsonData: [] }
    }
}

export const PostTodo = async ({ todo }: ITodoData): Promise<ICommonResponse> => {
    const api_url = await getApiUrl();
    try {
        const response = await fetch(api_url, { cache: "no-store", method: "POST", body: JSON.stringify({ todo }) });
        const result = await response.json();
        revalidatePath("/challenges/day11");
        return result;
    } catch (error: any) {
        return { message: error.message, error: true }
    }
}

export const UpdateTodo = async (id: string): Promise<ICommonResponse> => {
    const api_url = await getApiUrl();
    try {
        const response = await fetch(api_url, { cache: "no-store", method: "PATCH", body: JSON.stringify({ id }) });
        const result = await response.json();
        revalidatePath("/challenges/day11");
        return result;
    } catch (error: any) {
        return { message: error.message, error: true }
    }
}

export const DeleteTodo = async (id: string): Promise<ICommonResponse> => {
    const api_url = await getApiUrl();
    try {
        const response = await fetch(api_url, { cache: "no-store", method: "DELETE", body: JSON.stringify({ id }) });
        const result = await response.json();
        revalidatePath("/challenges/day11");
        return result;
    } catch (error: any) {
        return { message: error.message, error: true }
    }
}

