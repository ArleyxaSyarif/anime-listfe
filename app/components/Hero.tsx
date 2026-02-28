'use client'

import React, { useEffect, useState } from 'react';
import api from '@/lib/api';
import Link from 'next/link';

export default function Hero() {



    const [heroImages, setHeroImages] = useState<string[]>([])
    const [currentIndex, setCurrentIndex] = React.useState(0);

    // Fetch API
    useEffect(() => {
        const fetchHeroes = async () => {
            try {
                const res = await api.get('/heroes')
                const images = res.data.map((item: any) => {
                    // Menghilangkan '/api' jika ada di dalam NEXT_PUBLIC_API_URL
                    const baseUrl = process.env.NEXT_PUBLIC_API_URL?.replace('/api', '') || '';

                    // Tambahkan garis miring dan '/storage' karena gambar disimpan di folder storage Laravel
                    const tempPath = item.image?.startsWith('/') ? item.image : `/${item.image}`;
                    const finalPath = tempPath.startsWith('/storage') ? tempPath : `/storage${tempPath}`;

                    return `${baseUrl}${finalPath}`;
                })


                setHeroImages(images)
            } catch (error) {
                console.error(error)
            }
        }

        fetchHeroes()
    }, [])

    // Auto Slide
    React.useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % heroImages.length);
        }, 3000);
        return () => clearInterval(interval);
    }, [heroImages]);

    if (heroImages.length === 0) return null;

    return (
        <div className="relative w-full h-[85vh] flex items-center overflow-hidden bg-[#0a0a0a] pt-24">
            {/* Background Image dengan Overlay - Menggunakan gambar yang lebih wide/scenic */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-cover bg-center scale-105 animate-slow-zoom"
                    style={{ backgroundImage: `url(${heroImages[currentIndex]})` }}>
                </div>

                <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a] via-[#0a0a0a]/70 to-transparent"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent"></div>
            </div>

            {/* Content */}
            <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 w-full">
                <div className="max-w-3xl">
                    {/* Badge */}
                    <div className="flex items-center space-x-2 mb-6 animate-fade-in-up">
                        <span className="w-8 h-[2px] bg-red-600"></span>
                        <span className="text-red-500 text-xs font-black uppercase tracking-[0.3em]">Unlimited Streaming</span>
                    </div>

                    {/* Title - Lebih Menekankan CTA */}
                    <h1 className="text-6xl md:text-7xl lg:text-8xl font-black text-white uppercase italic tracking-tighter leading-[0.9] mb-6 animate-fade-in-up">
                        TEMUKAN <br />
                        <span className="text-red-600">DUNIA BARU</span>
                    </h1>

                    {/* Description - Mengajak nonton secara luas */}
                    <p className="text-gray-300 text-lg md:text-xl max-w-xl mb-10 leading-relaxed font-medium animate-fade-in-up delay-100">
                        Akses ribuan judul anime dari klasik hingga yang terbaru.
                        Mulai petualanganmu hari ini dengan kualitas terbaik tanpa iklan yang mengganggu.
                    </p>

                    {/* Actions - Fokus ke Mulai/Daftar */}
                    <div className="flex flex-wrap gap-4 animate-fade-in-up delay-200">
                        <Link
                            href="/animes"
                            className="px-10 py-4 bg-red-600 text-white font-black uppercase tracking-widest text-sm hover:bg-red-700 transition-all rounded-sm shadow-xl shadow-red-600/20 active:scale-95"
                        >
                            Mulai Nonton →
                        </Link>
                        <Link
                            href="/auth/register"
                            className="px-10 py-4 border border-white/20 bg-white/5 backdrop-blur-md text-white font-black uppercase tracking-widest text-sm hover:bg-white hover:text-black transition-all rounded-sm"
                        >
                            Daftar Gratis
                        </Link>
                    </div>

                    {/* Info Singkat */}
                    <div className="mt-8 flex items-center space-x-6 text-white/40 animate-fade-in-up delay-300">
                        <div className="flex flex-col">
                            <span className="text-xl font-bold text-white">1000+</span>
                            <span className="text-[10px] uppercase tracking-widest">Judul Anime</span>
                        </div>
                        <div className="w-[1px] h-8 bg-white/10"></div>
                        <div className="flex flex-col">
                            <span className="text-xl font-bold text-white">4K</span>
                            <span className="text-[10px] uppercase tracking-widest">Ultra HD Quality</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute right-10 bottom-10 hidden lg:block">
                <div className="flex flex-col items-center space-y-4">
                    <span className="text-white/30 [writing-mode:vertical-lr] text-[10px] uppercase tracking-[0.5em] font-bold">Jelajahi Seri</span>
                    <div className="w-[1px] h-20 bg-gradient-to-b from-red-600 to-transparent"></div>
                </div>
            </div>
        </div>
    );
}