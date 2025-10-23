import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTagStore } from '@/pages/admin/tags/stores/tag-store';
import DashboardLayout from '@/components/layout/dashboard-layout';
import TagCard from '@/pages/admin/tags/components/tag-card';
import DeleteModal from '@/pages/admin/tags/components/delete-modal';
import { Plus, Loader2 } from 'lucide-react';

const TagPage: React.FC = () => {
    const navigate = useNavigate();
    const { tags, isLoading, fetchTags } = useTagStore();

    useEffect(() => {
        fetchTags();
    }, [fetchTags]);

    return (
        <DashboardLayout>
            <div className="flex flex-col gap-6">
                <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight text-gray-900">
                            Tag
                        </h1>
                        <p className="mt-1 text-gray-600">
                            Kelola semua tag di platform Anda.
                        </p>
                    </div>
                    <button
                        onClick={() => navigate('/admin/tags/create')}
                        className="flex items-center gap-2 rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700"
                    >
                        <Plus size={18} />
                        <span>Tambah Tag</span>
                    </button>
                </div>

                {isLoading && tags.length === 0 ? (
                    <div className="flex h-64 w-full items-center justify-center rounded-lg border border-dashed border-gray-300">
                        <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                        {tags.map((tag) => (
                            <TagCard key={tag.id} tag={tag} />
                        ))}
                    </div>
                )}
            </div>

            <DeleteModal />
        </DashboardLayout>
    );
};

export default TagPage;
