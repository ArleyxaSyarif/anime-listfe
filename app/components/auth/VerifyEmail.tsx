"use client";

import { Mail, RefreshCcw, ArrowLeft, Sparkles } from "lucide-react";
import Link from "next/link";

export default function VerifyPage() {
    const handleResendEmail = async () => {
        try {
            alert("Sistem: Email verifikasi baru telah dikirim ke markas Anda!");
        } catch (error) {
            console.error("Gagal mengirim ulang email", error);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-[#0a0a0a] p-6 font-sans selection:bg-red-500 selection:text-white">
            {/* Background Decor - Elemen estetik khas anime */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-red-900/20 blur-[120px] rounded-full"></div>
                <div className="absolute -bottom-[10%] -right-[10%] w-[40%] h-[40%] bg-red-900/10 blur-[120px] rounded-full"></div>
            </div>

            <div className="max-w-md w-full relative">
                {/* Card Container */}
                <div className="bg-[#121212] border-2 border-red-900/50 rounded-2xl p-8 shadow-[0_0_50px_-12px_rgba(220,38,38,0.25)] relative overflow-hidden">

                    {/* Decorative Red Line at top */}
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-red-600 to-transparent"></div>

                    {/* Icon Section */}
                    <div className="relative inline-flex items-center justify-center w-24 h-24 mb-8">
                        {/* Outer Glow Ring */}
                        <div className="absolute inset-0 bg-red-600 rounded-full blur-md opacity-20 animate-pulse"></div>
                        <div className="relative bg-[#1a1a1a] border border-red-600/50 p-6 rounded-full shadow-inner">
                            <Mail className="w-10 h-10 text-red-500 drop-shadow-[0_0_8px_rgba(239,68,68,0.8)]" />
                        </div>
                        <Sparkles className="absolute -top-1 -right-1 w-6 h-6 text-red-400 animate-bounce" />
                    </div>

                    <h1 className="text-3xl font-black text-white mb-4 uppercase tracking-tighter">
                        Check Your <span className="text-red-600">EMail!</span>
                    </h1>

                    <p className="text-gray-400 mb-8 leading-relaxed font-medium">
                        Osh! Kami telah mengirimkan gulungan verifikasi ke email Anda.
                        Segera buka dan konfirmasi identitas Anda untuk memulai petualangan!
                    </p>

                    {/* Alert Box - Anime Style */}
                    <div className="bg-red-950/30 border-l-4 border-red-600 rounded-r-lg p-4 mb-8 text-left">
                        <p className="text-xs font-bold text-red-400 uppercase tracking-widest mb-1 italic">Peringatan Sistem</p>
                        <p className="text-sm text-gray-300">
                            Cek folder <strong>Spam</strong> jika pesan tidak muncul dalam 1 menit.
                        </p>
                    </div>

                    {/* Action Buttons */}
                    <div className="space-y-4">
                        <button
                            onClick={handleResendEmail}
                            className="group relative w-full flex items-center justify-center gap-3 bg-red-600 hover:bg-red-700 text-white font-black py-4 rounded-xl transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] overflow-hidden"
                        >
                            <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-500"></div>
                            <RefreshCcw size={20} className="group-hover:rotate-180 transition-transform duration-500" />
                            KIRIM ULANG EMAIL
                        </button>

                        <Link
                            href="/auth/login"
                            className="flex items-center justify-center gap-2 text-gray-500 hover:text-red-400 text-sm font-bold uppercase tracking-wider transition-colors"
                        >
                            <ArrowLeft size={16} />
                            Kembali ke Login
                        </Link>
                    </div>
                </div>

                {/* Footer Decor */}
                <p className="mt-8 text-gray-600 text-[10px] uppercase tracking-[0.2em] font-bold">
                    System Unit: 01-VERIFY-EMAIL
                </p>
            </div>
        </div>
    );
}