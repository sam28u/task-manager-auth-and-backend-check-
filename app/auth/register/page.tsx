"use client";
import { useState } from "react";
import { Shield, User, Mail, Lock } from "lucide-react";
import { useRouter } from "next/navigation"; 

export default function Register() {
    const router = useRouter();
    const [role, setRole] = useState("user");
    const [formData, setFormData] = useState({ email: "", password: "" });
    const [loading, setLoading] = useState(false);
    const handleregister = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            const res = await fetch("/api/v1/auth/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    email: formData.email,
                    password: formData.password,
                    role: role
                }),
            });
            const data = await res.json();
            if (res.ok) {
                router.push("/auth/login");
            } else {
                alert(data.error || "Registration failed");
            }
        } catch (err) {
            console.error("Register Error:", err);
            alert("Something went wrong. Check console.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#0a0a0b] flex items-center justify-center p-6 text-zinc-100">
            <div className="w-full max-w-md bg-zinc-900/40 border border-zinc-800 p-8 rounded-3xl backdrop-blur-xl shadow-2xl">
                <h2 className="text-3xl font-bold text-white mb-2 text-center tracking-tight">Create Account</h2>
                <p className="text-zinc-500 text-center mb-8">Join the TaskOrb ecosystem.</p>

                <form onSubmit={handleregister} className="space-y-5">
                    {/* Email Input */}
                    <div className="space-y-2">
                        <label className="text-sm text-zinc-400 ml-1 font-medium">Email Address</label>
                        <div className="relative">
                            <Mail className="absolute left-3 top-3.5 w-5 h-5 text-zinc-600" />
                            <input 
                                required
                                type="email" 
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl py-3 pl-10 pr-4 text-white focus:ring-2 focus:ring-blue-500/50 transition-all outline-none" 
                                placeholder="name@example.com" 
                            />
                        </div>
                    </div>

                    {/* Role Selection */}
                    <div className="space-y-2">
                        <label className="text-sm text-zinc-400 ml-1 font-medium">Account Type</label>
                        <div className="grid grid-cols-2 gap-4">
                            <button
                                type="button"
                                onClick={() => setRole("user")}
                                className={`flex items-center justify-center gap-2 p-3 rounded-xl border font-semibold transition-all ${
                                    role === "user"
                                    ? "bg-blue-600/10 border-blue-500 text-blue-400"
                                    : "bg-zinc-950 border-zinc-800 text-zinc-500 hover:border-zinc-700"
                                }`}
                            >
                                <User className="w-4 h-4" /> User
                            </button>
                            <button
                                type="button"
                                onClick={() => setRole("admin")}
                                className={`flex items-center justify-center gap-2 p-3 rounded-xl border font-semibold transition-all ${
                                    role === "admin"
                                    ? "bg-violet-600/10 border-violet-500 text-violet-400"
                                    : "bg-zinc-950 border-zinc-800 text-zinc-500 hover:border-zinc-700"
                                }`}
                            >
                                <Shield className="w-4 h-4" /> Admin
                            </button>
                        </div>
                    </div>

                    {/* Password Input */}
                    <div className="space-y-2">
                        <label className="text-sm text-zinc-400 ml-1 font-medium">Password</label>
                        <div className="relative">
                            <Lock className="absolute left-3 top-3.5 w-5 h-5 text-zinc-600" />
                            <input 
                                required
                                type="password" 
                                value={formData.password}
                                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl py-3 pl-10 pr-4 text-white focus:ring-2 focus:ring-blue-500/50 transition-all outline-none" 
                                placeholder="••••••••" 
                            />
                        </div>
                    </div>

                    <button 
                        disabled={loading}
                        className="w-full bg-white text-black font-bold py-4 rounded-xl mt-4 hover:bg-zinc-200 transition-all transform active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {loading ? "Registering..." : "Complete Registration"}
                    </button>
                </form>
                
                <p className="mt-6 text-center text-sm text-zinc-500">
                    Already have an account? <a href="/auth/login" className="text-blue-400 hover:underline">Login</a>
                </p>
            </div>
        </div>
    );
}