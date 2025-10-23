import React, { useState } from 'react';
import DashboardLayout from '@/components/layout/dashboard-layout';
import { Mail, User, Lock } from 'lucide-react';

// Komponen Input yang Dapat Digunakan Kembali
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    icon: React.ReactNode;
}

const ProfileInput: React.FC<InputProps> = ({ icon, ...props }) => {
    return (
        <div className="relative">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                {icon}
            </div>
            <input
                {...props}
                className="w-full rounded-md border border-gray-300 py-2 pl-10 pr-3 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-blue-500 sm:text-sm"
            />
        </div>
    );
};

// Komponen Halaman Profil Utama
const ProfilePage: React.FC = () => {
    // State untuk form detail profil
    const [profile, setProfile] = useState({
        name: 'Admin User',
        email: 'admin@gmail.com',
    });
    const [isProfileLoading, setIsProfileLoading] = useState(false);

    // State untuk form password
    const [passwords, setPasswords] = useState({
        current: '',
        new: '',
        confirm: '',
    });
    const [isPasswordLoading, setIsPasswordLoading] = useState(false);
    const [passwordError, setPasswordError] = useState<string | null>(null);

    const handleProfileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setProfile((prev) => ({ ...prev, [name]: value }));
    };

    const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setPasswords((prev) => ({ ...prev, [name]: value }));
    };

    // Handler submit dummy untuk detail profil
    const handleProfileSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsProfileLoading(true);
        console.log('Updating profile...', profile);
        setTimeout(() => {
            setIsProfileLoading(false);
            alert('Profil berhasil diperbarui!'); // Ganti dengan notifikasi/toast
        }, 1000);
    };

    // Handler submit dummy untuk ganti password
    const handlePasswordSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setPasswordError(null);

        if (passwords.new !== passwords.confirm) {
            setPasswordError('Password baru dan konfirmasi tidak cocok.');
            return;
        }
        if (passwords.new.length < 8) {
            setPasswordError('Password baru minimal harus 8 karakter.');
            return;
        }

        setIsPasswordLoading(true);
        console.log('Changing password...');
        setTimeout(() => {
            setIsPasswordLoading(false);
            alert('Password berhasil diubah!'); // Ganti dengan notifikasi/toast
            setPasswords({ current: '', new: '', confirm: '' });
        }, 1500);
    };

    return (
        <DashboardLayout>
            <div className="flex flex-col gap-8">
                <h1 className="text-3xl font-bold tracking-tight text-gray-900">
                    Profil Saya
                </h1>

                {/* --- Card Detail Profil --- */}
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-4">
                    <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm lg:col-span-2">
                        <h2 className="text-xl font-semibold text-gray-900">
                            Detail Profil
                        </h2>
                        <p className="mt-1 text-sm text-gray-600">
                            Perbarui nama dan alamat email Anda.
                        </p>

                        <form
                            onSubmit={handleProfileSubmit}
                            className="mt-6 space-y-6"
                        >
                            {/* Nama Lengkap */}
                            <div>
                                <label
                                    htmlFor="name"
                                    className="mb-2 block text-sm font-medium text-gray-700"
                                >
                                    Nama Lengkap
                                </label>
                                <ProfileInput
                                    type="text"
                                    id="name"
                                    name="name"
                                    value={profile.name}
                                    onChange={handleProfileChange}
                                    required
                                    icon={
                                        <User
                                            className="h-5 w-5 text-gray-400"
                                            aria-hidden="true"
                                        />
                                    }
                                />
                            </div>

                            {/* Email */}
                            <div>
                                <label
                                    htmlFor="email"
                                    className="mb-2 block text-sm font-medium text-gray-700"
                                >
                                    Alamat Email
                                </label>
                                <ProfileInput
                                    type="email"
                                    id="email"
                                    name="email"
                                    value={profile.email}
                                    onChange={handleProfileChange}
                                    required
                                    icon={
                                        <Mail
                                            className="h-5 w-5 text-gray-400"
                                            aria-hidden="true"
                                        />
                                    }
                                />
                            </div>

                            {/* Tombol Simpan */}
                            <div className="flex justify-end">
                                <button
                                    type="submit"
                                    disabled={isProfileLoading}
                                    className="rounded-md border border-transparent bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    {isProfileLoading
                                        ? 'Menyimpan...'
                                        : 'Simpan Perubahan'}
                                </button>
                            </div>
                        </form>
                    </div>

                    {/* --- Card Ganti Password --- */}
                    <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm lg:col-span-2">
                        <h2 className="text-xl font-semibold text-gray-900">
                            Ganti Password
                        </h2>
                        <p className="mt-1 text-sm text-gray-600">
                            Pastikan Anda menggunakan password yang kuat.
                        </p>

                        <form
                            onSubmit={handlePasswordSubmit}
                            className="mt-6 space-y-6"
                        >
                            {/* Password Saat Ini */}
                            <div>
                                <label
                                    htmlFor="current"
                                    className="mb-2 block text-sm font-medium text-gray-700"
                                >
                                    Password Saat Ini
                                </label>
                                <ProfileInput
                                    type="password"
                                    id="current"
                                    name="current"
                                    value={passwords.current}
                                    onChange={handlePasswordChange}
                                    required
                                    icon={
                                        <Lock
                                            className="h-5 w-5 text-gray-400"
                                            aria-hidden="true"
                                        />
                                    }
                                />
                            </div>

                            {/* Password Baru */}
                            <div>
                                <label
                                    htmlFor="new"
                                    className="mb-2 block text-sm font-medium text-gray-700"
                                >
                                    Password Baru
                                </label>
                                <ProfileInput
                                    type="password"
                                    id="new"
                                    name="new"
                                    value={passwords.new}
                                    onChange={handlePasswordChange}
                                    required
                                    icon={
                                        <Lock
                                            className="h-5 w-5 text-gray-400"
                                            aria-hidden="true"
                                        />
                                    }
                                />
                            </div>

                            {/* Konfirmasi Password Baru */}
                            <div>
                                <label
                                    htmlFor="confirm"
                                    className="mb-2 block text-sm font-medium text-gray-700"
                                >
                                    Konfirmasi Password Baru
                                </label>
                                <ProfileInput
                                    type="password"
                                    id="confirm"
                                    name="confirm"
                                    value={passwords.confirm}
                                    onChange={handlePasswordChange}
                                    required
                                    icon={
                                        <Lock
                                            className="h-5 w-5 text-gray-400"
                                            aria-hidden="true"
                                        />
                                    }
                                />
                            </div>

                            {/* Tampilan Error Password */}
                            {passwordError && (
                                <div className="rounded-md border border-red-300 bg-red-50 p-3 text-center text-sm text-red-700">
                                    {passwordError}
                                </div>
                            )}

                            {/* Tombol Ganti Password */}
                            <div className="flex justify-end">
                                <button
                                    type="submit"
                                    disabled={isPasswordLoading}
                                    className="rounded-md border border-transparent bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    {isPasswordLoading
                                        ? 'Mengubah...'
                                        : 'Ganti Password'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
};

export default ProfilePage;