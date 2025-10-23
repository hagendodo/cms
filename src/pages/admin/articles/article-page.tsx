import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useArticleStore } from '@/pages/admin/articles/stores/article-store';
import DashboardLayout from '@/components/layout/dashboard-layout';
import ArticleCard from '@/pages/admin/articles/components/article-card';
import DeleteModal from '@/pages/admin/articles/components/delete-modal';
import { Plus, Loader2 } from 'lucide-react';

const ArticlePage: React.FC = () => {
    const navigate = useNavigate();
    const { articles, isLoading, fetchArticles } = useArticleStore();

    // Ambil data saat komponen dimuat
    useEffect(() => {
        fetchArticles();
    }, [fetchArticles]);

    return (
        <DashboardLayout>
            <div className="flex flex-col gap-6">
                {/* Header Halaman */}
                <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight text-gray-900">
                            Artikel
                        </h1>
                        <p className="mt-1 text-gray-600">
                            Kelola semua artikel di platform Anda.
                        </p>
                    </div>
                    <button
                        onClick={() => navigate('/admin/articles/create')}
                        className="flex items-center gap-2 rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700"
                    >
                        <Plus size={18} />
                        <span>Tambah Artikel</span>
                    </button>
                </div>

                {/* Konten Halaman (Grid) */}
                {isLoading && articles.length === 0 ? (
                    // Tampilan Loading Awal
                    <div className="flex h-64 w-full items-center justify-center rounded-lg border border-dashed border-gray-300">
                        <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
                    </div>
                ) : (
                    // Grid Artikel
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                        {articles.map((article) => (
                            <ArticleCard key={article.id} article={article} />
                        ))}
                    </div>
                )}
            </div>

            {/* Modal konfirmasi hapus (dikontrol oleh store) */}
            <DeleteModal />
        </DashboardLayout>
    );
};

export default ArticlePage;
