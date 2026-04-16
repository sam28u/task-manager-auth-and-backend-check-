import { db } from "@/db";
import { users } from "@/db/schema";
import { eq } from "drizzle-orm";
import { NextRequest } from "next/server";

export async function GET(req: NextRequest) {
  const userId = req.headers.get("x-user-id"); 

  if (!userId) return Response.json({ error: "Not authenticated" }, { status: 401 });

  const [user] = await db.select().from(users).where(eq(users.id, userId));
  
  return Response.json({
    id: user.id,
    email: user.email,
    role: user.role
  });
}