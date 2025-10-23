import React from 'react';
import { useUiStore } from '@/stores/ui-store';
import { cn } from '@/lib/utils';
import {
    Shield,
    LayoutGrid,
    Package, // Diubah dari Users
    Image, // Diubah dari BarChart2
    FileText, // Diubah dari Settings
    Tags, // Ikon baru
} from 'lucide-react';
import { useLocation } from 'react-router-dom';

// navItems diperbarui sesuai permintaan
const navItems = [
    { href: '/admin', label: 'Dashboard', icon: LayoutGrid },
    { href: '/admin/products', label: 'Products', icon: Package },
    { href: '/admin/banners', label: 'Banners', icon: Image },
    { href: '/admin/articles', label: 'Articles', icon: FileText },
    { href: '/admin/tags', label: 'Tags', icon: Tags },
];

// Komponen NavLink Internal
const NavLink: React.FC<{
    item: (typeof navItems)[0];
    isCollapsed: boolean;
}> = ({ item, isCollapsed }) => {
    const { pathname } = useLocation();
    // Logika isActive diubah untuk menangani 'prefix'
    // /admin/products/new akan tetap mengaktifkan /admin/products
    // Kecuali untuk dashboard, yang harus sama persis
    const isActive =
        item.href === '/admin'
            ? pathname === item.href
            : pathname.startsWith(item.href);

    return (
        <a
            href={item.href}
            className={cn(
                'flex items-center gap-4 rounded-lg p-3 text-gray-700 transition-colors hover:bg-blue-50 hover:text-blue-600',
                isActive
                    ? 'bg-blue-100 font-medium text-blue-700'
                    : 'font-medium',
                isCollapsed ? 'justify-center' : ''
            )}
        >
            <item.icon
                size={22}
                className={cn(isCollapsed ? 'h-6 w-6' : 'h-5 w-5')}
            />
            <span
                className={cn(
                    'transition-opacity duration-200',
                    isCollapsed ? 'hidden' : 'block'
                )}
            >
                {item.label}
            </span>
        </a>
    );
};

// Komponen Sidebar Utama
const Sidebar: React.FC = () => {
    const isCollapsed = useUiStore((state) => state.isSidebarCollapsed);

    return (
        <aside
            className={cn(
                'fixed top-0 left-0 z-40 hidden h-screen flex-col border-r bg-white shadow-sm transition-[width] duration-300 ease-in-out md:flex',
                isCollapsed ? 'w-[90px]' : 'w-64'
            )}
        >
            {/* Logo */}
            <div
                className={cn(
                    'flex h-16 items-center border-b px-6',
                    isCollapsed ? 'justify-center' : 'justify-start'
                )}
            >
                <Shield
                    className={cn(
                        'h-7 w-7 text-blue-600',
                        isCollapsed ? 'h-8 w-8' : ''
                    )}
                />
                <span
                    className={cn(
                        'ml-3 text-xl font-bold text-gray-900 transition-opacity duration-200',
                        isCollapsed ? 'hidden' : 'block'
                    )}
                >
                    Admin
                </span>
            </div>

            {/* Navigasi */}
            <nav className="flex-1 overflow-y-auto px-4 py-6">
                <div className={cn('flex flex-col gap-2')}>
                    {navItems.map((item) => (
                        <NavLink
                            key={item.href}
                            item={item}
                            isCollapsed={isCollapsed}
                        />
                    ))}
                </div>
            </nav>
        </aside>
    );
};

export default Sidebar;