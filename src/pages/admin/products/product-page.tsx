import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useProductStore } from '@/pages/admin/products/stores/product-store';
import DashboardLayout from '@/components/layout/dashboard-layout';
import ProductCard from '@/pages/admin/products/components/product-card';
import DeleteModal from '@/pages/admin/products/components/delete-modal';
import { Plus, Loader2 } from 'lucide-react';

const ProductPage: React.FC = () => {
    const navigate = useNavigate();
    const { products, isLoading, fetchProducts } = useProductStore();

    // Ambil data saat komponen dimuat
    useEffect(() => {
        fetchProducts();
    }, [fetchProducts]);

    return (
        <DashboardLayout>
            <div className="flex flex-col gap-6">
                {/* Header Halaman */}
                <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight text-gray-900">
                            Produk
                        </h1>
                        <p className="mt-1 text-gray-600">
                            Kelola semua produk di platform Anda.
                        </p>
                    </div>
                    <button
                        onClick={() => navigate('/admin/products/create')}
                        className="flex items-center gap-2 rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700"
                    >
                        <Plus size={18} />
                        <span>Tambah Produk</span>
                    </button>
                </div>

                {/* Konten Halaman (Grid) */}
                {isLoading && products.length === 0 ? (
                    // Tampilan Loading Awal
                    <div className="flex h-64 w-full items-center justify-center rounded-lg border border-dashed border-gray-300">
                        <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
                    </div>
                ) : (
                    // Grid Produk
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                        {products.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                )}
            </div>

            {/* Modal konfirmasi hapus (dikontrol oleh store) */}
            <DeleteModal />
        </DashboardLayout>
    );
};

export default ProductPage;