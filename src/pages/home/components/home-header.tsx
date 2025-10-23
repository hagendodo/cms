import React, { useEffect } from 'react';
import { useAuthStore } from '@/pages/auth/use-auth-store';
import AuthButton from '@/pages/home/components/auth-button';
import { Briefcase } from 'lucide-react';

/**
 * Header ini adalah komponen klien karena ia (1) menggunakan hook useEffect
 * dan (2) mengimpor AuthButton (komponen klien lainnya).
 */
const HomeHeader: React.FC = () => {
    // Ambil aksi 'initializeAuth' dari store
    const initializeAuth = useAuthStore((state) => state.initializeAuth);

    // Saat komponen dipasang, periksa localStorage untuk menyinkronkan state auth
    useEffect(() => {
        initializeAuth();
    }, [initializeAuth]);

    return (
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
                    {/* LINK NAVIGASI BARU DITAMBAHKAN */}
                    <a
                        href="/"
                        className="text-sm font-medium text-gray-600 hover:text-blue-600"
                    >
                        Home
                    </a>
                    <a
                        href="/products"
                        className="text-sm font-medium text-gray-600 hover:text-blue-600"
                    >
                        Products
                    </a>
                    <a
                        href="/articles"
                        className="text-sm font-medium text-gray-600 hover:text-blue-600"
                    >
                        Articles
                    </a>
                    <div className="h-6 w-px bg-gray-200"></div>
                    {/* Auth Button (Komponen Klien) */}
                    <AuthButton />
                </div>
            </nav>
        </header>
    );
};

export default HomeHeader;
