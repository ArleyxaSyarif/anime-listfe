'use client'

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import api from '@/lib/api';
import router, { useRouter } from 'next/navigation';
import { button, div } from 'framer-motion/client';



export default function Navbar() {
    const [user, setUser] = useState<{ name: string } | null>(null);
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [openProfil, setOpenProfil] = useState(false);
    const router = useRouter();

    const mainLinks = [
        { label: "Anime", href: "/animes/AllAnime" },
        { label: "Populer", href: "/animes/PopulerAnime" },
        { label: "Terbaru", href: "/animes/LastAnime" },
    ];


    const handleOpenProfil = () => {
        router.push('/profile');
    }


    useEffect(() => {
        const token = localStorage.getItem('token');
        if (!token) return;

        const fetchUser = async () => {
            try {
                const res = await api.get('/user-profile', {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setUser(res.data.user)
            } catch (err) {
                console.error(err);
                setUser(null);
            }
        };
        fetchUser();
    }, []);


    const handleLogout = async () => {
        const token = localStorage.getItem('token')

        if (!token) return;

        try {
            await api.post('/logout', {}, {
                headers: { Authorization: `Bearer ${token}` }
            });
            localStorage.removeItem('token');
            setUser(null);
            router.push('/auth/login');
        } catch (err) {
            console.error(err);
        }
    }

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`fixed w-full z-[100] transition-all duration-300 ${scrolled
            ? 'py-3 bg-white/90 dark:bg-[#0a0a0a]/90 backdrop-blur-xl border-b border-gray-100 dark:border-red-950/20 shadow-sm'
            : 'py-5 bg-transparent'
            }`}>
            <div className="max-w-7xl mx-auto px-6 lg:px-10">
                <div className="flex justify-between items-center">

                    {/* Logo - Minimalist & Bold */}
                    <Link href="/" className="group flex items-center space-x-2">
                        <div className="w-8 h-8 bg-red-600 flex items-center justify-center rounded-sm rotate-3 group-hover:rotate-0 transition-transform">
                            <span className="text-white font-black text-xl italic">A</span>
                        </div>
                        <span className="text-xl font-bold tracking-tight text-gray-900 dark:text-white uppercase italic">
                            Anime<span className="text-red-600">List</span>
                        </span>
                    </Link>

                    {/* Desktop Links - Thin & Spaced */}
                    <div className="hidden md:flex items-center space-x-10">
                        <div className="flex space-x-8">
                            {mainLinks.map((item) => (
                                <Link
                                    key={item.label}
                                    href={item.href}
                                    className="text-[12px] font-bold uppercase tracking-[0.2em] text-gray-500 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-500 transition-colors"
                                >
                                    {item.label}
                                </Link>
                            ))}
                        </div>


                        <div className="flex items-center space-x-6 border-l border-gray-200 dark:border-gray-800 pl-8">
                            {user ? (
                                <div className="relative inline-block text-left">
                                    <button
                                        onClick={() => setOpenProfil(!openProfil)}
                                        className="group flex items-center gap-2 px-4 py-2 text-[12px] font-bold uppercase tracking-[0.15em] text-gray-700 dark:text-gray-200 bg-white/50 dark:bg-gray-900/50 hover:bg-white dark:hover:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-full transition-all duration-300 shadow-sm hover:shadow-md"
                                    >
                                        <span>{user.name}</span>
                                        <svg
                                            className={`w-4 h-4 transition-transform duration-300 ${openProfil ? 'rotate-180' : ''}`}
                                            fill="none" stroke="currentColor" viewBox="0 0 24 24"
                                        >
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                                        </svg>
                                    </button>

                                    {openProfil && (
                                        <>
                                            <div
                                                className="fixed inset-0 z-10"
                                                onClick={() => setOpenProfil(false)}
                                            ></div>

                                            <div className="absolute right-0 mt-3 w-56 origin-top-right rounded-2xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 shadow-[0_10px_40px_rgba(0,0,0,0.1)] dark:shadow-[0_10px_40px_rgba(0,0,0,0.5)] z-20 overflow-hidden transform transition-all">
                                                <div className="p-2">
                                                    <button
                                                        onClick={() => {
                                                            handleOpenProfil();
                                                            setOpenProfil(false);
                                                        }}
                                                        className="group flex items-center w-full px-4 py-3 text-sm text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800/50 rounded-xl transition-colors"
                                                    >
                                                        <span className="font-medium">Lihat Profil</span>
                                                    </button>

                                                    <div className="my-1 border-t border-gray-100 dark:border-gray-800"></div>

                                                    <button
                                                        onClick={() => {
                                                            handleLogout();
                                                            setOpenProfil(false);
                                                        }}
                                                        className="group flex items-center w-full px-4 py-3 text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition-colors"
                                                    >
                                                        <span className="font-semibold">Keluar</span>
                                                    </button>
                                                </div>
                                            </div>
                                        </>
                                    )}
                                </div>
                            ) : (
                                <>
                                    <Link
                                        href="/auth/login"
                                        className="text-[12px] font-bold uppercase tracking-[0.2em] text-gray-900 dark:text-gray-100 hover:opacity-70 transition-opacity"
                                    >
                                        Login
                                    </Link>
                                    <Link
                                        href="/auth/register"
                                        className="relative px-6 py-2 bg-red-600 text-white text-[11px] font-bold uppercase tracking-[0.2em] hover:bg-red-700 transition-all rounded-full shadow-lg shadow-red-600/20 active:scale-95"
                                    >
                                        Get Started
                                    </Link>
                                </>
                            )}
                        </div>

                    </div>

                    {/* Mobile Toggle */}
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="md:hidden flex flex-col space-y-1.5 focus:outline-none group"
                    >
                        <span className={`h-[2px] w-6 bg-gray-900 dark:bg-white transition-all ${isOpen ? 'rotate-45 translate-y-2' : ''}`} />
                        <span className={`h-[2px] w-4 bg-red-600 ml-auto transition-all ${isOpen ? 'opacity-0' : ''}`} />
                        <span className={`h-[2px] w-6 bg-gray-900 dark:bg-white transition-all ${isOpen ? '-rotate-45 -translate-y-2' : ''}`} />
                    </button>
                </div>
            </div>

            {/* Mobile Menu - Full Screen Overlay */}
            <div className={`fixed inset-0 bg-white dark:bg-[#0a0a0a] z-[-1] transition-all duration-500 ease-in-out ${isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
                }`}>
                <div className="flex flex-col items-center justify-center h-full space-y-8">
                    {mainLinks.map((item) => (
                        <Link key={item.label} href={item.href} onClick={() => setIsOpen(false)}>
                            {item.label}
                        </Link>
                    ))}

                    {user ? (


                        <Link href="/profile" onClick={() => setIsOpen(false)}>
                            {user.name}
                        </Link>
                    ) : (
                        <>
                            <Link href="/auth/login" onClick={() => setIsOpen(false)}>Login</Link>
                            <Link href="/auth/register" onClick={() => setIsOpen(false)}>Register</Link>
                        </>
                    )}
                </div>

            </div>
        </nav>
    );
}