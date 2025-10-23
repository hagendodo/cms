import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/pages/auth/use-auth-store';
import { useUiStore } from '@/stores/ui-store';
import { Bell, LogOut, Menu, User, X } from 'lucide-react';

const Header: React.FC = () => {
    const navigate = useNavigate();
    const { logout } = useAuthStore();
    const { toggleSidebar } = useUiStore();
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false); // Untuk sidebar mobile

    const handleLogout = () => {
        logout();
        navigate('/', { replace: true });
    };

    return (
        <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b bg-white px-4 shadow-sm md:px-8">
            {/* Tombol Toggle Sidebar (Mobile) */}
            <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} // Nanti akan mengontrol sidebar mobile
                className="text-gray-600 md:hidden"
            >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            {/* Tombol Toggle Sidebar (Desktop) */}
            <button
                onClick={toggleSidebar}
                className="hidden text-gray-600 hover:text-blue-600 md:block"
            >
                <Menu size={24} />
            </button>

            {/* Item Kanan Navbar */}
            <div className="flex items-center gap-4">
                {/* Tombol Notifikasi */}
                <button className="rounded-full p-2 text-gray-600 hover:bg-gray-100 hover:text-blue-600">
                    <Bell size={20} />
                </button>

                {/* Pemisah */}
                <div className="h-6 w-px bg-gray-200"></div>

                {/* Dropdown Profil */}
                <div className="relative">
                    {/* Tombol Avatar */}
                    <button
                        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                        className="h-10 w-10 overflow-hidden rounded-full"
                    >
                        <img
                            src="https://placehold.co/40x40/E2E8F0/4A5568?text=A"
                            alt="Admin"
                        />
                    </button>

                    {/* Menu Dropdown */}
                    {isDropdownOpen && (
                        <div
                            className="absolute right-0 mt-2 w-48 origin-top-right rounded-md bg-white py-1 shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none"
                            role="menu"
                            aria-orientation="vertical"
                            aria-labelledby="user-menu-button"
                        >
                            <div className="px-4 py-3">
                                <p className="text-sm font-medium text-gray-900">
                                    Admin User
                                </p>
                                <p className="truncate text-sm text-gray-600">
                                    admin@gmail.com
                                </p>
                            </div>
                            <div className="h-px bg-gray-100"></div>
                            <button
                                onClick={() => navigate('/dashboard/profile')} // Contoh
                                className="flex w-full items-center gap-3 px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-100"
                                role="menuitem"
                            >
                                <User size={16} />
                                <span>Profil Anda</span>
                            </button>
                            <div className="h-px bg-gray-100"></div>
                            <button
                                onClick={handleLogout}
                                className="flex w-full items-center gap-3 px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50"
                                role="menuitem"
                            >
                                <LogOut size={16} />
                                <span>Logout</span>
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
};

export default Header;