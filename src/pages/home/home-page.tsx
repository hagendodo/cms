import React, { Suspense } from 'react';
import { Code, LayoutDashboard, Smartphone } from 'lucide-react';

// 1. Gunakan React.lazy untuk mengimpor komponen klien
const HomeHeader = React.lazy(
    () => import('@/pages/home/components/home-header' /* webpackChunkName: "home-header" */)
);

// Ini sekarang adalah Komponen Server (atau komponen utama tanpa hooks)
const HomePage: React.FC = () => {
    return (
        <div className="min-h-screen bg-white text-gray-900">
            {/* 1. Header & Navbar (Lazy Loaded) */}
            <Suspense
                fallback={
                    // Fallback sederhana selagi header dimuat
                    <header className="h-[69px] w-full border-b border-gray-200"></header>
                }
            >
                <HomeHeader />
            </Suspense>

            {/* 2. Hero Section (Konten Statis) */}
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

                {/* 3. Services Section (Konten Statis) */}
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
                                frameworks.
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
                                Beautiful, cross-platform mobile experiences for iOS and
                                Android.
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
                                delight to use.
                            </p>
                        </div>
                    </div>
                </section>
            </main>

            {/* 4. Footer (Konten Statis) */}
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
