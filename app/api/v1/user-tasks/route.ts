import { and, eq } from "drizzle-orm";
import { cookies } from "next/headers";
import { tasks, users } from "@/db/schema";

import { db } from "@/db";
export async function GET(req: Request) {
    const token = (await cookies()).get("token")?.value;
    if (!token) return Response.json({ error: "Unauthorized" }, { status: 401 });
    try {
        const userId = req.headers.get("x-user-id");
        const tasksList = await db.select().from(tasks).where(eq(tasks.userId, userId!));
        if (tasksList.length === 0) {
            return Response.json([]);
        }
        return Response.json(tasksList);
    } catch (err) {
        return Response.json({ error: "Invalid token" }, { status: 401 });
    }
}