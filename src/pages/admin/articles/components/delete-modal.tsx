import React from 'react';
import { useArticleStore } from '@/pages/admin/articles/stores/article-store';
import { AlertTriangle, X } from 'lucide-react';

const DeleteModal: React.FC = () => {
    const { isDeleteModalOpen, isLoading, closeDeleteModal, deleteArticle } =
        useArticleStore();

    if (!isDeleteModalOpen) {
        return null;
    }

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60"
            aria-labelledby="modal-title"
            role="dialog"
            aria-modal="true"
        >
            <div className="w-full max-w-md transform rounded-lg bg-white p-6 shadow-xl transition-all">
                <div className="flex items-start justify-between">
                    <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-red-100 sm:mx-0 sm:h-10 sm:w-10">
                        <AlertTriangle
                            className="h-6 w-6 text-red-600"
                            aria-hidden="true"
                        />
                    </div>
                    <button
                        onClick={closeDeleteModal}
                        disabled={isLoading}
                        className="rounded-md text-gray-400 hover:text-gray-500"
                    >
                        <X size={24} />
                    </button>
                </div>

                <div className="mt-4 text-left">
                    <h3
                        className="text-lg font-semibold leading-6 text-gray-900"
                        id="modal-title"
                    >
                        Hapus Artikel
                    </h3>
                    <p className="mt-2 text-sm text-gray-600">
                        Apakah Anda yakin ingin menghapus artikel ini? Tindakan ini tidak
                        dapat dibatalkan.
                    </p>
                </div>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row-reverse">
                    <button
                        type="button"
                        onClick={deleteArticle}
                        disabled={isLoading}
                        className="inline-flex w-full justify-center rounded-md bg-red-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
                    >
                        {isLoading ? 'Menghapus...' : 'Ya, Hapus'}
                    </button>
                    <button
                        type="button"
                        onClick={closeDeleteModal}
                        disabled={isLoading}
                        className="inline-flex w-full justify-center rounded-md bg-white px-4 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50 disabled:cursor-not-allowed sm:w-auto"
                    >
                        Batal
                    </button>
                </div>
            </div>
        </div>
    );
};

export default DeleteModal;
