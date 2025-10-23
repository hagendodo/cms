import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle } from 'lucide-react'; // Menggunakan ikon untuk tampilan

interface SuccessModalProps {
    /**
     * Mengontrol apakah modal terlihat atau tidak
     */
    isOpen: boolean;
}

const SuccessModal: React.FC<SuccessModalProps> = ({ isOpen }) => {
    const navigate = useNavigate();
    // State untuk hitung mundur
    const [countdown, setCountdown] = useState(4);

    useEffect(() => {
        if (isOpen) {
            // Setel ulang hitungan mundur setiap kali modal dibuka
            setCountdown(4);

            // Timer untuk hitung mundur (hanya untuk tampilan)
            const intervalId = setInterval(() => {
                setCountdown((prev) => {
                    if (prev <= 1) {
                        clearInterval(intervalId);
                        return 0;
                    }
                    return prev - 1;
                });
            }, 1000);

            // Timer untuk pengalihan otomatis
            const redirectTimer = setTimeout(() => {
                navigate('/dashboard', { replace: true });
            }, 4000); // 4 detik

            // Fungsi cleanup untuk membersihkan timer jika komponen unmount
            return () => {
                clearInterval(intervalId);
                clearTimeout(redirectTimer);
            };
        }
    }, [isOpen, navigate]);

    // Jangan render apapun jika modal tidak terbuka
    if (!isOpen) {
        return null;
    }

    // Fungsi untuk mengalihkan secara manual (jika pengguna mengklik tombol)
    const handleRedirectNow = () => {
        navigate('/dashboard', { replace: true });
    };

    return (
        // Latar belakang modal (backdrop)
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60 transition-opacity"
            aria-labelledby="modal-title"
            role="dialog"
            aria-modal="true"
        >
            {/* Panel Modal */}
            <div className="w-full max-w-sm transform rounded-lg bg-white p-6 text-center shadow-xl transition-all">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-green-100">
                    <CheckCircle className="h-6 w-6 text-green-600" />
                </div>
                <h3
                    className="mt-4 text-lg font-semibold leading-6 text-gray-900"
                    id="modal-title"
                >
                    Login Berhasil!
                </h3>
                <p className="mt-2 text-sm text-gray-600">
                    Selamat datang kembali! Anda akan diarahkan ke dashboard.
                </p>
                <div className="mt-6">
                    <button
                        onClick={handleRedirectNow}
                        type="button"
                        className="w-full rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                    >
                        Lanjut ke Dashboard
                    </button>
                    <p className="mt-3 text-xs text-gray-500">
                        Mengalihkan otomatis dalam {countdown} detik...
                    </p>
                </div>
            </div>
        </div>
    );
};

export default SuccessModal;