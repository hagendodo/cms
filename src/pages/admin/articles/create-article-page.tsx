import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useArticleStore } from '@/pages/admin/articles/stores/article-store';
import DashboardLayout from '@/components/layout/dashboard-layout';
import ArticleSuccessModal from '@/pages/admin/articles/components/article-success-modal'; // Impor modal
import { ArrowLeft, Image, Loader2 } from 'lucide-react';

const CreateArticlePage: React.FC = () => {
    const navigate = useNavigate();
    const { isLoading, addArticle } = useArticleStore();

    // State lokal untuk form
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');

    // State lokal untuk modal sukses
    const [isSuccessOpen, setIsSuccessOpen] = useState(false);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        // URL Gambar dummy
        const newImageUrl = `https://placehold.co/600x400/RANDOM/FFFFFF?text=${encodeURIComponent(
            name
        )}`;

        await addArticle({ name, description, imageUrl: newImageUrl });
        // Hapus alert() dan ganti dengan setIsSuccessOpen(true)
        setIsSuccessOpen(true);
        // Navigasi akan ditangani oleh modal
    };

    const handleCloseModal = () => {
        setIsSuccessOpen(false);
        navigate('/admin/articles'); // Arahkan setelah modal ditutup
    };

    return (
        <>
            <DashboardLayout>
                <div className="mx-auto max-w-3xl">
                    {/* Header Halaman */}
                    <div className="mb-6 flex items-center gap-3">
                        <button
                            onClick={() => navigate(-1)} // Kembali ke halaman sebelumnya
                            className="rounded-md p-1 text-gray-600 hover:bg-gray-100"
                        >
                            <ArrowLeft size={20} />
                        </button>
                        <h1 className="text-2xl font-bold text-gray-900">
                            Tambah Artikel Baru
                        </h1>
                    </div>

                    {/* Form Card */}
                    <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* Nama Artikel */}
                            <div>
                                <label
                                    htmlFor="name"
                                    className="mb-2 block text-sm font-medium text-gray-700"
                                >
                                    Nama Artikel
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

                            {/* Upload Gambar (Dummy) */}
                            <div>
                                <label className="mb-2 block text-sm font-medium text-gray-700">
                                    Gambar Artikel
                                </label>
                                <div className="flex justify-center rounded-lg border border-dashed border-gray-300 px-6 py-10">
                                    <div className="text-center">
                                        <Image
                                            className="mx-auto h-12 w-12 text-gray-400"
                                            aria-hidden="true"
                                        />
                                        <p className="mt-2 text-sm text-gray-600">
                                            Upload gambar (disimulasikan saat submit)
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Tombol Aksi */}
                            <div className="flex justify-end gap-3 border-t pt-6">
                                <button
                                    type="button"
                                    onClick={() => navigate('/admin/articles')}
                                    disabled={isLoading}
                                    className="rounded-md bg-white px-4 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50"
                                >
                                    Batal
                                </button>
                                <button
                                    type="submit"
                                    disabled={isLoading}
                                    className="flex w-28 justify-center rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    {isLoading ? (
                                        <Loader2 className="h-5 w-5 animate-spin" />
                                    ) : (
                                        'Simpan'
                                    )}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </DashboardLayout>

            {/* Render Modal Sukses */}
            <ArticleSuccessModal
                isOpen={isSuccessOpen}
                title="Artikel Ditambahkan"
                message="Artikel baru Anda telah berhasil disimpan."
                onClose={handleCloseModal}
            />
        </>
    );
};

export default CreateArticlePage;
