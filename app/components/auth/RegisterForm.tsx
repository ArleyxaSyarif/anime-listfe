'use client'

import api from '@/lib/api';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function RegisterForm() {
    const router = useRouter();
    const [form, setForm] = useState({
        name: "",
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

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setMassage('');


        try {
            const res = await api.post('/register', form);

            setMassage(res.data.message);

            router.push('/auth/verify');



        } catch (err: any) {
            setMassage(err.response?.data?.message || 'Terjadi kesalahan')
        }
    }




    return (
        <div className="min-h-screen bg-gray-50 dark:bg-[#0f0505] transition-colors duration-300">
            <div className="flex min-h-screen w-full">
                {massage && <p className="mb-4 text-red-600">{massage}</p>}
                <div className="w-full lg:w-2/5 flex flex-col justify-center items-center p-8 sm:p-16 bg-white dark:bg-[#1a0a0a] z-10">
                    <div className="w-full max-w-md">
                        <div className="lg:hidden mb-8 text-center">
                            <h1 className="text-4xl font-black tracking-tighter uppercase italic text-red-600">
                                AnimeList
                            </h1>
                        </div>

                        <div className="mb-10 text-center lg:text-left">
                            <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
                                Join the Community
                            </h2>
                            <p className="text-gray-500 dark:text-gray-400 mt-2">
                                Buat akunmu dan mulai petualangan di dunia anime.
                            </p>
                        </div>

                        <form className="space-y-5" action="#" method="POST" onSubmit={handleSubmit}>
                            <div>
                                <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-2">
                                    Username
                                </label>
                                <input
                                    name='name'
                                    value={form.name}
                                    onChange={handleChange}
                                    type="text"
                                    required
                                    className="w-full px-5 py-4 rounded-none border-b-2 border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-[#251212] text-gray-900 dark:text-white focus:outline-none focus:border-red-600 dark:focus:border-red-500 transition-all"
                                    placeholder="Kage_Bunshin"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-2">
                                    Email
                                </label>
                                <input
                                    name='email'
                                    value={form.email}
                                    onChange={handleChange}
                                    type="email"
                                    required
                                    className="w-full px-5 py-4 rounded-none border-b-2 border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-[#251212] text-gray-900 dark:text-white focus:outline-none focus:border-red-600 dark:focus:border-red-500 transition-all"
                                    placeholder="otaku@email.com"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-2">
                                    Password
                                </label>
                                <input
                                    name='password'
                                    value={form.password}
                                    onChange={handleChange}
                                    type="password"
                                    required
                                    className="w-full px-5 py-4 rounded-none border-b-2 border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-[#251212] text-gray-900 dark:text-white focus:outline-none focus:border-red-600 dark:focus:border-red-500 transition-all"
                                    placeholder="••••••••"
                                />
                            </div>


                            <div className="pt-4">
                                <button
                                    type="submit"
                                    className="w-full py-4 bg-red-600 dark:bg-red-700 hover:bg-red-700 dark:hover:bg-red-600 text-white font-black uppercase tracking-widest shadow-xl transition-all active:scale-95"
                                >
                                    Daftar Sekarang
                                </button>
                            </div>
                        </form>

                        <div className="mt-10 text-center text-sm">
                            <span className="text-gray-500 dark:text-gray-400">Sudah punya akun? </span>
                            <Link href={"/auth/login"} className="font-bold text-red-600 dark:text-red-500 hover:underline">
                                Masuk di sini
                            </Link>
                        </div>
                    </div>
                </div>

                <div className="hidden lg:flex lg:w-3/5 bg-red-600 dark:bg-[#bc1818] relative p-16 text-white flex-col justify-between overflow-hidden">
                    <div className="absolute inset-0 opacity-10 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-white rounded-full opacity-5 blur-3xl"></div>

                    <div className="relative z-10 text-right">
                        <h1 className="text-7xl font-black tracking-tighter uppercase italic leading-none">
                            START YOUR<br />
                            <span className="text-gray-900 dark:text-red-200">JOURNEY.</span>
                        </h1>
                        <div className="h-2 w-32 bg-white mt-6 ml-auto"></div>
                    </div>

                    <div className="relative z-10 flex flex-col items-end">
                        <p className="text-xl font-medium mb-4 text-red-50">
                            #1 Global Anime Community
                        </p>
                        <div className="flex gap-6 text-xs font-bold uppercase tracking-widest opacity-70">
                            <span>Sync List</span>
                            <span>•</span>
                            <span>Discuss</span>
                            <span>•</span>
                            <span>Watch</span>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}