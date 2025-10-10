
import React from "react";
import loginBg from '../assets/login_bg.png';
import Link from 'next/link'

export default function AuthLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-screen bg-[#ecf4ee] text-slate-900 flex items-center justify-center p-4">
            <div
                className="relative w-full lg:max-w-6xl max-w-full rounded-2xl shadow-2xl shadow-emerald-500 flex flex-col lg:flex-row h-auto lg:h-[650px] overflow-hidden"
                style={{
                    background: `url(${loginBg.src})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                }}
            >
                <Link
                    href={'/'}
                    className="absolute top-6 left-6 bg-white/80 text-emerald-600 px-4 py-2 rounded-full font-medium shadow-md hover:bg-emerald-500 hover:text-white transition"
                >
                    ← Back to Home
                </Link>

                <div className="lg:w-1/2 w-full p-10 lg:p-16 flex flex-col justify-center">
                    {children}
                </div>

                <div className="lg:w-1/2 w-full p-10 lg:p-16 flex flex-col justify-center items-center text-center text-black">
                    <h2 className="text-6xl font-extrabold mb-6 text-emerald-600">
                        Welcome Back!
                    </h2>
                    <p className="text-xl text-slate-800 leading-relaxed max-w-lg">
                        We’re happy to see you again! Sign in to continue exploring, connecting,
                        and making the most out of your experience with us.
                    </p>
                    <div className="mt-10">
                        <span className="inline-block text-base font-medium text-emerald-500 tracking-wide">
                            Let’s pick up right where you left off.
                        </span>
                    </div>
                </div>
            </div>
        </div>
    )
};
