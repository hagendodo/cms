import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useArticleStore, type Article } from '@/pages/admin/articles/stores/article-store';
import { MoreVertical, Edit, Trash2 } from 'lucide-react';

interface ArticleCardProps {
    article: Article;
}

const ArticleCard: React.FC<ArticleCardProps> = ({ article }) => {
    const navigate = useNavigate();
    const openDeleteModal = useArticleStore((state) => state.openDeleteModal);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);

    const handleEdit = () => {
        setIsDropdownOpen(false);
        navigate(`/admin/articles/edit/${article.id}`);
    };

    const handleDelete = () => {
        setIsDropdownOpen(false);
        openDeleteModal(article.id);
    };

    return (
        <div className="group relative rounded-xl border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-md">
            {/* Gambar */}
            <div className="aspect-h-9 aspect-w-16 overflow-hidden rounded-t-xl">
                <img
                    src={article.imageUrl}
                    alt={article.name}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
            </div>

            {/* Konten */}
            <div className="p-4">
                <h3 className="text-lg font-semibold text-gray-900">{article.name}</h3>
                <p className="mt-1 line-clamp-2 text-sm text-gray-600">
                    {article.description}
                </p>
            </div>

            {/* Tombol Dropdown (3 titik) */}
            <div className="absolute top-3 right-3">
                <button
                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                    className="rounded-full bg-white/70 p-1.5 text-gray-700 backdrop-blur-sm transition-colors hover:bg-gray-100"
                >
                    <MoreVertical size={20} />
                </button>

                {/* Menu Dropdown */}
                {isDropdownOpen && (
                    <div
                        className="absolute right-0 z-10 mt-2 w-36 origin-top-right rounded-md bg-white py-1 shadow-lg ring-1 ring-black ring-opacity-5"
                        onMouseLeave={() => setIsDropdownOpen(false)} // Tutup saat mouse keluar
                    >
                        <button
                            onClick={handleEdit}
                            className="flex w-full items-center gap-3 px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-100"
                        >
                            <Edit size={16} />
                            <span>Edit</span>
                        </button>
                        <button
                            onClick={handleDelete}
                            className="flex w-full items-center gap-3 px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50"
                        >
                            <Trash2 size={16} />
                            <span>Hapus</span>
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ArticleCard;
