"use client";

import { useState } from "react";
import { Search, Sparkles, Target, X } from "lucide-react";

export default function SearchAnime() {
    const [query, setQuery] = useState("");

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        console.log("Searching for:", query);
    };

    return (
        <div className="min-h-[200px] w-full flex flex-col items-center justify-center p-4">
            <div className="w-full max-w-2xl relative group">

                <div className="flex justify-between items-end mb-2 px-1">
                    <div className="flex items-center gap-2">
                        <Target className="w-4 h-4 text-red-600 animate-pulse" />
                        <span className="text-[10px] font-black text-red-600 uppercase tracking-[0.3em]">
                            Target Acquisition
                        </span>
                    </div>
                    <span className="text-[9px] text-gray-500 font-mono">DB_v.2.0.26</span>
                </div>

                <form onSubmit={handleSearch} className="relative">
                    {/* Efek Glow di belakang input */}
                    <div className="absolute -inset-1 bg-gradient-to-r from-red-900/20 via-red-600/20 to-red-900/20 rounded-xl blur-md opacity-0 group-hover:opacity-100 transition duration-500"></div>

                    <div className="relative flex items-center">
                        {/* Ikon Search */}
                        <div className="absolute left-4 pointer-events-none">
                            <Search className="w-5 h-5 text-gray-500 group-focus-within:text-red-500 transition-colors" />
                        </div>

                        <input
                            type="text"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Cari judul anime atau karakter..."
                            className="w-full bg-[#121212] border-2 border-gray-800 border-b-red-600/50 text-white pl-12 pr-12 py-4 rounded-xl focus:outline-none focus:border-red-600 focus:ring-1 focus:ring-red-600/20 transition-all duration-300 placeholder:text-gray-600 font-medium"
                        />

                        {/* Tombol Clear atau Shortcut */}
                        {query && (
                            <button
                                type="button"
                                onClick={() => setQuery("")}
                                className="absolute right-16 p-1 hover:bg-gray-800 rounded-full text-gray-500 hover:text-white transition-colors"
                            >
                                <X size={18} />
                            </button>
                        )}

                        {/* Tombol Submit Anime Style */}
                        <button
                            type="submit"
                            className="absolute right-2 bg-red-600 hover:bg-red-700 text-white p-2.5 rounded-lg transition-all active:scale-95 shadow-[0_0_15px_rgba(220,38,38,0.4)]"
                        >
                            <Sparkles size={20} />
                        </button>
                    </div>
                </form>

                {/* Info Tambahan Bawah Input */}
                <div className="mt-3 flex gap-4 px-2">
                    <p className="text-[10px] text-gray-500 italic">
                        Hot Search: <span className="text-red-900 hover:text-red-500 cursor-pointer transition-colors px-1 font-bold">#SOLOLEVELING</span>
                        <span className="text-red-900 hover:text-red-500 cursor-pointer transition-colors px-1 font-bold">#ONEPIECE</span>
                    </p>
                </div>

            </div>
        </div>
    );
}