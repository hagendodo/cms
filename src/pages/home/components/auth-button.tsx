'use client'; // Menandakan ini adalah Komponen Klien

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/pages/auth/use-auth-store';
import { LogIn, LogOut } from 'lucide-react';

/**
 * Tombol ini adalah komponen klien karena menggunakan hooks
 * (useNavigate, useAuthStore).
 */
const AuthButton: React.FC = () => {
    const navigate = useNavigate();
    const { token, logout } = useAuthStore();

    const handleLogin = () => {
        navigate('/login');
    };

    const handleLogout = () => {
        logout(); // Panggil aksi logout dari store
        navigate('/'); // Arahkan ke home
    };

    if (token) {
        return (
            <button
                onClick={handleLogout}
                className="flex items-center gap-2 rounded-md bg-red-500 px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-red-600"
            >
                <LogOut size={16} />
                <span>Logout</span>
            </button>
        );
    }

    return (
        <button
            onClick={handleLogin}
            className="flex items-center gap-2 rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-blue-700"
        >
            <LogIn size={16} />
            <span>Login</span>
        </button>
    );
};

export default AuthButton;
