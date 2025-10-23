import React, { Suspense } from 'react';
import { ShoppingBag } from 'lucide-react';

// Lazy load komponen klien
const HomeHeader = React.lazy(
    () => import('@/pages/home/components/home-header')
);
const Pagination = React.lazy(
    () => import('@/components/ui/pagination')
);

// Data Dummy
const DUMMY_PRODUCTS = [
    { id: 1, name: 'Produk Premium A', price: '$99.99', img: 'https://placehold.co/600x400/3B82F6/FFFFFF?text=Product+A' },
    { id: 2, name: 'Produk Standar B', price: '$49.99', img: 'https://placehold.co/600x400/10B981/FFFFFF?text=Product+B' },
    { id: 3, name: 'Produk Dasar C', price: '$19.99', img: 'https://placehold.co/600x400/F59E0B/FFFFFF?text=Product+C' },
    { id: 4, name: 'Produk Pro D', price: '$199.99', img: 'https://placehold.co/600x400/EC4899/FFFFFF?text=Product+D' },
    { id: 5, name: 'Paket Hemat E', price: '$79.99', img: 'https://placehold.co/600x400/8B5CF6/FFFFFF?text=Product+E' },
    { id: 6, name: 'Layanan F', price: '$29.99', img: 'https://placehold.co/600x400/EF4444/FFFFFF?text=Product+F' },
];

// Ini bisa menjadi komponen server karena tidak menggunakan hooks
const ProductPage: React.FC = () => {
    return (
        <div className="min-h-screen bg-gray-50 text-gray-900">
            {/* 1. Header (Lazy Loaded) */}
            <Suspense
                fallback={
                    <header className="h-[69px] w-full border-b border-gray-200"></header>
                }
            >
                <HomeHeader />
            </Suspense>

            {/* 2. Konten Halaman */}
            <main className="container mx-auto max-w-6xl px-4 py-16">
                <div className="mb-12 text-center">
                    <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 md:text-5xl">
                        Produk Kami
                    </h1>
                    <p className="mt-4 max-w-2xl text-lg text-gray-600 mx-auto">
                        Jelajahi solusi perangkat lunak dan layanan kami yang dirancang untuk bisnis Anda.
                    </p>
                </div>

                {/* Grid Produk */}
                <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {DUMMY_PRODUCTS.map((product) => (
                        <div
                            key={product.id}
                            className="group overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-md"
                        >
                            <div className="aspect-h-9 aspect-w-16">
                                <img
                                    src={product.img}
                                    alt={product.name}
                                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                                />
                            </div>
                            <div className="p-5">
                                <h3 className="text-lg font-semibold text-gray-900">
                                    {product.name}
                                </h3>
                                <p className="mt-2 text-2xl font-bold text-blue-600">
                                    {product.price}
                                </p>
                                <button className="mt-4 flex w-full items-center justify-center gap-2 rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">
                                    <ShoppingBag size={16} />
                                    <span>Lihat Detail</span>
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* 3. Paginasi (Lazy Loaded) */}
                <Suspense>
                    <Pagination totalItems={24} itemsPerPage={6} />
                </Suspense>
            </main>

            {/* 4. Footer */}
            <footer className="border-t border-gray-200 bg-white">
                <div className="container mx-auto max-w-6xl p-8 text-center">
                    <p className="text-sm text-gray-600">
                        © {new Date().getFullYear()} DevWorks Inc. All rights reserved.
                    </p>
                </div>
            </footer>
        </div>
    );
};

export { ProductPage };
