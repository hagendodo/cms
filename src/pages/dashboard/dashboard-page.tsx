import React from 'react';
import DashboardLayout from '@/components/layout/dashboard-layout';
import StatCard from '@/pages/dashboard/components/stat-card';
import TrafficChart from '@/pages/dashboard/components/traffic-chart';
import { Users, DollarSign, Activity, CreditCard } from 'lucide-react';

const DashboardPage: React.FC = () => {
    return (
        <DashboardLayout>
            <div className="flex flex-col gap-6 md:gap-8">
                {/* Header Halaman */}
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-gray-900">
                        Selamat Datang, Admin!
                    </h1>
                    <p className="mt-1 text-gray-600">
                        Berikut adalah ringkasan aktivitas terbaru Anda.
                    </p>
                </div>

                {/* Grid Kartu Statistik */}
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
                    <StatCard
                        title="Total Revenue"
                        value="$45.231"
                        change="+20.1%"
                        icon={<DollarSign size={20} />}
                    />
                    <StatCard
                        title="Pengguna Baru"
                        value="1.204"
                        change="+12.5%"
                        icon={<Users size={20} />}
                    />
                    <StatCard
                        title="Penjualan Aktif"
                        value="351"
                        change="+5.2%"
                        icon={<CreditCard size={20} />}
                    />
                    <StatCard
                        title="Aktivitas"
                        value="5.678"
                        change="+2.1%"
                        icon={<Activity size={20} />}
                    />
                </div>

                {/* Area Chart */}
                <div className="w-full">
                    <TrafficChart />
                </div>

                {/* TODO: Tambahkan komponen lain di sini, misal "Pesanan Terbaru" */}
            </div>
        </DashboardLayout>
    );
};

export default DashboardPage;