import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { User, Lock, Zap, ArrowRight, ShieldCheck, EyeOff, Eye } from "lucide-react";

const Login = () => {

    const [isRegister, setIsRegister] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const [formData, setFormData] = useState({
        username: "",
        password: ""
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const navigate = useNavigate();

const handleSubmit = async (e) => {
    e.preventDefault();

    const url = isRegister
        ? "http://localhost:8080/api/auth/register"
        : "http://localhost:8080/api/auth/login";

    try {
        const response = await fetch(url, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(formData)
        });

        const result = await response.text();
        alert(result);

        if (!isRegister && result.trim() === "Login Successful!") {
            navigate("/layout");
        }

    } catch (error) {
        alert("Server error!");
    }
};

    return (
        <div className="flex min-h-screen bg-[#FDFDFD]">
            
            <div className="hidden lg:flex lg:w-1/2 bg-[#0F172A] flex-col justify-between p-20 relative overflow-hidden">
                
                <div className="absolute inset-0 z-0">
                    <div className="absolute -top-24 -left-24 w-96 h-96 bg-blue-900 rounded-full blur-[120px] opacity-50 animate-pulse" />
                    <div className="absolute bottom-0 right-0 w-80 h-80 bg-indigo-900 rounded-full blur-[100px] opacity-30" />
                    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.05] mix-blend-overlay" />
                </div>

                <div className="relative z-10">
                    <div className="flex items-center gap-3 group cursor-default">
                        <div className="bg-white/10 backdrop-blur-md p-2.5 rounded-2xl border border-white/20 shadow-xl transition-transform duration-500 group-hover:scale-110">
                            <img className="h-12 w-auto brightness-0 invert" alt="MEDICO HOSPITAL" />
                        </div>
                    </div>
                </div>

                <div className="relative z-10">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/10 text-blue-100 text-[11px] font-bold uppercase tracking-[0.2em] mb-8">
                        <Zap size={14} className="fill-blue-300 text-blue-300" />
                        Motto
                    </div>

                    <h1 className="text-5xl font-black text-white leading-[0.95] tracking-tighter">
                        HEALTH IS
                        <span className="text-blue-200"> WEALTH.</span>
                    </h1>

                    <p className="mt-8 text-blue-100/80 text-xl leading-relaxed max-w-md font-medium">
                        Healing is a matter of time, but it is sometimes also a matter of opportunity.
                    </p>

                    <button className="mt-10 flex items-center gap-2 text-white font-semibold group">
                        Get To Know Us...
                        <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                    </button>
                </div>

                <div className="relative z-10 flex items-center gap-6">
                    <div className="flex items-center gap-2 text-[11px] font-bold text-blue-200/60 tracking-widest uppercase">
                        <ShieldCheck size={18} className="text-blue-300" />
                        AES-256 Encryption
                    </div>
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-400/30" />
                    <div className="text-[11px] font-bold text-blue-200/60 tracking-widest uppercase">v4.2.0 Stable</div>
                </div>
            </div>

            {/* RIGHT SIDE */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
                <div className="w-full max-w-sm">
                    <div className="mb-10 text-center lg:text-left">
                        <h2 className="text-3xl font-bold text-slate-900 tracking-tight">
                            {isRegister ? "Register" : "Sign In"}
                        </h2>
                        <p className="mt-2 text-slate-500">
                            {isRegister
                                ? "Create your patient account"
                                : "Enter your credentials to continue"}
                        </p>
                    </div>

                    <form className="space-y-5" onSubmit={handleSubmit}>

                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-slate-700 ml-1">Username</label>
                            <div className="relative mt-2">
                                <div className="absolute left-4 top-1/2 -translate-y-1/2">
                                    <User size={18} strokeWidth={2.5} />
                                </div>
                                <input
                                    name="username"
                                    value={formData.username}
                                    onChange={handleChange}
                                    required
                                    placeholder="Username"
                                    className="w-full pl-11 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all font-medium"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <div className="flex justify-between items-center ml-1">
                                <label className="text-sm font-semibold text-slate-700">Password</label>
                                <button type="button" className="text-xs font-bold text-blue-600 hover:underline">
                                    Forgot?
                                </button>
                            </div>

                            <div className="relative">
                                <div className="absolute left-4 top-1/2 -translate-y-1/2">
                                    <Lock size={18} strokeWidth={2.5} />
                                </div>

                                <input
                                    type={showPassword ? "text" : "password"}
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    required
                                    placeholder="*******"
                                    className="w-full pl-11 pr-12 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all font-medium"
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 text-slate-400 hover:text-slate-600"
                                >
                                    {showPassword ? <Eye size={18} /> : <EyeOff size={18} />}
                                </button>
                            </div>
                        </div>

                        <button type="submit" className="w-full mt-10 bg-slate-900 hover:bg-black text-white font-bold py-4 rounded-xl flex items-center justify-center gap-3">
                            <span>{isRegister ? "Register" : "Login"}</span>
                            <ArrowRight size={18} />
                        </button>

                        <p
                            className="text-center text-sm text-slate-500 cursor-pointer hover:text-blue-600"
                            onClick={() => setIsRegister(!isRegister)}
                        >
                            {isRegister
                                ? "Already have an account? Sign In"
                                : "New patient? Register here"}
                        </p>

                    </form>
                </div>
            </div>
        </div>
    );
};

export default Login;