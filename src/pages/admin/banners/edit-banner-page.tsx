import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useBannerStore } from '@/pages/admin/banners/stores/banner-store';
import DashboardLayout from '@/components/layout/dashboard-layout';
import BannerSuccessModal from '@/pages/admin/banners/components/banner-success-modal';
import { ArrowLeft, Image, Loader2 } from 'lucide-react';

const EditBannerPage: React.FC = () => {
    const navigate = useNavigate();
    const { id } = useParams<{ id: string }>();
    const { isLoading, updateBanner, banners, fetchBanners } = useBannerStore();

    const [title, setTitle] = useState('');
    const [imageUrl, setImageUrl] = useState('');
    const [duration, setDuration] = useState(5);
    const [isDataLoading, setIsDataLoading] = useState(true);
    const [isSuccessOpen, setIsSuccessOpen] = useState(false);

    useEffect(() => {
        const loadBanner = async () => {
            if (banners.length === 0) {
                await fetchBanners();
            }
            const banner = banners.find((b) => b.id === id);

            if (banner) {
                setTitle(banner.title);
                setImageUrl(banner.imageUrl);
                setDuration(banner.duration);
                setIsDataLoading(false);
            } else {
                alert('Banner tidak ditemukan!');
                navigate('/admin/banners');
            }
        };

        loadBanner();
    }, [id, banners, fetchBanners, navigate]);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!id) return;

        await updateBanner({ id, title, imageUrl, duration });
        setIsSuccessOpen(true);
    };

    const handleCloseModal = () => {
        setIsSuccessOpen(false);
        navigate('/admin/banners');
    };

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
                    <div className="mb-6 flex items-center gap-3">
                        <button
                            onClick={() => navigate(-1)}
                            className="rounded-md p-1 text-gray-600 hover:bg-gray-100"
                        >
                            <ArrowLeft size={20} />
                        </button>
                        <h1 className="text-2xl font-bold text-gray-900">
                            Edit Banner
                        </h1>
                    </div>

                    <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label
                                    htmlFor="title"
                                    className="mb-2 block text-sm font-medium text-gray-700"
                                >
                                    Judul Banner
                                </label>
                                <input
                                    type="text"
                                    id="title"
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                    required
                                    className="w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                                />
                            </div>

                            <div>
                                <label
                                    htmlFor="duration"
                                    className="mb-2 block text-sm font-medium text-gray-700"
                                >
                                    Durasi (detik)
                                </label>
                                <div className="flex items-center gap-4">
                                    <input
                                        type="range"
                                        id="duration"
                                        min="0"
                                        max="60"
                                        step="1"
                                        value={duration}
                                        onChange={(e) => setDuration(Number(e.target.value))}
                                        className="w-full"
                                    />
                                    <input
                                        type="number"
                                        min="0"
                                        max="60"
                                        value={duration}
                                        onChange={(e) => setDuration(Number(e.target.value))}
                                        className="w-24 rounded-md border-gray-300 text-center"
                                    />
                                </div>
                            </div>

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

                            <div className="flex justify-end gap-3 border-t pt-6">
                                <button
                                    type="button"
                                    onClick={() => navigate('/admin/banners')}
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

            <BannerSuccessModal
                isOpen={isSuccessOpen}
                title="Banner Diperbarui"
                message="Perubahan pada banner telah berhasil disimpan."
                onClose={handleCloseModal}
            />
        </>
    );
};

export default EditBannerPage;
