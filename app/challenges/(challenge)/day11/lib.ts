"use server";
import { Base_Url } from "@/utils/day10Utils";
import { revalidatePath } from "next/cache";

const api_url = `${Base_Url}/api/day11`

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
    try {

        const response = await fetch(api_url, { cache: "no-store" });
        const result = await response.json()
        return result;
    } catch (error: any) {
        return { message: error.message, error: true, jsonData: [] }
    }
}

export const PostTodo = async ({ todo }: ITodoData): Promise<ICommonResponse> => {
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
    try {
        const response = await fetch(api_url, { cache: "no-store", method: "DELETE", body: JSON.stringify({ id }) });
        const result = await response.json();
        revalidatePath("/challenges/day11");
        return result;
    } catch (error: any) {
        return { message: error.message, error: true }
    }
}

