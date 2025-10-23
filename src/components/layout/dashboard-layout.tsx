import React from 'react';
import Sidebar from '@/components/layout/sidebar';
import Header from '@/components/layout/header';
import { useUiStore } from '@/stores/ui-store';
import { cn } from '@/lib/utils'; // Asumsi Anda punya utilitas 'cn' untuk classnames

// Asumsi Anda memiliki utilitas ini (umum di proyek shadcn/tailwind)
// Jika tidak, Anda bisa instal: `npm install clsx tailwind-merge`
// dan buat berkas /lib/utils.ts
/*
import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
*/

const DashboardLayout: React.FC<{ children: React.ReactNode }> = ({
    children,
}) => {
    const isSidebarCollapsed = useUiStore((state) => state.isSidebarCollapsed);

    return (
        <div className="flex h-screen min-h-screen bg-gray-100/90">
            {/* Sidebar */}
            <Sidebar />

            {/* Konten Utama */}
            <div
                className={cn(
                    'flex flex-1 flex-col transition-[margin-left] duration-300 ease-in-out',
                    isSidebarCollapsed ? 'md:ml-[90px]' : 'md:ml-64'
                )}
            >
                {/* Header (Navbar) */}
                <Header />

                {/* Konten Halaman */}
                <main className="flex-1 overflow-y-auto p-6 md:p-8">
                    {children}
                </main>
            </div>
        </div>
    );
};

export default DashboardLayout;