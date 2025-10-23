import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useBannerStore, type Banner } from '@/pages/admin/banners/stores/banner-store';
import { MoreVertical, Edit, Trash2, Timer } from 'lucide-react';

interface BannerCardProps {
    banner: Banner;
}

const BannerCard: React.FC<BannerCardProps> = ({ banner }) => {
    const navigate = useNavigate();
    const openDeleteModal = useBannerStore((state) => state.openDeleteModal);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);

    const handleEdit = () => {
        setIsDropdownOpen(false);
        navigate(`/admin/banners/edit/${banner.id}`);
    };

    const handleDelete = () => {
        setIsDropdownOpen(false);
        openDeleteModal(banner.id);
    };

    return (
        <div className="group relative rounded-xl border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-md">
            <div className="aspect-h-9 aspect-w-16 overflow-hidden rounded-t-xl">
                <img
                    src={banner.imageUrl}
                    alt={banner.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
            </div>

            <div className="p-4">
                <h3 className="text-lg font-semibold text-gray-900">{banner.title}</h3>
                <div className="mt-2 flex items-center text-sm text-gray-500">
                    <Timer size={16} className="mr-1.5" />
                    <span>{banner.duration} detik</span>
                </div>
            </div>

            <div className="absolute top-3 right-3">
                <button
                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                    className="rounded-full bg-white/70 p-1.5 text-gray-700 backdrop-blur-sm transition-colors hover:bg-gray-100"
                >
                    <MoreVertical size={20} />
                </button>

                {isDropdownOpen && (
                    <div
                        className="absolute right-0 z-10 mt-2 w-36 origin-top-right rounded-md bg-white py-1 shadow-lg ring-1 ring-black ring-opacity-5"
                        onMouseLeave={() => setIsDropdownOpen(false)}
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

export default BannerCard;
