"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { Globe, Calendar, Trash2, ShieldAlert, ArrowLeft, Mail, AlertTriangle, Loader2, X } from "lucide-react";

export default function AllTasksPage() {
  const [tasks, setTasks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(true);
  
  // Modal States
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [activeTask, setActiveTask] = useState<any>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const fetchAllTasks = async () => {
    try {
      const res = await fetch("/api/v1/all-tasks");
      if (res.status === 403) {
        setIsAdmin(false);
        return;
      }
      const data = await res.json();
      setTasks(data);
    } catch (error) {
      console.error("Failed to fetch global tasks");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllTasks();
  }, []);

  const handleDelete = async () => {
    if (!activeTask) return;
    setIsDeleting(true);
    
    try {
      const res = await fetch(`/api/v1/protected/tasks?id=${activeTask.id}`, { 
        method: "DELETE" 
      });
      
      if (res.ok) {
        setTasks(prev => prev.filter(t => t.id !== activeTask.id));
        setIsDeleteOpen(false);
      }
    } catch (error) {
      console.error("Global delete failed", error);
    } finally {
      setIsDeleting(false);
      setActiveTask(null);
    }
  };

  if (!isAdmin) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center p-6">
        <ShieldAlert className="w-16 h-16 text-red-500 mb-4 opacity-50" />
        <h2 className="text-2xl font-bold text-white">Access Denied</h2>
        <p className="text-zinc-500 mt-2">Only administrators can view the global task registry.</p>
        <Link href="/dashboard" className="mt-6 text-blue-400 hover:underline flex items-center gap-2">
          <ArrowLeft className="w-4 h-4" /> Return to Personal Dashboard
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-8 animate-in fade-in duration-500">
      <header className="mb-10 flex justify-between items-start">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <Globe className="w-6 h-6 text-violet-400" />
            <h1 className="text-3xl font-bold text-white tracking-tight">Global Task Registry</h1>
          </div>
          <p className="text-zinc-500">Monitoring all active tasks across the TaskOrb ecosystem.</p>
        </div>
        
        <Link 
          href="/dashboard" 
          className="flex items-center gap-2 px-4 py-2 bg-zinc-900 border border-zinc-800 rounded-xl text-sm text-zinc-300 hover:text-white hover:bg-zinc-800 transition-all"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Dashboard
        </Link>
      </header>

      {loading ? (
        <div className="flex justify-center py-20">
          <div className="w-8 h-8 border-4 border-t-violet-500 border-zinc-800 rounded-full animate-spin"></div>
        </div>
      ) : (
        <div className="bg-zinc-900/30 border border-zinc-800 rounded-3xl overflow-hidden backdrop-blur-md shadow-2xl">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-zinc-800 bg-zinc-900/50">
                <th className="p-5 text-xs font-bold uppercase tracking-widest text-zinc-500">Task Title</th>
                <th className="p-5 text-xs font-bold uppercase tracking-widest text-zinc-500">Owner Email</th>
                <th className="p-5 text-xs font-bold uppercase tracking-widest text-zinc-500">Created At</th>
                <th className="p-5 text-xs font-bold uppercase tracking-widest text-zinc-500 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/50">
              {tasks.length > 0 ? (
                tasks.map((task: any) => (
                  <tr key={task.id} className="group hover:bg-zinc-800/30 transition-colors">
                    <td className="p-5">
                      <span className="text-zinc-200 font-medium">{task.title}</span>
                    </td>
                    <td className="p-5">
                      <div className="flex items-center gap-2 text-zinc-400 text-sm">
                        <Mail className="w-3.5 h-3.5 text-violet-500/50" />
                        <span>{task.userEmail}</span> 
                      </div>
                    </td>
                    <td className="p-5">
                      <div className="flex items-center gap-2 text-zinc-500 text-sm">
                        <Calendar className="w-3.5 h-3.5" />
                        {new Date(task.createdAt).toLocaleDateString()}
                      </div>
                    </td>
                    <td className="p-5 text-right">
                      <button 
                        onClick={() => { setActiveTask(task); setIsDeleteOpen(true); }}
                        className="p-2 text-zinc-600 hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={4} className="p-20 text-center text-zinc-600 italic">
                    No tasks found in the system.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* --- Global Delete Confirmation Modal --- */}
      {isDeleteOpen && activeTask && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-zinc-900 border border-zinc-800 w-full max-w-sm rounded-3xl p-8 text-center shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="w-16 h-16 bg-red-500/10 text-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <AlertTriangle className="w-8 h-8" />
            </div>
            
            <h2 className="text-xl font-bold text-white mb-2">Delete Global Task?</h2>
            <p className="text-zinc-500 text-sm mb-6 leading-relaxed">
              As an admin, you are removing <span className="text-zinc-300 font-medium">"{activeTask.title}"</span> belonging to <span className="text-violet-400 font-medium">{activeTask.userEmail}</span>. This cannot be undone.
            </p>

            <div className="flex gap-3">
              <button 
                onClick={() => setIsDeleteOpen(false)} 
                disabled={isDeleting}
                className="flex-1 px-4 py-3 rounded-xl bg-zinc-800 text-zinc-300 hover:bg-zinc-700 transition-colors text-sm font-medium disabled:opacity-50"
              >
                Cancel
              </button>
              <button 
                onClick={handleDelete} 
                disabled={isDeleting}
                className="flex-1 px-4 py-3 rounded-xl bg-red-600 text-white font-bold hover:bg-red-500 transition-colors text-sm flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {isDeleting ? <Loader2 className="w-4 h-4 animate-spin" /> : "Confirm Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}