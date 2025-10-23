import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useProductStore } from '@/pages/admin/products/stores/product-store';
import DashboardLayout from '@/components/layout/dashboard-layout';
import ProductSuccessModal from '@/pages/admin/products/components/product-success-modal'; // Impor modal
import { ArrowLeft, Image, Loader2 } from 'lucide-react';

const EditProductPage: React.FC = () => {
    const navigate = useNavigate();
    const { id } = useParams<{ id: string }>();
    const { isLoading, updateProduct, products, fetchProducts } =
        useProductStore();

    // State lokal untuk form
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [imageUrl, setImageUrl] = useState('');
    const [isDataLoading, setIsDataLoading] = useState(true);

    // State lokal untuk modal sukses
    const [isSuccessOpen, setIsSuccessOpen] = useState(false);

    // Ambil data produk berdasarkan ID dari URL
    useEffect(() => {
        const loadProduct = async () => {
            // Jika produk belum ada di store, panggil fetchProducts
            if (products.length === 0) {
                await fetchProducts();
            }
            const product = products.find((p) => p.id === id);

            if (product) {
                setName(product.name);
                setDescription(product.description);
                setImageUrl(product.imageUrl);
                setIsDataLoading(false);
            } else {
                // Jika tidak ditemukan setelah fetch, kembali
                alert('Produk tidak ditemukan!'); // Alert ini boleh tetap ada untuk error
                navigate('/admin/products');
            }
        };

        loadProduct();
    }, [id, products, fetchProducts, navigate]);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!id) return;

        await updateProduct({ id, name, description, imageUrl });
        // Hapus alert() dan ganti dengan setIsSuccessOpen(true)
        setIsSuccessOpen(true);
        // Navigasi akan ditangani oleh modal
    };

    const handleCloseModal = () => {
        setIsSuccessOpen(false);
        navigate('/admin/products'); // Arahkan setelah modal ditutup
    };

    // Tampilkan loading jika data produk sedang diambil
    if (isDataLoading) {
        return (
            <DashboardLayout>
                <div className="flex h-64 w-full items-center justify-center">
                    <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
                </div>
            </DashboardLayout>
        );
    }

    return (
        <>
            <DashboardLayout>
                <div className="mx-auto max-w-3xl">
                    {/* Header Halaman */}
                    <div className="mb-6 flex items-center gap-3">
                        <button
                            onClick={() => navigate(-1)}
                            className="rounded-md p-1 text-gray-600 hover:bg-gray-100"
                        >
                            <ArrowLeft size={20} />
                        </button>
                        <h1 className="text-2xl font-bold text-gray-900">
                            Edit Produk
                        </h1>
                    </div>

                    {/* Form Card */}
                    <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* Nama Produk */}
                            <div>
                                <label
                                    htmlFor="name"
                                    className="mb-2 block text-sm font-medium text-gray-700"
                                >
                                    Nama Produk
                                </label>
                                <input
                                    type="text"
                                    id="name"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    required
                                    className="w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                                />
                            </div>

                            {/* Deskripsi */}
                            <div>
                                <label
                                    htmlFor="description"
                                    className="mb-2 block text-sm font-medium text-gray-700"
                                >
                                    Deskripsi
                                </label>
                                <textarea
                                    id="description"
                                    rows={4}
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                    required
                                    className="w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                                />
                            </div>

                            {/* Pratinjau Gambar */}
                            <div>
                                <label className="mb-2 block text-sm font-medium text-gray-700">
                                    Pratinjau Gambar
                                </label>
                                {imageUrl ? (
                                    <img
                                        src={imageUrl}
                                        alt="Pratinjau"
                                        className="w-full rounded-lg object-cover"
                                    />
                                ) : (
                                    <div className="flex justify-center rounded-lg border border-dashed border-gray-300 px-6 py-10">
                                        <Image
                                            className="mx-auto h-12 w-12 text-gray-400"
                                            aria-hidden="true"
                                        />
                                    </div>
                                )}
                            </div>

                            {/* Tombol Aksi */}
                            <div className="flex justify-end gap-3 border-t pt-6">
                                <button
                                    type="button"
                                    onClick={() => navigate('/admin/products')}
                                    disabled={isLoading}
                                    className="rounded-md bg-white px-4 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50"
                                >
                                    Batal
                                </button>
                                <button
                                    type="submit"
                                    disabled={isLoading}
                                    className="flex w-32 justify-center rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    {isLoading ? (
                                        <Loader2 className="h-5 w-5 animate-spin" />
                                    ) : (
                                        'Simpan Perubahan'
                                    )}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </DashboardLayout>

            {/* Render Modal Sukses */}
            <ProductSuccessModal
                isOpen={isSuccessOpen}
                title="Produk Diperbarui"
                message="Perubahan pada produk telah berhasil disimpan."
                onClose={handleCloseModal}
            />
        </>
    );
};

export default EditProductPage;