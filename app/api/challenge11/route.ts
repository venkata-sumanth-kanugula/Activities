import { ITodoData } from "@/app/challenges/(challenge)/challenge11/lib";
import { NextRequest, NextResponse } from "next/server";
import { writeFileSync, readFileSync } from "node:fs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { v4 as uuidv4 } from 'uuid';

const filePath = "app/challenges/(challenge)/challenge11/todos.json";
const getJoinedPath = () => path.join(process.cwd(), filePath);
const getJSONData = async () => {
    try {
        const joinedPath = getJoinedPath();
        const jsonData = await readFile(joinedPath, "utf-8");
        return JSON.parse(jsonData) || [];
    } catch (error) {
        return [];
    }
}


const generateUUid = async () => {
    const jsonData = await getJSONData();
    let uniqueId = uuidv4();
    const isIdExists = !!jsonData?.length ? jsonData.some((each: ITodoData) => each.id === uniqueId) : false;

    if (isIdExists) {
        return generateUUid();
    }

    return uniqueId;
}


export async function GET(request: NextRequest) {
    try {
        const jsonData = await getJSONData();
        return NextResponse.json({ message: "Fetched Successfully", success: true, jsonData: jsonData.reverse() })
    } catch (error) {
        return NextResponse.json({ message: "Something went wrong!", error: true, jsonData: [] }, { status: 400 })
    }
}


export async function POST(request: NextRequest) {
    try {
        let jsonData = await getJSONData();
        const { todo } = await request.json();
        if (!todo) {
            return NextResponse.json({ message: "id and todo are required" }, { status: 400 });
        }

        const todoRecord = { id: await generateUUid(), todo, isCompleted: false }
        jsonData.push(todoRecord);
        const joinedPath = getJoinedPath();
        await writeFile(joinedPath, JSON.stringify(jsonData, null, 2), "utf-8");
        return NextResponse.json({ message: "Added successfully", success: true })
    } catch (error: any) {
        return NextResponse.json({ message: error.message, error: true }, { status: 400 })
    }
}


export async function PATCH(request: NextRequest) {
    try {
        let jsonData = await getJSONData();
        const { id } = await request.json();
        const todoIndex = jsonData.findIndex((each: ITodoData) => each.id === id);
        jsonData[todoIndex].isCompleted = !jsonData[todoIndex].isCompleted;

        await writeFile(filePath, JSON.stringify(jsonData, null, 2), "utf-8");
        return NextResponse.json({ message: "Added successfully", success: true });
    } catch (error) {
        return NextResponse.json({ message: "Something went wrong!", error: true }, { status: 400 })
    }
}


export async function DELETE(request: NextRequest) {
    try {
        let jsonData = await getJSONData();
        const { id } = await request.json();
        const todoIndex = jsonData.findIndex((each: ITodoData) => each.id === id);
        jsonData.splice(todoIndex, 1);

        await writeFile(filePath, JSON.stringify(jsonData, null, 2), "utf-8");
        return NextResponse.json({ message: "Added successfully", success: true });
    } catch (error) {
        return NextResponse.json({ message: "Something went wrong!", error: true }, { status: 400 })
    }
}