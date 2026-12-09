import React, { useEffect, useState } from 'react'
import { loginUser, saveLoggedInUser, storeToken } from '../../services/auth/AuthService';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2'
import { Lock, User, Eye, EyeOff, KeyRound, Clock } from 'lucide-react'

const DEMO_ACCOUNTS = [
    { id: 'admin', label: 'Admin', username: 'admin', password: 'admin123' },
    { id: 'dept', label: 'Department Lead', username: 'dept1', password: '12345678' },
    { id: 'team', label: 'Team Lead', username: 'team1', password: '12345678' },
    { id: 'employee', label: 'Employee', username: 'emp1', password: '12345678' },
];

const LoginComponent = () => {
    const [usernameOrEmail, setUsernameOrEmail] = useState(DEMO_ACCOUNTS[0].username);
    const [password, setPassword] = useState(DEMO_ACCOUNTS[0].password);
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [wakingServer, setWakingServer] = useState(false);
    const navigate = useNavigate();

    // Pre-warm Render free-tier backend as soon as the login page opens
    useEffect(() => {
        const apiUrl = import.meta.env.VITE_API_URL;
        if (!apiUrl) return;
        const baseUrl = apiUrl.replace(/\/api\/?$/, '');
        fetch(baseUrl, { mode: 'no-cors' }).catch(() => {});
    }, []);

    // Show clearer feedback if login takes >4s due to cold start
    useEffect(() => {
        if (!loading) return;
        const timer = setTimeout(() => setWakingServer(true), 4000);
        return () => clearTimeout(timer);
    }, [loading]);

    function fillDemoCredentials(account) {
        setUsernameOrEmail(account.username);
        setPassword(account.password);
    }

    async function handleLogin(e) {
        e.preventDefault();
        setLoading(true);
        setWakingServer(false);
        try {
            const loginDto = { usernameOrEmail, password };
            const response = await loginUser(loginDto);
            const token = response.data.data.accessToken;
            const role = response.data.data.role;
            storeToken(token);
            saveLoggedInUser(usernameOrEmail, role);
            Swal.fire({ icon: 'success', title: 'Welcome back!', toast: true, position: 'top-end', showConfirmButton: false, timer: 1500 });
            navigate('/');
        } catch (error) {
            setLoading(false);
            setWakingServer(false);
            Swal.fire('Login Failed', (error.response?.data?.message || 'Invalid credentials. Please check your username and password.'), 'error');
        }
    }
    return (
        <div className="min-h-screen bg-slate-950 flex relative overflow-hidden">
            {/* Background Glows for the entire page */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary-500/5 rounded-full blur-3xl pointer-events-none z-0" />
            <div className="absolute bottom-0 left-1/3 w-[600px] h-[600px] bg-primary-950/20 rounded-full blur-3xl pointer-events-none z-0" />

            {/* Left - Branding Panel */}
            <div className="hidden lg:flex w-1/2 bg-gradient-to-br from-primary-700 to-primary-950 flex-col justify-between p-12 relative overflow-hidden">
                {/* Background decorative blobs */}
                <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 z-0" />
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary-400/10 rounded-full blur-2xl translate-y-1/2 -translate-x-1/2 z-0" />

                {/* Logo */}
                <div className="relative z-10">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur flex items-center justify-center text-white font-black text-lg">E</div>
                        <span className="text-2xl font-black text-white tracking-tight">EMS</span>
                    </div>
                </div>

                {/* Main Copy */}
                <div className="relative z-10 space-y-4">
                    <h1 className="text-4xl font-black text-white leading-tight">
                        Manage Your <br />
                        <span className="text-primary-200">Workforce Smarter.</span>
                    </h1>
                    <p className="text-primary-200/80 text-lg font-medium max-w-sm">
                        A secure, role-based Employee Management System designed for efficient workforce operations and analytics.
                    </p>
                    <div className="flex gap-4 pt-2">
                        {['Employees', 'Attendance', 'Leaves', 'Reports'].map(feature => (
                            <div key={feature} className="flex items-center gap-1.5 bg-white/10 rounded-lg px-3 py-1.5 text-xs font-bold text-primary-100">
                                <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                                {feature}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Stats row */}
                <div className="relative z-10 grid grid-cols-3 gap-6">
                    {[['500+', 'Employees'], ['24/7', 'Uptime'], ['15+', 'Modules']].map(([val, label]) => (
                        <div key={label}>
                            <p className="text-2xl font-black text-white">{val}</p>
                            <p className="text-primary-200/70 text-xs font-medium uppercase tracking-widest">{label}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Right - Login Form */}
            <div className="flex-1 flex items-center justify-center py-4 px-6 sm:px-8 relative bg-cover bg-center overflow-y-auto" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=80')" }}>
                {/* Dark overlay to ensure contrast and readability of form elements */}
                <div className="absolute inset-0 bg-slate-950/75 backdrop-blur-[2px] z-0" />

                <div className="w-full max-w-md space-y-3.5 relative z-10 my-auto">
                    {/* Mobile Logo */}
                    <div className="lg:hidden flex items-center gap-3 mb-2">
                        <div className="w-8 h-8 rounded-xl bg-primary-600 flex items-center justify-center text-white font-black">E</div>
                        <span className="text-lg font-black text-white">EMS</span>
                    </div>

                    <div>
                        <h2 className="text-2xl font-black text-white tracking-tight">Sign in</h2>
                        <p className="text-slate-400 mt-0.5 text-sm font-medium">Enter your credentials to access your workspace</p>
                    </div>

                    <form onSubmit={handleLogin} className="space-y-3.5">
                        <div className="space-y-1">
                            <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest">Username or Email</label>
                            <div className="relative">
                                <User size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
                                <input
                                    type="text"
                                    placeholder="john.doe or john@company.com"
                                    className="w-full pl-10 pr-4 py-2.5 text-sm bg-slate-800 border border-slate-700 text-white rounded-xl outline-none focus:border-primary-500 focus:ring-4 focus:ring-primary-500/10 transition-all font-medium placeholder:text-slate-600"
                                    value={usernameOrEmail}
                                    onChange={(e) => setUsernameOrEmail(e.target.value)}
                                    required
                                />
                            </div>
                        </div>

                        <div className="space-y-1">
                            <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest">Password</label>
                            <div className="relative">
                                <Lock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    placeholder="••••••••••"
                                    className="w-full pl-10 pr-11 py-2.5 text-sm bg-slate-800 border border-slate-700 text-white rounded-xl outline-none focus:border-primary-500 focus:ring-4 focus:ring-primary-500/10 transition-all font-medium placeholder:text-slate-600"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                />
                                <button
                                    type="button"
                                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
                                    onClick={() => setShowPassword(!showPassword)}
                                >
                                    {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                                </button>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full flex items-center justify-center gap-3 py-2.5 bg-primary-600 hover:bg-primary-500 disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-bold rounded-xl transition-all active:scale-[0.98] shadow-lg shadow-primary-600/30"
                        >
                            {loading ? (
                                <span className="flex items-center gap-2.5">
                                    <svg className="animate-spin h-4 w-4 text-white shrink-0" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                    {wakingServer && <span className="text-xs">Waking up server… please wait</span>}
                                </span>
                            ) : (
                                <>Sign In</>
                            )}
                        </button>
                    </form>

                    <div className="flex items-start gap-2 px-3 py-2 rounded-xl bg-amber-500/10 border border-amber-500/25 text-amber-200/90 text-[11px] leading-snug">
                        <Clock size={14} className="text-amber-400 shrink-0 mt-0.5" />
                        <p>
                            <span className="font-bold text-amber-300">Note:</span> Hosted on Render&apos;s free tier — if idle, the first login may take up to 1–2 minutes while the server wakes up.
                        </p>
                    </div>

                    <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-700/80 space-y-2">
                        <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                                <div className="p-1 rounded-lg bg-primary-500/15 text-primary-400 shrink-0">
                                    <KeyRound size={13} />
                                </div>
                                <p className="text-[11px] font-bold text-slate-200 uppercase tracking-wider">Autofill Demo Role</p>
                            </div>
                            <p className="text-[11px] text-slate-400">Click to prefill</p>
                        </div>

                        <div className="grid grid-cols-2 gap-1.5">
                            {DEMO_ACCOUNTS.map((account) => {
                                const isActive = usernameOrEmail === account.username && password === account.password;
                                return (
                                    <button
                                        key={account.id}
                                        type="button"
                                        onClick={() => fillDemoCredentials(account)}
                                        className={`text-left px-2.5 py-1.5 rounded-lg border transition-all cursor-pointer ${
                                            isActive
                                                ? 'bg-primary-500/20 border-primary-500/60 text-white'
                                                : 'bg-slate-800/70 border-slate-700/70 text-slate-300 hover:bg-slate-800 hover:border-slate-600'
                                        }`}
                                    >
                                        <p className="text-xs font-bold leading-tight">{account.label}</p>
                                        <p className="text-[11px] text-slate-400 font-mono truncate mt-0.5">
                                            {account.username} / {account.password}
                                        </p>
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    <p className="text-center text-slate-600 text-[10px] uppercase tracking-widest font-medium">
                        © 2025 EMS Platform · All rights reserved
                    </p>
                </div>
            </div>
        </div>
    )
}

export default LoginComponent
