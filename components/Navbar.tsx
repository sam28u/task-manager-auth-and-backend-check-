"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { 
  LayoutDashboard, 
  LogOut, 
  User, 
  Settings, 
  Globe, 
  Loader2, 
  Users, 
  ShieldCheck 
} from "lucide-react";

export default function Navbar({ userRole }: { userRole: string }) {
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [user, setUser] = useState<{ email: string; role: string } | null>(null);

  useEffect(() => {
    let isMounted = true;
    const checkUser = async () => {
      try {
        const res = await fetch("/api/v1/auth/me");
        if (res.ok) {
          const data = await res.json();
          if (isMounted && data) setUser(data);
        }
      } catch (err) {
        console.error("Auth check failed", err);
      }
    };
    checkUser();
    return () => { isMounted = false; };
  }, []);

  const handleLogout = async () => {
    setIsLoggingOut(true);
    await fetch("/api/v1/auth/logout", { method: "POST" });
    window.location.href = "/auth/login";
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-zinc-800 bg-[#0a0a0b]/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-16">
        
        {/* Branding */}
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-violet-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold">T</span>
          </div>
          <span className="text-white font-bold hidden md:block text-xl">TaskOrb</span>
        </Link>

        <div className="flex items-center gap-6">
          <Link href="/dashboard" className="text-sm text-zinc-400 hover:text-white flex items-center gap-2 transition-colors">
            <LayoutDashboard className="w-4 h-4" /> Overview
          </Link>

          {userRole === "admin" && (
            <>
              <div className="h-4 w-[1px] bg-zinc-800 hidden md:block"></div>
              <Link href="/dashboard/all-tasks" className="text-sm text-zinc-400 hover:text-white flex items-center gap-2 transition-colors">
                <Globe className="w-4 h-4 text-violet-400" /> All Tasks
              </Link>
            </>
          )}
        </div>

        <div className="flex items-center gap-4">
          <div className="text-right hidden sm:block">
            <p className="text-xs text-white leading-none mb-1">{user?.email || "Loading..."}</p>
            <div className="flex items-center justify-end gap-1">
              {userRole === "admin" && <ShieldCheck className="w-3 h-3 text-violet-500" />}
              <p className="text-[10px] text-zinc-500 uppercase font-bold tracking-tighter">
                {user?.role || userRole}
              </p>
            </div>
          </div>

          <div className="h-8 w-[1px] bg-zinc-800 mx-1"></div>

          <button 
            onClick={handleLogout} 
            disabled={isLoggingOut}
            className="p-2 text-zinc-500 hover:text-red-400 transition-colors disabled:opacity-50"
          >
            {isLoggingOut ? <Loader2 className="w-5 h-5 animate-spin" /> : <LogOut className="w-5 h-5" />}
          </button>
        </div>
      </div>
    </nav>
  );
}