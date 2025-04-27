"use server";
import { revalidatePath } from "next/cache";
import { Base_Url } from "@/utils/constants";
import { ICommonResponse } from "@/utils/interfaces";

const api_url = `${Base_Url}/api/challenge12`;

interface ITodoPrisma extends ICommonResponse {
    data: any
}

export const GetTodoPrisma = async (): Promise<ITodoPrisma> => {
    try {
        const response = await fetch(api_url, { cache: "no-store", });

        if (!response.ok) {
            return { message: "error occured....", error: true, data: [] };
        }
        const result = await response.json();
        return result;
    } catch (error: any) {
        return { message: error.message, error: true, data: [] }
    }
}

export const CreateTodoPrisma = async ({ todo }: { todo: string }): Promise<ITodoPrisma> => {
    try {
        const response = await fetch(api_url, { method: "POST", body: JSON.stringify({ todo }), cache: "no-store", })
        const result = await response.json();
        revalidatePath("/challenges/challenge12");
        return result;
    } catch (error: any) {
        return { message: error.message, error: true, data: {} }
    }
}

export const UpdateTodoPrisma = async (id: string): Promise<ITodoPrisma> => {
    try {
        const response = await fetch(api_url, { method: "PUT", body: JSON.stringify({ id }), cache: "no-store", })
        const result = await response.json();
        revalidatePath("/challenges/challenge12");
        return result;
    } catch (error: any) {
        return { message: error.message, error: true, data: {} }
    }
}

export const DeleteteTodoPrisma = async (id: string): Promise<ITodoPrisma> => {
    try {
        const response = await fetch(api_url, { method: "DELETE", body: JSON.stringify({ id }), cache: "no-store", })
        const result = await response.json();
        revalidatePath("/challenges/challenge12");
        return result;
    } catch (error: any) {
        return { message: error.message, error: true, data: {} }
    }
}