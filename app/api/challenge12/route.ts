import prismaClient from "@/app/challenges/(challenge)/challenge12/prismaClient";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
    try {
        const getTodo = await prismaClient.todos.findMany()
        return NextResponse.json({ message: "Fetched Successfully", success: true, data: getTodo.reverse() }, { status: 200 });
    } catch (error: any) {
        return NextResponse.json({ message: error.message, error: true }, { status: 400 });
    }
}

export async function POST(request: NextRequest) {
    try {
        const { todo } = await request.json();
        if (!todo) {
            return NextResponse.json({ message: "todo is required", error: true }, { status: 400 })
        }

        const postTodo = await prismaClient.todos.create({
            data: { todo, isCompleted: false, createdAt: new Date().toISOString() }
        });
        return NextResponse.json({ message: "Todo created Successfully", success: true, data: postTodo }, { status: 200 });
    } catch (error: any) {
        return NextResponse.json({ message: error.message, error: true }, { status: 400 });
    }
}

export async function PUT(request: NextRequest) {
    try {
        const { id } = await request.json();
        if (!id) {
            return NextResponse.json({ message: "id is required", error: true }, { status: 400 })
        }

        const todoData = await prismaClient.todos.findUnique({
            where: { id }
        })
        const updateTodoData = await prismaClient.todos.update({
            where: { id },
            data: { isCompleted: Boolean(!todoData?.isCompleted) }
        })
        return NextResponse.json({ message: "Updated Successfully", success: true, data: updateTodoData }, { status: 200 });

    } catch (error: any) {
        return NextResponse.json({ message: error.message, error: true }, { status: 400 });
    }
}

export async function DELETE(request: NextRequest) {
    try {
        const { id } = await request.json();
        if (!id) {
            return NextResponse.json({ message: "id is required", error: true }, { status: 400 })
        }

        const deleteTodoData = await prismaClient.todos.delete({ where: { id } });
        return NextResponse.json({ message: "Deleted Successfully", success: true, data: deleteTodoData }, { status: 200 });

    } catch (error: any) {
        return NextResponse.json({ message: error.message, error: true }, { status: 400 });
    }
}