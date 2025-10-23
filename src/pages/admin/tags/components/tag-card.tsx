import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTagStore, type Tag } from '@/pages/admin/tags/stores/tag-store';
import { MoreVertical, Edit, Trash2 } from 'lucide-react';

interface TagCardProps {
    tag: Tag;
}

const TagCard: React.FC<TagCardProps> = ({ tag }) => {
    const navigate = useNavigate();
    const openDeleteModal = useTagStore((state) => state.openDeleteModal);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);

    const handleEdit = () => {
        setIsDropdownOpen(false);
        navigate(`/admin/tags/edit/${tag.id}`);
    };

    const handleDelete = () => {
        setIsDropdownOpen(false);
        openDeleteModal(tag.id);
    };

    return (
        <div className="group relative flex items-center justify-between rounded-xl border border-gray-200 bg-white p-4 shadow-sm transition-shadow hover:shadow-md">
            <span className="font-medium text-gray-800">{tag.tag}</span>

            <div className="relative">
                <button
                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                    className="rounded-full p-1.5 text-gray-500 transition-colors hover:bg-gray-100"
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

export default TagCard;
