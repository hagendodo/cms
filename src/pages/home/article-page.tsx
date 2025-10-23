import React, { Suspense } from 'react';
import { ArrowRight } from 'lucide-react';

// Lazy load komponen klien
const HomeHeader = React.lazy(
    () => import('@/pages/home/components/home-header')
);
const Pagination = React.lazy(
    () => import('@/components/ui/pagination')
);

// Data Dummy
const DUMMY_ARTICLES = [
    { id: 1, title: 'Revolusi AI dalam Pengembangan Web', date: '22 Okt 2025', tag: 'AI', img: 'https://placehold.co/600x400/8B5CF6/FFFFFF?text=AI+Dev' },
    { id: 2, title: 'Panduan Utama React 2026', date: '21 Okt 2025', tag: 'React', img: 'https://placehold.co/600x400/3B82F6/FFFFFF?text=React' },
    { id: 3, title: 'Mengapa Tailwind CSS Mengubah Segalanya', date: '20 Okt 2025', tag: 'CSS', img: 'https://placehold.co/600x400/10B981/FFFFFF?text=Tailwind' },
    { id: 4, title: 'Memahami Serverless di Era Cloud', date: '19 Okt 2025', tag: 'Cloud', img: 'https://placehold.co/600x400/F59E0B/FFFFFF?text=Serverless' },
];

// Ini bisa menjadi komponen server
const ArticlePage: React.FC = () => {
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
                        Wawasan & Artikel
                    </h1>
                    <p className="mt-4 max-w-2xl text-lg text-gray-600 mx-auto">
                        Baca analisis mendalam dan berita terbaru dari tim engineer kami.
                    </p>
                </div>

                {/* Grid Artikel */}
                <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                    {DUMMY_ARTICLES.map((article) => (
                        <div
                            key={article.id}
                            className="group overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-md"
                        >
                            <div className="aspect-h-9 aspect-w-16">
                                <img
                                    src={article.img}
                                    alt={article.title}
                                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                                />
                            </div>
                            <div className="p-5">
                                <div className="flex items-center justify-between text-sm text-gray-600">
                                    <span>{article.date}</span>
                                    <span className="rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-medium text-blue-700">
                                        {article.tag}
                                    </span>
                                </div>
                                <h3 className="mt-3 text-lg font-semibold text-gray-900">
                                    {article.title}
                                </h3>
                                <a
                                    href="#"
                                    className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-700"
                                >
                                    <span>Baca Selengkapnya</span>
                                    <ArrowRight size={16} />
                                </a>
                            </div>
                        </div>
                    ))}
                </div>

                {/* 3. Paginasi (Lazy Loaded) */}
                <Suspense>
                    <Pagination totalItems={40} itemsPerPage={4} />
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

export { ArticlePage };
