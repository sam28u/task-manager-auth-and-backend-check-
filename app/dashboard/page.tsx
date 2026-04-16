"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { 
  Plus, Trash2, Edit3, Shield, Loader2, 
  Search, AlignLeft, X, AlertTriangle 
} from "lucide-react";
import Navbar from "@/components/Navbar";

interface Task {
    id: string;
    title: string;
    description: string;
}

interface UserProfile {
    id: string;
    email: string;
    role: "user" | "admin";
}

export default function Dashboard() {
    const router = useRouter();
    const [tasks, setTasks] = useState<Task[]>([]);
    const [user, setUser] = useState<UserProfile | null>(null);
    const [searchQuery, setSearchQuery] = useState("");
    const [loading, setLoading] = useState(true);

    // Modal States
    const [isEditOpen, setIsEditOpen] = useState(false);
    const [isDeleteOpen, setIsDeleteOpen] = useState(false);
    const [activeTask, setActiveTask] = useState<Task | null>(null);

    const fetchData = async () => {
        try {
            const [uRes, tRes] = await Promise.all([
                fetch("/api/v1/auth/me"),
                fetch("/api/v1/protected/tasks")
            ]);
            if (uRes.ok) setUser(await uRes.json());
            if (tRes.ok) setTasks(await tRes.json());
        } finally { setLoading(false); }
    };

    useEffect(() => { fetchData(); }, []);

    // Filter Logic
    const filteredTasks = tasks.filter(t => 
        t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.description?.toLowerCase().includes(searchQuery.toLowerCase())
    );

    // --- Action Handlers ---
    const handleUpdate = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!activeTask) return;
        const res = await fetch(`/api/v1/protected/tasks?id=${activeTask.id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(activeTask),
        });
        if (res.ok) {
            setIsEditOpen(false);
            fetchData();
        }
    };

    const handleDelete = async () => {
        if (!activeTask) return;
        const res = await fetch(`/api/v1/protected/tasks?id=${activeTask.id}`, { method: "DELETE" });
        if (res.ok) {
            setIsDeleteOpen(false);
            setTasks(prev => prev.filter(t => t.id !== activeTask.id));
        }
    };

    if (loading && !user) {
        return (
            <div className="min-h-screen bg-[#0a0a0b] flex items-center justify-center">
                <Loader2 className="w-10 h-10 animate-spin text-blue-500" />
            </div>
        );
    }

    return (
        <>
            <Navbar userRole={user?.role || "user"} />
            
            <div className="min-h-screen bg-[#0a0a0b] text-zinc-100 p-8">
                <div className="max-w-5xl mx-auto">
                    {/* Header */}
                    <header className="flex justify-between items-end mb-12">
                        <div>
                            <h2 className="text-3xl font-bold text-white tracking-tight">
                                Welcome, <span className="text-blue-400">{user?.email.split('@')[0]}</span>
                            </h2>
                            <p className="text-zinc-500">Manage your tasks and workspace.</p>
                        </div>
                        <div className="flex items-center gap-3 px-4 py-2 bg-zinc-900 border border-zinc-800 rounded-lg">
                            <Shield className="w-4 h-4 text-violet-400" />
                            <span className="text-sm font-bold uppercase tracking-widest">{user?.role} Mode</span>
                        </div>
                    </header>

                    {/* Action Bar */}
                    <div className="flex gap-4 mb-10">
                        <div className="relative flex-1">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                            <input
                                type="text"
                                placeholder="Advanced Search..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full bg-zinc-900/50 border border-zinc-800 rounded-xl px-11 py-3 outline-none focus:ring-2 focus:ring-blue-500/50"
                            />
                        </div>
                        <button onClick={() => router.push("/dashboard/add-task")} className="bg-white text-black px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-zinc-200">
                            <Plus className="w-5 h-5" /> Add Task
                        </button>
                    </div>

                    {/* Task Grid */}
                    <div className="grid gap-4">
                        {filteredTasks.map((task) => (
                            <div key={task.id} className="group flex items-start justify-between p-6 bg-zinc-900/40 border border-zinc-800/50 rounded-2xl hover:border-zinc-700 transition-all">
                                <div className="flex-1">
                                    <h3 className="text-zinc-100 font-bold text-lg mb-1">{task.title}</h3>
                                    <p className="text-zinc-500 text-sm line-clamp-2">{task.description}</p>
                                </div>
                                <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button onClick={() => { setActiveTask(task); setIsEditOpen(true); }} className="p-2 hover:bg-zinc-800 rounded-lg text-zinc-400 hover:text-white">
                                        <Edit3 className="w-4 h-4" />
                                    </button>
                                    <button onClick={() => { setActiveTask(task); setIsDeleteOpen(true); }} className="p-2 hover:bg-red-500/10 rounded-lg text-zinc-400 hover:text-red-500">
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {isEditOpen && activeTask && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
                    <div className="bg-zinc-900 border border-zinc-800 w-full max-w-lg rounded-3xl p-8 shadow-2xl">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-2xl font-bold text-white">Edit Task</h2>
                            <button onClick={() => setIsEditOpen(false)} className="text-zinc-500 hover:text-white"><X /></button>
                        </div>
                        <form onSubmit={handleUpdate} className="space-y-4">
                            <input
                                value={activeTask.title}
                                onChange={(e) => setActiveTask({...activeTask, title: e.target.value})}
                                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-blue-500/50 outline-none"
                            />
                            <textarea
                                value={activeTask.description}
                                onChange={(e) => setActiveTask({...activeTask, description: e.target.value})}
                                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-white h-32 resize-none outline-none focus:ring-2 focus:ring-blue-500/50"
                            />
                            <button type="submit" className="w-full py-4 rounded-xl bg-blue-600 text-white font-bold hover:bg-blue-500 transition-all">
                                Save Changes
                            </button>
                        </form>
                    </div>
                </div>
            )}
            {isDeleteOpen && activeTask && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
                    <div className="bg-zinc-900 border border-zinc-800 w-full max-w-sm rounded-3xl p-8 text-center">
                        <div className="w-16 h-16 bg-red-500/10 text-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
                            <AlertTriangle className="w-8 h-8" />
                        </div>
                        <h2 className="text-xl font-bold text-white mb-2">Are you sure?</h2>
                        <p className="text-zinc-500 text-sm mb-8">This will permanently delete the task.</p>
                        <div className="flex gap-3">
                            <button onClick={() => setIsDeleteOpen(false)} className="flex-1 py-3 rounded-xl bg-zinc-800 text-zinc-300 hover:bg-zinc-700">Cancel</button>
                            <button onClick={handleDelete} className="flex-1 py-3 rounded-xl bg-red-600 text-white font-bold hover:bg-red-500">Delete</button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}