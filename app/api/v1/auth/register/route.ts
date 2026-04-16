import { } from "next/server";
import { db } from "@/db";
import { users } from "@/db/schema";
import { eq } from "drizzle-orm";
import { hash } from "bcryptjs";
import { SignJWT, jwtVerify } from "jose";

export async function POST(req: Request) {
    try {
        const { email, password, role } = await req.json();
        
        const hashedPassword = await hash(password, 12);
        
        const [user] = await db.insert(users).values({
            email,
            password: hashedPassword,
            role: role || "user" 
        }).returning();

        const jwt = await new SignJWT({ id: user.id, role: user.role })
            .setProtectedHeader({ alg: "HS256" })
            .setIssuedAt()
            .setExpirationTime("2h")
            .sign(new TextEncoder().encode(process.env.JWT_SECRET));

            return Response.json({ jwt, message: "User registered" }, { status: 201 });
    } catch (err) {
        console.error("Registration error:", err);
        return Response.json({ error: "Email already exists or server error" }, { status: 400 });
    }
}