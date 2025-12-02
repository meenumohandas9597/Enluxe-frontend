import { useState } from "react";

const Auth = () => {
    const [isLogin, setIsLogin] = useState(true);

    return (
        <div className="min-h-screen w-full flex">
            
            <div className="hidden lg:flex flex-col justify-center items-center w-1/2 bg-[#F4EEE8] relative">
                <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200')] bg-cover"></div>

                <h1 className="text-6xl font-serif text-[#7D5A47] tracking-widest relative z-10">
                    ENLUXE
                </h1>
                <p className="mt-4 text-[#63483A] font-light text-lg tracking-wide relative z-10">
                    Where Interiors Begin.
                </p>
            </div>

            <div className="flex justify-center items-center w-full lg:w-1/2 px-6 bg-[#FAF7F3]">
                <div className="w-full max-w-md bg-white/40 backdrop-blur-xl p-10 rounded-2xl shadow-[0_8px_30px_rgba(0,0,0,0.08)] border border-white/30">

                    <h2 className="text-3xl font-semibold text-[#7D5A47] mb-1">
                        {isLogin ? "Welcome Back" : "Create an Account"}
                    </h2>
                    <p className="text-gray-600 mb-8">
                        {isLogin ? "Login to continue." : "Start your journey with us."}
                    </p>

                    <form className="space-y-5">

                        {!isLogin && (
                            <input
                                type="text"
                                placeholder="Full Name"
                                className="w-full px-4 py-3 rounded-lg bg-white/70 border border-gray-300 focus:ring-2 focus:ring-[#7D5A47] outline-none"
                            />
                        )}

                        <input
                            type="email"
                            placeholder="Email"
                            className="w-full px-4 py-3 rounded-lg bg-white/70 border border-gray-300 focus:ring-2 focus:ring-[#7D5A47] outline-none"
                        />

                        <input
                            type="password"
                            placeholder="Password"
                            className="w-full px-4 py-3 rounded-lg bg-white/70 border border-gray-300 focus:ring-2 focus:ring-[#7D5A47] outline-none"
                        />

                        {!isLogin && (
                            <input
                                type="password"
                                placeholder="Confirm Password"
                                className="w-full px-4 py-3 rounded-lg bg-white/70 border border-gray-300 focus:ring-2 focus:ring-[#7D5A47] outline-none"
                            />
                        )}

                        {isLogin && (
                            <div className="flex justify-end">
                                <button className="text-sm text-[#7D5A47] hover:underline">
                                    Forgot password?
                                </button>
                            </div>
                        )}

                        <button
                            className="w-full bg-[#7D5A47] text-white py-3 rounded-lg font-semibold text-lg shadow-md hover:bg-[#6c4e3e] transition"
                        >
                            {isLogin ? "Login" : "Create Account"}
                        </button>
                    </form>

                    <p className="text-center mt-6 text-gray-700">
                        {isLogin ? (
                            <>
                                Don’t have an account?
                                <button
                                    onClick={() => setIsLogin(false)}
                                    className="text-[#7D5A47] font-semibold ml-1 hover:underline"
                                >
                                    Register
                                </button>
                            </>
                        ) : (
                            <>
                                Already have an account?
                                <button
                                    onClick={() => setIsLogin(true)}
                                    className="text-[#7D5A47] font-semibold ml-1 hover:underline"
                                >
                                    Login
                                </button>
                            </>
                        )}
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Auth;
