'use client'

import { LastAnime } from "@/data/anime";
import Link from "next/link";

interface Props {
    limit?: number;
    title?: string;
    subtitle?: string;
    link?: string;
}

export default function LastAnimeList({
    limit,
    title,
    subtitle,
    link = "/animes/LastAnime"
}: Props) {

    const list = limit ? LastAnime.slice(0, limit) : LastAnime;

    return (
        <section className="max-w-7xl mx-auto px-6 lg:px-10 py-16">
            {/* HEADER SECTION */}
            <div className="flex items-end justify-between mb-12 border-l-4 border-red-600 pl-6">
                <div>
                    <h1 className="text-4xl font-black uppercase italic tracking-tighter text-gray-900 dark:text-white">
                        {title} <span className="text-red-600">Terbaru</span>
                    </h1>
                    <p className="text-gray-500 dark:text-gray-400 mt-2 font-medium tracking-wide">
                        {subtitle}
                    </p>
                </div>

                {limit && (
                    <Link
                        href={link}
                        className="text-xs font-bold uppercase tracking-[0.2em] text-red-600 hover:tracking-[0.3em] transition-all duration-300 whitespace-nowrap ml-4 pb-1"
                    >
                        View All —→
                    </Link>
                )}
            </div>

            {/* GRID ANIME */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {list.map((a) => (
                    <div
                        key={a.id}
                        className="group relative flex flex-col bg-gray-50 dark:bg-[#151515] rounded-xl overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-red-600/10 border border-gray-100 dark:border-white/5"
                    >
                        {/* Poster Section */}
                        <div className="aspect-[3/4] overflow-hidden bg-gray-200 dark:bg-[#202020] relative">
                            {/* Overlay Gradient */}
                            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent opacity-60 z-10"></div>

                            {/* Status Badge */}
                            <div className="absolute top-4 left-4 z-20">
                                <span className="px-3 py-1 text-[10px] font-black uppercase tracking-widest rounded-full text-white bg-red-600">
                                    {a.status}
                                </span>
                            </div>

                            {/* Image */}
                            <img
                                src={a.img}
                                alt={a.title}
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                        </div>

                        {/* Content Section */}
                        <div className="p-6 flex flex-col flex-grow">
                            <span className="text-[10px] font-bold text-red-500 uppercase tracking-[0.2em] mb-2">
                                {a.category}
                            </span>
                            <h2 className="text-lg font-bold text-gray-900 dark:text-white leading-tight mb-3 group-hover:text-red-600 transition-colors">
                                {a.title}
                            </h2>
                            <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2 leading-relaxed mb-6 italic">
                                "{a.summary}"
                            </p>

                            {/* Footer Card */}
                            <div className="mt-auto pt-4 border-t border-gray-100 dark:border-white/5 flex items-center justify-between">
                                <div className="flex items-center space-x-2">
                                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                                    <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Baru</span>
                                </div>
                                <span className="text-red-600 opacity-0 group-hover:opacity-100 transition-opacity font-bold text-xs uppercase">Nonton →</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}