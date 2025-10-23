import React, { useState, useEffect } from 'react';
import { CheckCircle, X } from 'lucide-react';

interface ArticleSuccessModalProps {
    /**
     * Mengontrol apakah modal terlihat
     */
    isOpen: boolean;
    /**
     * Judul modal, cth: "Artikel Ditambahkan"
     */
    title: string;
    /**
     * Pesan di dalam modal
     */
    message: string;
    /**
     * Fungsi yang dipanggil saat tombol "OK" diklik atau modal ditutup
     */
    onClose: () => void;
}

const ArticleSuccessModal: React.FC<ArticleSuccessModalProps> = ({
    isOpen,
    title,
    message,
    onClose,
}) => {
    // State untuk hitungan mundur visual
    const [countdown, setCountdown] = useState(5);

    // --- Logika Timer ---
    useEffect(() => {
        // Hanya jalankan timer jika modal terbuka
        if (isOpen) {
            // 1. Setel ulang hitungan mundur visual
            setCountdown(5);

            // 2. Timer untuk penutupan/navigasi otomatis
            const autoCloseTimer = setTimeout(() => {
                onClose(); // Panggil fungsi onClose setelah 5 detik
            }, 5000); // 5000 ms = 5 detik

            // 3. Timer untuk memperbarui tampilan hitungan mundur
            const intervalId = setInterval(() => {
                setCountdown((prev) => (prev > 0 ? prev - 1 : 0));
            }, 1000); // Setiap 1 detik

            // 4. Fungsi cleanup
            // Ini akan berjalan jika modal ditutup secara manual (onClose dipanggil)
            // atau jika komponen di-unmount
            return () => {
                clearTimeout(autoCloseTimer);
                clearInterval(intervalId);
            };
        }
    }, [isOpen, onClose]); // Bergantung pada isOpen dan onClose
    // --- Akhir Logika Timer ---

    if (!isOpen) {
        return null;
    }

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60"
            aria-labelledby="modal-title"
            role="dialog"
            aria-modal="true"
        >
            {/* Panel Modal */}
            <div className="w-full max-w-sm transform rounded-lg bg-white p-6 text-left shadow-xl transition-all">
                <div className="flex items-start justify-between">
                    <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-green-100 sm:mx-0 sm:h-10 sm:w-10">
                        <CheckCircle
                            className="h-6 w-6 text-green-600"
                            aria-hidden="true"
                        />
                    </div>
                    <button
                        onClick={onClose}
                        className="rounded-md text-gray-400 hover:text-gray-500"
                    >
                        <X size={24} />
                    </button>
                </div>

                <div className="mt-4">
                    <h3
                        className="text-lg font-semibold leading-6 text-gray-900"
                        id="modal-title"
                    >
                        {title}
                    </h3>
                    <p className="mt-2 text-sm text-gray-600">{message}</p>
                </div>

                <div className="mt-6">
                    <button
                        onClick={onClose}
                        type="button"
                        className="w-full justify-center rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                    >
                        OK
                    </button>
                    {/* Tampilan hitungan mundur */}
                    <p className="mt-3 text-center text-xs text-gray-500">
                        Menutup otomatis dalam {countdown} detik...
                    </p>
                </div>
            </div>
        </div>
    );
};

export default ArticleSuccessModal;
