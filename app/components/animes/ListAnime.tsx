'use client'

import React from 'react';
import { anime } from "@/data/anime";
import Link from 'next/link';
import Image from 'next/image';

interface ListAnimeProps {
    limit?: number
    title?: string
    subtitle?: string
    link?: string
}

export default function ListAnime({ limit, title, subtitle, link = "/animes/AllAnime" }: ListAnimeProps) {
    const list = limit ? anime.slice(0, limit) : anime
    return (
        <div className="bg-white dark:bg-[#0a0a0a] min-h-screen pt-24 pb-16 transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-6 lg:px-10">

                <div className="flex items-end justify-between mb-12 border-l-4 border-red-600 pl-6">
                    <div>
                        <h1 className="text-4xl font-black uppercase italic tracking-tighter text-gray-900 dark:text-white">
                            {title} <span className="text-red-600">Anime</span>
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

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {list.map((a, index) => (
                        <div
                            key={index}
                            className="group relative flex flex-col bg-gray-50 dark:bg-[#151515] rounded-xl overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-red-600/10 border border-gray-100 dark:border-white/5"
                        >
                            <div className="aspect-[3/4] overflow-hidden bg-gray-200 dark:bg-[#202020] relative">
                                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent opacity-60 z-10"></div>

                                <div className="absolute top-4 left-4 z-20">
                                    <span className={`px-3 py-1 text-[10px] font-black uppercase tracking-widest rounded-full text-white ${a.status === 'Ongoing' ? 'bg-red-600' : 'bg-gray-700'
                                        }`}>
                                        {a.status}
                                    </span>
                                </div>
                                <div className="absolute bottom-4 left-4 z-20">
                                    <span className="text-[10px] font-bold text-red-500 uppercase tracking-[0.2em]">
                                        {a.category}
                                    </span>
                                </div>

                                <div className="w-full h-full relative overflow-hidden">
                                    <Image
                                        src={a.img}
                                        alt={a.title}
                                        fill
                                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                                    />
                                </div>

                            </div>

                            <div className="p-6 flex flex-col flex-grow">
                                <h2 className="text-lg font-bold text-gray-900 dark:text-white leading-tight mb-3 group-hover:text-red-600 transition-colors">
                                    {a.title}
                                </h2>

                                <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-3 leading-relaxed mb-6 italic">
                                    "{a.summary}"
                                </p>

                                <div className="mt-auto pt-4 border-t border-gray-100 dark:border-white/5 flex justify-between items-center">
                                    <div className="flex items-center space-x-2">
                                        <div className="w-2 h-2 rounded-full bg-red-600"></div>
                                        <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
                                            HD 24 Ep
                                        </span>
                                    </div>
                                    <button className="w-8 h-8 rounded-full border border-gray-200 dark:border-gray-800 flex items-center justify-center hover:bg-red-600 hover:border-red-600 hover:text-white transition-all transition-colors">
                                        <span className="text-sm">+</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}