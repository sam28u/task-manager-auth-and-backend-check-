import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="relative min-h-screen bg-[#09090b] flex flex-col items-center justify-center overflow-hidden">
      {/* Decorative Glow */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-500/10 blur-[120px] rounded-full" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-500/10 blur-[120px] rounded-full" />

      <div className="relative z-10 max-w-4xl px-6 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-zinc-800 bg-zinc-900/50 text-xs font-medium text-zinc-400 mb-6">
          <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
          Backend Intern Assignment
        </div>
        
        <h1 className="text-6xl font-bold bg-gradient-to-b from-white to-zinc-500 bg-clip-text text-transparent mb-6">
          TaskOrb Architecture
        </h1>
        
        <p className="text-lg text-zinc-400 max-w-2xl mx-auto mb-10">
          A high-performance REST API built with <span className="text-white">Next.js 15</span>, 
          <span className="text-white"> Drizzle ORM</span>, and <span className="text-white">PostgreSQL</span>. 
          Featuring full RBAC and secure JWT flow.
        </p>

        <div className="flex gap-4 justify-center">
          <Link href="/dashboard" className="px-8 py-3 bg-zinc-100 text-black rounded-full font-semibold hover:bg-white transition-all transform hover:scale-105">
            View Dashboard
          </Link>
          <Link href="https://github.com/your-username" className="px-8 py-3 bg-zinc-900 border border-zinc-800 text-zinc-300 rounded-full font-semibold hover:bg-zinc-800 transition-all">
            Source Code
          </Link>
        </div>
      </div>
    </div>
  );
}