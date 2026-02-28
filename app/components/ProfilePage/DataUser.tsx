'use client'

import api from "@/lib/api";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function DataUser() {
    const [user, setUser] = useState<{ name: string, email: string } | null>(null);
    const router = useRouter();
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const res = await api.get('/user-profile');
                setUser(res.data.user);
            } catch (err: any) {
                router.push('/auth/login');
            } finally {
                setLoading(false);
            }
        };
        fetchProfile();
    }, [router]);

    if (loading) {
        return (
            <div className="flex justify-center items-center min-h-screen bg-[#050505]">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-12 h-12 border-4 border-red-600 border-t-transparent rounded-full animate-spin"></div>
                    <p className="text-red-600 font-black tracking-widest text-xs uppercase">Initializing System...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#050505] flex items-center justify-center p-4 relative overflow-hidden">
            {/* Background Decor */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute -top-24 -left-24 w-[500px] h-[500px] bg-red-600/5 rounded-full blur-[120px]"></div>
                <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-red-900/10 rounded-full blur-[100px]"></div>
            </div>

            {/* Landscape Card Container */}
            <div className="relative w-full max-w-4xl group">
                {/* Glow Effect */}
                <div className="absolute -inset-1 bg-gradient-to-r from-red-600/20 to-red-900/20 rounded-[3rem] blur-xl opacity-50 group-hover:opacity-100 transition duration-1000"></div>

                {/* Main Landscape Card */}
                <div className="relative bg-zinc-950 border border-white/5 rounded-[3rem] shadow-2xl overflow-hidden flex flex-col md:flex-row min-h-[400px]">

                    {/* Left Section: Visual Identity (35%) */}
                    <div className="w-full md:w-[35%] bg-gradient-to-b from-red-950/20 to-transparent p-12 flex flex-col items-center justify-center border-b md:border-b-0 md:border-r border-white/5">
                        <div className="relative">
                            <div className="w-40 h-40 rounded-full bg-zinc-900 border-4 border-red-600/20 flex items-center justify-center relative z-10 overflow-hidden shadow-[0_0_30px_rgba(220,38,38,0.1)]">
                                <span className="text-7xl font-black text-white italic drop-shadow-[4px_4px_0px_#dc2626]">
                                    {user?.name?.charAt(0).toUpperCase()}
                                </span>
                            </div>
                            {/* Decorative Ring */}
                            <div className="absolute inset-0 w-44 h-44 -left-2 -top-2 border-2 border-dashed border-red-600/30 rounded-full animate-[spin_10s_linear_infinite]"></div>
                        </div>

                        <div className="mt-8 text-center">
                            <span className="bg-red-600 text-white text-[9px] font-black px-3 py-1 rounded-md uppercase tracking-[0.3em]">
                                Level: Elite
                            </span>
                            <h2 className="mt-3 text-2xl font-black text-white italic uppercase tracking-tighter">
                                {user?.name}
                            </h2>
                        </div>
                    </div>

                    {/* Right Section: Data & Actions (65%) */}
                    <div className="flex-1 p-10 md:p-14 flex flex-col justify-center">
                        <div className="flex justify-between items-start mb-10">
                            <div>
                                <h3 className="text-red-600 font-black uppercase tracking-[0.4em] text-xs">User Credentials</h3>
                                <div className="h-1 w-10 bg-red-600 mt-2 rounded-full"></div>
                            </div>
                            <span className="text-zinc-700 font-mono text-xs">SYS_USR_2026_V1</span>
                        </div>

                        <div className="grid grid-cols-1 gap-8">
                            {/* Info Rows */}
                            <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-12 border-b border-white/5 pb-6 group/row">
                                <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest w-24">Username</span>
                                <span className="text-xl font-bold text-zinc-200 group-hover/row:text-red-500 transition-colors tracking-wide">
                                    {user?.name}
                                </span>
                            </div>

                            <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-12 border-b border-white/5 pb-6 group/row">
                                <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest w-24">Email</span>
                                <span className="text-xl font-bold text-zinc-400 italic group-hover/row:text-red-500 transition-colors">
                                    {user?.email}
                                </span>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="mt-12 flex flex-col sm:flex-row gap-4">
                            <button
                                onClick={() => router.push('/profile/edit')}
                                className="flex-1 py-4 bg-red-600 hover:bg-red-700 text-white font-black uppercase italic tracking-widest rounded-xl transition-all shadow-[0_10px_20px_rgba(220,38,38,0.2)] flex items-center justify-center gap-3 group/btn"
                            >
                                <span>Edit Profile</span>
                                <svg className="w-5 h-5 group-hover/btn:rotate-12 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                </svg>
                            </button>

                            <button
                                onClick={() => router.back()}
                                className="px-8 py-4 bg-transparent border border-zinc-800 hover:border-zinc-600 text-zinc-500 hover:text-white font-black uppercase italic tracking-widest rounded-xl transition-all flex items-center justify-center"
                            >
                                Back
                            </button>
                        </div>

                        <p className="mt-8 text-[9px] text-zinc-700 font-bold uppercase tracking-[0.3em] text-center md:text-left">
                            Access Level: Authenticated Shinobi System
                        </p>
                    </div>

                </div>
            </div>
        </div>
    );
}