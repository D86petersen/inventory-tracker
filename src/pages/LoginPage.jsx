import React from 'react';
import { useNavigate } from 'react-router-dom';

const LoginPage = () => {
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();
        localStorage.setItem('isLoggedIn', 'true');
        navigate('/');
    };

    return (
        <div className="flex items-center justify-center h-screen bg-background-light dark:bg-background-dark">
            <div className="w-full max-w-md p-8 space-y-8 bg-card-light dark:bg-card-dark rounded-xl shadow-lg">
                <h1 className="text-3xl font-bold text-center">Login to PrintFlow</h1>
                <form className="space-y-6" onSubmit={handleLogin}>
                    <div>
                        <label className="text-sm font-medium">Email Address</label>
                        <input
                            className="w-full px-3 py-2 mt-1 border rounded-lg"
                            type="email"
                            placeholder="you@example.com"
                        />
                    </div>
                    <div>
                        <label className="text-sm font-medium">Password</label>
                        <input
                            className="w-full px-3 py-2 mt-1 border rounded-lg"
                            type="password"
                            placeholder="••••••••"
                        />
                    </div>
                    <button type="submit" className="w-full py-2 text-white bg-primary rounded-lg">
                        Login
                    </button>
                </form>
            </div>
        </div>
    );
};

export default LoginPage;
