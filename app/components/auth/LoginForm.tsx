'use client'

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import api from '@/lib/api';

export default function LoginForm() {

    const router = useRouter();
    const [form, setForm] = useState({
        email: "",
        password: ""
    })

    const [massage, setMassage] = useState('')

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setMassage('');

        try {
            const res = await api.post('/login', form);
            localStorage.setItem('token', res.data.token);
            router.push('/');
        } catch (error: any) {
            setMassage(error.response.data.message);
        }
    }




    return (
        <div className="min-h-screen bg-gray-50 dark:bg-[#0f0505] transition-colors duration-300">

            <div className="flex min-h-screen w-full">

                {massage && <p className="mb-4 text-red-600">{massage}</p>}

                <div className="hidden lg:flex lg:w-3/5 bg-red-600 dark:bg-[#bc1818] relative p-16 text-white flex-col justify-between overflow-hidden">
                    <div className="absolute inset-0 opacity-10 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>

                    <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-red-500 dark:bg-red-700 rounded-full opacity-20 blur-3xl"></div>

                    <div className="relative z-10">
                        <h1 className="text-6xl font-black tracking-tighter uppercase italic">
                            Anime<span className="text-gray-900 dark:text-red-200">List</span>
                        </h1>
                        <div className="h-2 w-24 bg-white mt-4"></div>
                        <p className="mt-8 text-2xl font-light max-w-md leading-relaxed text-red-50">
                            Kelola daftar tontonanmu, temukan seri terbaru, dan bergabunglah dengan jutaan penggemar lainnya.
                        </p>
                    </div>

                    <div className="relative z-10">
                        <div className="flex gap-4 text-sm font-bold uppercase tracking-widest opacity-80">
                            <span>Community</span>
                            <span>•</span>
                            <span>Database</span>
                            <span>•</span>
                            <span>Reviews</span>
                        </div>
                    </div>
                </div>

                <div className="w-full lg:w-2/5 flex flex-col justify-center items-center p-8 sm:p-16 bg-white dark:bg-[#1a0a0a]">
                    <div className="w-full max-w-md">
                        <div className="lg:hidden mb-8 text-center">
                            <h1 className="text-4xl font-black tracking-tighter uppercase italic text-red-600">
                                AnimeList
                            </h1>
                        </div>

                        <div className="mb-10 text-center lg:text-left">
                            <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
                                Sign In
                            </h2>
                            <p className="text-gray-500 dark:text-gray-400 mt-2">
                                Masuk untuk melanjutkan petualanganmu.
                            </p>
                        </div>

                        <form className="space-y-6" action="#" method="POST" onSubmit={handleSubmit}>
                            <div>
                                <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-2">
                                    Email / Username
                                </label>
                                <input
                                    name='email'
                                    type="email"
                                    value={form.email}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-5 py-4 rounded-none border-b-2 border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-[#251212] text-gray-900 dark:text-white focus:outline-none focus:border-red-600 dark:focus:border-red-500 transition-all"
                                    placeholder="admin@animelist.com"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-2">
                                    Password
                                </label>
                                <input
                                    name='password'
                                    type="password"
                                    value={form.password}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-5 py-4 rounded-none border-b-2 border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-[#251212] text-gray-900 dark:text-white focus:outline-none focus:border-red-600 dark:focus:border-red-500 transition-all"
                                    placeholder="••••••••"
                                />
                            </div>


                            <div className="flex items-center justify-between">
                                <label className="flex items-center text-sm text-gray-600 dark:text-gray-400 cursor-pointer">
                                    <input type="checkbox" className="w-4 h-4 accent-red-600 rounded" />
                                    <span className="ml-2">Ingat saya</span>
                                </label>
                                <a href="#" className="text-sm font-bold text-red-600 dark:text-red-500 hover:text-red-700">
                                    Lupa?
                                </a>
                            </div>

                            <button
                                type="submit"
                                className="w-full py-4 bg-red-600 dark:bg-red-700 hover:bg-red-700 dark:hover:bg-red-600 text-white font-black uppercase tracking-widest shadow-xl transition-all active:scale-95"
                            >
                                Login Ke Akun
                            </button>
                        </form>

                        <div className="mt-12 text-center text-sm">
                            <span className="text-gray-500 dark:text-gray-400">Belum punya member? </span>
                            <Link href="/auth/register" className="font-bold text-red-600 dark:text-red-500 hover:underline">
                                Daftar Sekarang
                            </Link>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}