import React, { useState } from 'react'; // Impor useState
import { useAuthStore } from '@/pages/auth/use-auth-store';
// useNavigate tidak lagi diperlukan di sini, sudah dipindah ke modal
import SuccessModal from '@/pages/auth/components/success-modal'; // 1. Impor modal baru

const LoginPage: React.FC = () => {
    // Ambil state dan actions dari Zustand store
    const {
        email,
        password,
        isLoading,
        error,
        setEmail,
        setPassword,
        setIsLoading,
        setError,
        setToken,
    } = useAuthStore();

    // 2. Tambahkan state lokal untuk mengontrol visibilitas modal
    const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);

    // --- Logika Login ---
    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        setError(null);
        setIsLoading(true);

        // Simulasi panggilan API
        setTimeout(() => {
            const MOCK_EMAIL = 'admin@gmail.com';
            const MOCK_PASSWORD = 'password';

            if (email === MOCK_EMAIL && password === MOCK_PASSWORD) {
                // Login berhasil
                const mockToken = 'mocked-jwt-token';
                console.log('Login successful!', { email });

                localStorage.setItem('authToken', mockToken);
                setToken(mockToken);

                setIsLoading(false);
                setPassword(''); // Kosongkan password

                // 3. Tampilkan modal sukses (gantikan alert dan navigate)
                setIsSuccessModalOpen(true);
            } else {
                // Login gagal
                setError('Email atau password salah. Silakan coba lagi.');
                setIsLoading(false);
            }
        }, 1000); // Simulasi 1 detik penundaan jaringan
    };
    // --- Akhir Logika ---

    return (
        // Gunakan React Fragment (<>) untuk membungkus halaman dan modal
        <>
            <div className="flex min-h-screen items-center justify-center bg-gray-100">
                <div className="w-full max-w-md rounded-lg bg-white p-8 shadow-md">
                    <h2 className="mb-6 text-center text-2xl font-bold text-gray-900">
                        Login ke Akun Anda
                    </h2>

                    <form onSubmit={handleSubmit}>
                        {/* Input Email */}
                        <div className="mb-4">
                            <label
                                htmlFor="email"
                                className="mb-2 block text-sm font-medium text-gray-700"
                            >
                                Alamat Email
                            </label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                className="w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-blue-500"
                                placeholder="anda@contoh.com"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                disabled={isLoading}
                            />
                        </div>

                        {/* Input Password */}
                        <div className="mb-6">
                            <div className="flex justify-between">
                                <label
                                    htmlFor="password"
                                    className="mb-2 block text-sm font-medium text-gray-700"
                                >
                                    Password
                                </label>
                                <a href="#" className="text-sm text-blue-600 hover:underline">
                                    Lupa password?
                                </a>
                            </div>
                            <input
                                type="password"
                                id="password"
                                name="password"
                                className="w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-blue-500"
                                placeholder="••••••••"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                disabled={isLoading}
                            />
                        </div>

                        {/* Tampilan Pesan Error (dari store) */}
                        {error && (
                            <div className="mb-4 rounded-md border border-red-300 bg-red-50 p-3 text-center text-sm text-red-700">
                                {error}
                            </div>
                        )}

                        {/* Tombol Submit */}
                        <div>
                            <button
                                type="submit"
                                className="flex w-full justify-center rounded-md border border-transparent bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                disabled={isLoading}
                            >
                                {isLoading ? 'Sedang masuk...' : 'Masuk'}
                            </button>
                        </div>
                    </form>

                    {/* Link ke Register */}
                    <p className="mt-6 text-center text-sm text-gray-600">
                        Belum punya akun?{' '}
                        <a
                            href="/register"
                            className="font-medium text-blue-600 hover:underline"
                        >
                            Daftar
                        </a>
                    </p>
                </div>
            </div>

            {/* 4. Render modal sukses (dikontrol oleh state) */}
            <SuccessModal isOpen={isSuccessModalOpen} />
        </>
    );
};

export default LoginPage;