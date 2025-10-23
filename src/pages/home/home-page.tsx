import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/pages/auth/use-auth-store';
import {
    Briefcase,
    Code,
    LayoutDashboard,
    LogIn,
    LogOut,
    Smartphone,
} from 'lucide-react'; // Using lucide for icons

// Reusable component for the navbar button
const AuthButton: React.FC = () => {
    const navigate = useNavigate();
    const { token, logout } = useAuthStore();

    const handleLogin = () => {
        navigate('/login');
    };

    const handleLogout = () => {
        logout(); // Call logout action from store
        navigate('/'); // Redirect to home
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

// Main Home Page Component
const HomePage: React.FC = () => {
    // Get the 'initializeAuth' action from the store
    const initializeAuth = useAuthStore((state) => state.initializeAuth);

    // On component mount, check localStorage to sync auth state
    useEffect(() => {
        initializeAuth();
    }, [initializeAuth]);

    return (
        <div className="min-h-screen bg-white text-gray-900">
            {/* 1. Header & Navbar */}
            <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/95 backdrop-blur-sm">
                <nav className="container mx-auto flex max-w-6xl items-center justify-between p-4">
                    {/* Logo */}
                    <a href="/" className="flex items-center gap-2">
                        <Briefcase className="h-7 w-7 text-blue-600" />
                        <span className="text-xl font-bold text-gray-900">
                            DevWorks Inc.
                        </span>
                    </a>

                    {/* Nav Links & Auth Button */}
                    <div className="flex items-center gap-6">
                        <a
                            href="#services"
                            className="text-sm font-medium text-gray-600 hover:text-blue-600"
                        >
                            Services
                        </a>
                        <a
                            href="#about"
                            className="text-sm font-medium text-gray-600 hover:text-blue-600"
                        >
                            About
                        </a>
                        <a
                            href="#contact"
                            className="text-sm font-medium text-gray-600 hover:text-blue-600"
                        >
                            Contact
                        </a>
                        <div className="h-6 w-px bg-gray-200"></div>
                        {/* Auth Button: Changes based on state */}
                        <AuthButton />
                    </div>
                </nav>
            </header>

            {/* 2. Hero Section */}
            <main className="container mx-auto max-w-6xl px-4">
                <section className="flex flex-col items-center py-24 text-center md:py-32">
                    <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 md:text-6xl">
                        We Build Software
                        <br />
                        <span className="text-blue-600">That Solves Problems</span>
                    </h1>
                    <p className="mt-6 max-w-2xl text-lg text-gray-600">
                        From complex enterprise platforms to sleek mobile apps, DevWorks Inc.
                        turns your vision into high-performance reality.
                    </p>
                    <div className="mt-10 flex gap-4">
                        <a
                            href="#contact"
                            className="rounded-md bg-blue-600 px-6 py-3 font-medium text-white shadow-sm transition-colors hover:bg-blue-700"
                        >
                            Get a Free Quote
                        </a>
                        <a
                            href="#services"
                            className="rounded-md bg-gray-100 px-6 py-3 font-medium text-gray-800 shadow-sm transition-colors hover:bg-gray-200"
                        >
                            Learn More
                        </a>
                    </div>
                </section>

                {/* 3. Services Section */}
                <section id="services" className="py-24">
                    <div className="mb-16 text-center">
                        <h2 className="text-3xl font-bold tracking-tight text-gray-900">
                            Our Expertise
                        </h2>
                        <p className="mt-4 text-lg text-gray-600">
                            Full-stack solutions tailored to your business needs.
                        </p>
                    </div>
                    <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
                        {/* Service 1 */}
                        <div className="rounded-lg border border-gray-200 bg-white p-8 text-center shadow-sm">
                            <div className="mb-4 inline-flex items-center justify-center rounded-full bg-blue-100 p-3">
                                <Code className="h-6 w-6 text-blue-600" />
                            </div>
                            <h3 className="text-xl font-semibold text-gray-900">
                                Web Development
                            </h3>
                            <p className="mt-2 text-gray-600">
                                Scalable, secure, and blazing-fast web applications using modern
                                frameworks like React, Node.js, and more.
                            </p>
                        </div>
                        {/* Service 2 */}
                        <div className="rounded-lg border border-gray-200 bg-white p-8 text-center shadow-sm">
                            <div className="mb-4 inline-flex items-center justify-center rounded-full bg-blue-100 p-3">
                                <Smartphone className="h-6 w-6 text-blue-600" />
                            </div>
                            <h3 className="text-xl font-semibold text-gray-900">
                                Mobile Apps
                            </h3>
                            <p className="mt-2 text-gray-600">
                                Beautiful, cross-platform mobile experiences for iOS and Android,
                                built to engage and retain your users.
                            </p>
                        </div>
                        {/* Service 3 */}
                        <div className="rounded-lg border border-gray-200 bg-white p-8 text-center shadow-sm">
                            <div className="mb-4 inline-flex items-center justify-center rounded-full bg-blue-100 p-3">
                                <LayoutDashboard className="h-6 w-6 text-blue-600" />
                            </div>
                            <h3 className="text-xl font-semibold text-gray-900">
                                UI/UX Design
                            </h3>
                            <p className="mt-2 text-gray-600">
                                Intuitive and user-centric designs that make your product a
                                delight to use, from wireframe to final pixel.
                            </p>
                        </div>
                    </div>
                </section>
            </main>

            {/* 4. Footer */}
            <footer className="border-t border-gray-200 bg-gray-50">
                <div className="container mx-auto max-w-6xl p-8 text-center">
                    <p className="text-sm text-gray-600">
                        © {new Date().getFullYear()} DevWorks Inc. All rights reserved.
                    </p>
                </div>
            </footer>
        </div>
    );
};

export default HomePage;