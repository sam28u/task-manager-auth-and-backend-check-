import { } from "drizzle-orm/pg-core";
import { db } from "@/db";
import { tasks } from "@/db/schema";
import { and, eq } from "drizzle-orm";
import { cookies } from "next/headers";
import { NextRequest } from "next/server";

export async function GET(req: NextRequest) {
  try {
    const userId = req.headers.get("x-user-id");

    if (!userId) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const userTasks = await db
      .select()
      .from(tasks)
      .where(eq(tasks.userId, userId));

    return Response.json(userTasks);
  } catch (error) {
    console.error("Fetch Tasks Error:", error);
    return Response.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

export async function POST(req: Request) {
    const token = (await cookies()).get("token")?.value;
    if (!token) return Response.json({ error: "Unauthorized" }, { status: 401 });
    try {
        const userId = req.headers.get("x-user-id");
        const { title , description} = await req.json();
        const newTask = await db.insert(tasks).values({
            title,
            description,
            userId: userId as string,
        }).returning();
        return Response.json(newTask[0]);
    } catch (err) {
        return Response.json({ error: "Invalid token" }, { status: 401 });
    }
}

export async function DELETE(req: Request) {
    const token = (await cookies()).get("token")?.value;
    if (!token) return Response.json({ error: "Unauthorized" }, { status: 401 });
    try {
        const { searchParams } = new URL(req.url);
        const id = searchParams.get("id");
        const userId = req.headers.get("x-user-id");
        const role = req.headers.get("x-user-role");
        if (!id) return Response.json({ error: "ID required" }, { status: 400 });
        const whereClause = role === "admin"
            ? eq(tasks.id, id)
            : and(eq(tasks.id, id), eq(tasks.userId, userId!));
        await db.delete(tasks).where(whereClause);
        return Response.json({ message: "Deleted" });
    } catch (err) {
        return Response.json({ error: "Invalid token" }, { status: 401 });
    }
}

export async function PATCH(req: Request) {
    const token = (await cookies()).get("token")?.value;
    if (!token) return Response.json({ error: "Unauthorized" }, { status: 401 });
    try {
        const userId = req.headers.get("x-user-id");
        const { id, title, description } = await req.json();
        const updatedTask = await db.update(tasks)
            .set({ title, description })
            .where(and(eq(tasks.id, id), eq(tasks.userId, userId!)))
            .returning();
        if (updatedTask.length === 0) {
            return Response.json({ error: "Task not found or unauthorized" }, { status: 404 });
        }
        return Response.json(updatedTask[0]);
    } catch (err) {
        return Response.json({ error: "Invalid token" }, { status: 401 });
    }
}

export async function PUT(req: NextRequest) {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    const { title, description } = await req.json();

    if (!id) return Response.json({ error: "Missing ID" }, { status: 400 });

    await db.update(tasks)
        .set({ title, description })
        .where(eq(tasks.id, id));

    return Response.json({ message: "Updated successfully" });
}