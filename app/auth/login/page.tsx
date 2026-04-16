"use client";
import { useState } from "react";
import Link from "next/link";
import { LogIn, Mail, Lock, ChevronRight } from "lucide-react";
import { useRouter } from "next/navigation"; 

export default function LoginPage() {
    const [loading, setLoading] = useState(false);
    const router = useRouter(); 
    const [formData, setFormData] = useState({ email: "", password: "" });
    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const res = await fetch("/api/v1/auth/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            const data = await res.json();

            if (res.ok) {
                window.location.href = "/dashboard";
            } else {
                alert(data.error || "Login failed. Check your credentials.");
            }
        } catch (err) {
            alert("Network error. Is the backend running?");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#0a0a0b] flex items-center justify-center p-6">
            <div className="w-full max-w-md space-y-8 bg-zinc-900/40 border border-zinc-800 p-8 rounded-3xl backdrop-blur-xl shadow-2xl">
                <div className="text-center">
                    <div className="mx-auto w-12 h-12 bg-violet-500/10 rounded-2xl flex items-center justify-center mb-4 border border-violet-500/20">
                        <LogIn className="w-6 h-6 text-violet-400" />
                    </div>
                    <h2 className="text-3xl font-bold text-white tracking-tight">Welcome Back</h2>
                    <p className="text-zinc-500 mt-2">Enter your details to access TaskOrb.</p>
                </div>

                <form onSubmit={handleLogin} className="space-y-6">
                    <div className="space-y-4">
                        <div className="relative">
                            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-600" />
                            <input
                                type="email"
                                required
                                placeholder="Email Address"
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value.trim() })}
                                className="w-full bg-black/50 border border-zinc-800 rounded-xl py-3 pl-11 pr-4 text-white focus:ring-2 focus:ring-violet-500/50 outline-none"
                            />
                        </div>
                        <div className="relative">
                            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-600" />
                            <input
                                type="password"
                                className="w-full bg-black/50 border border-zinc-800 rounded-xl py-3 pl-11 pr-4 text-white focus:ring-2 focus:ring-violet-500/50 outline-none"
                                placeholder="Password"
                                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                            />
                        </div>
                    </div>

                    <button className="w-full bg-linear-to-r from-blue-600 to-violet-600 text-white font-bold py-3 rounded-xl hover:opacity-90 transition-all flex items-center justify-center gap-2">
                        Sign In <ChevronRight className="w-4 h-4" />
                    </button>
                </form>

                <div className="text-center space-y-4">
                    <p className="text-zinc-500 text-sm">
                        Don't have an account?{" "}
                        <Link href="/auth/register" className="text-violet-400 hover:text-violet-300 font-medium">Create one</Link>
                    </p>
                </div>
            </div>
        </div>
    );
}