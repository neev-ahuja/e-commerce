'use client';
import { useRouter } from "next/navigation";
const SignUp = () => {
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log("Form submitted!");
    };

    const router = useRouter();

    return (
        <div className="w-full">
            <h1 className="text-4xl font-extrabold text-center text-emerald-600">
                Join us!
            </h1>
            <h3 className="text-center mb-8 text-lg">Sign up for your new account</h3>
            
            <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
                
                <input
                    type="text"
                    placeholder="Full Name"
                    className="p-3 border border-slate-300 rounded-lg focus:ring-2 outline-none focus:ring-emerald-500 focus:border-emerald-500 transition w-full"
                    required
                />
                
                <input
                    type="email"
                    placeholder="Email"
                    className="p-3 border border-slate-300 rounded-lg focus:ring-2 outline-none focus:ring-emerald-500 focus:border-emerald-500 transition w-full"
                    required
                />
                
                <input
                    type="password"
                    placeholder="Password"
                    className="p-3 border border-slate-300 rounded-lg focus:ring-2 outline-none focus:ring-emerald-500 focus:border-emerald-500 transition w-full"
                    required
                />
                
                
                <div className="flex justify-between items-center text-sm text-slate-600 mt-2">
                    <label htmlFor="remember" className="flex items-center cursor-pointer">
                        <input
                            type="checkbox"
                            id="remember"
                            className="accent-emerald-500 h-4 w-4"
                        />
                        <span className="ml-2">Remember Me</span>
                    </label>
                    <a
                        href="#"
                        className="text-emerald-500 hover:text-emerald-700 transition"
                    >
                        Forgot Password?
                    </a>
                </div>
                
                <button
                    type="submit"
                    className="bg-emerald-500 text-white p-3 cursor-pointer mt-4 w-3/5 block mx-auto rounded-full font-semibold hover:bg-emerald-600 transition focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2"
                >
                    Sign Up
                </button>
            </form>
            
            <h3 className="mt-8 text-center text-slate-700 text-base">
                Already have an account?{' '}
                <span
                    className="text-emerald-500 hover:text-emerald-700 font-medium transition cursor-pointer"
                    onClick={() => router.push('/auth/login')}
                >
                    Log In
                </span>
            </h3>
        </div>
    )
};

export default SignUp;