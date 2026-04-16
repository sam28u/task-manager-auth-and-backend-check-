import { db } from "@/db";
import { users } from "@/db/schema";
import { eq } from "drizzle-orm";
import { compare } from "bcryptjs";
import { SignJWT } from "jose";
import { cookies } from "next/headers";
import { z } from "zod";

const loginSchema = z.object({
  email: z.string().email("Invalid email format"),
  password: z.string().min(1, "Password is required"),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const validation = loginSchema.safeParse(body);

    if (!validation.success) {
      return Response.json({ error: validation.error.issues[0].message }, { status: 400 });
    }

    const { email, password } = validation.data;
    const [user] = await db.select()
      .from(users)
      .where(eq(users.email, email.toLowerCase().trim()));

    if (!user || !(await compare(password, user.password))) {
      return Response.json({ error: "Invalid email or password" }, { status: 401 });
    }

    const secret = new TextEncoder().encode(process.env.JWT_SECRET);
    const token = await new SignJWT({ id: user.id, role: user.role, email: user.email })
      .setProtectedHeader({ alg: "HS256" })
      .setIssuedAt()
      .setExpirationTime("2h")
      .sign(secret);

    const cookieStore = await cookies();
    cookieStore.set("token", token, {
      path: "/",
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 7200,
    });

    return Response.json({ message: "Login successful", role: user.role });
  } catch (error) {
    return Response.json({ error: "Server error" }, { status: 500 });
  }
}