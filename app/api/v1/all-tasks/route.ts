import { db } from "@/db/index";
import { tasks } from "@/db/schema";
import { cookies } from "next/headers";

export async function GET(req: Request) {
    const token = (await cookies()).get("token")?.value;
    if (!token) return Response.json({ error: "Unauthorized" }, { status: 401 });
    try {
        const tasksList = await db.select().from(tasks);    
        if (tasksList.length === 0) {
            return Response.json([]);
        } 
        return Response.json(tasksList);
    } catch (err) {
        return Response.json({ error: "Invalid token" }, { status: 401 });
    }
}