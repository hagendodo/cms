import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useTagStore } from '@/pages/admin/tags/stores/tag-store';
import DashboardLayout from '@/components/layout/dashboard-layout';
import TagSuccessModal from '@/pages/admin/tags/components/tag-success-modal';
import { ArrowLeft, Loader2 } from 'lucide-react';

const EditTagPage: React.FC = () => {
    const navigate = useNavigate();
    const { id } = useParams<{ id: string }>();
    const { isLoading, updateTag, tags, fetchTags } = useTagStore();

    const [tag, setTag] = useState('');
    const [isDataLoading, setIsDataLoading] = useState(true);
    const [isSuccessOpen, setIsSuccessOpen] = useState(false);

    useEffect(() => {
        const loadTag = async () => {
            if (tags.length === 0) {
                await fetchTags();
            }
            const existingTag = tags.find((t) => t.id === id);

            if (existingTag) {
                setTag(existingTag.tag);
                setIsDataLoading(false);
            } else {
                alert('Tag tidak ditemukan!');
                navigate('/admin/tags');
            }
        };

        loadTag();
    }, [id, tags, fetchTags, navigate]);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!id) return;

        await updateTag({ id, tag });
        setIsSuccessOpen(true);
    };

    const handleCloseModal = () => {
        setIsSuccessOpen(false);
        navigate('/admin/tags');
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
                            Edit Tag
                        </h1>
                    </div>

                    <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label
                                    htmlFor="tag"
                                    className="mb-2 block text-sm font-medium text-gray-700"
                                >
                                    Nama Tag
                                </label>
                                <input
                                    type="text"
                                    id="tag"
                                    value={tag}
                                    onChange={(e) => setTag(e.target.value)}
                                    required
                                    className="w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                                />
                            </div>

                            <div className="flex justify-end gap-3 border-t pt-6">
                                <button
                                    type="button"
                                    onClick={() => navigate('/admin/tags')}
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

            <TagSuccessModal
                isOpen={isSuccessOpen}
                title="Tag Diperbarui"
                message="Perubahan pada tag telah berhasil disimpan."
                onClose={handleCloseModal}
            />
        </>
    );
};

export default EditTagPage;
