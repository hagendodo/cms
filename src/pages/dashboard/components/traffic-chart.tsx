import React, { useState } from 'react';
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    Legend,
} from 'recharts';
// Impor utilitas kustom Anda
import {
    manualFormat,
    manualSubDays,
    manualEachDayOfInterval,
    manualParseISO,
} from '@/lib/date-utils'; // <-- GANTI DI SINI

// --- Data Mock ---
// Fungsi untuk menghasilkan data dummy
const generateData = (startDate: Date, endDate: Date) => {
    // Gunakan manualEachDayOfInterval
    const days = manualEachDayOfInterval({ start: startDate, end: endDate });
    return days.map((day) => ({
        // Gunakan manualFormat
        date: manualFormat(day, 'MMM dd'),
        pageViews: Math.floor(Math.random() * 2000) + 1000,
        visitors: Math.floor(Math.random() * 800) + 300,
    }));
};
// --- Akhir Data Mock ---

type FilterType = 'today' | '7days' | '30days' | 'custom';

const TrafficChart: React.FC = () => {
    const [activeFilter, setActiveFilter] =
        useState<FilterType>('30days');
    const [dateRange, setDateRange] = useState<{
        start: Date;
        end: Date;
    }>({
        // Gunakan manualSubDays
        start: manualSubDays(new Date(), 29), // Default 30 hari
        end: new Date(),
    });

    const handleFilterChange = (filter: FilterType) => {
        setActiveFilter(filter);
        const end = new Date();
        let start;

        if (filter === 'today') {
            start = new Date();
        } else if (filter === '7days') {
            // Gunakan manualSubDays
            start = manualSubDays(end, 6);
        } else {
            // 30days
            // Gunakan manualSubDays
            start = manualSubDays(end, 29);
        }
        setDateRange({ start, end });
    };

    const handleDateChange = (
        e: React.ChangeEvent<HTMLInputElement>,
        type: 'start' | 'end'
    ) => {
        setActiveFilter('custom');
        // Gunakan manualParseISO
        const newDate = manualParseISO(e.target.value);
        setDateRange((prev) => ({
            ...prev,
            [type]: newDate,
        }));
    };

    // Hasilkan data berdasarkan rentang tanggal yang dipilih
    const chartData = generateData(dateRange.start, dateRange.end);

    const FilterButton: React.FC<{ filter: FilterType; label: string }> =
        ({ filter, label }) => (
            <button
                onClick={() => handleFilterChange(filter)}
                className={`rounded-md px-3 py-1.5 text-sm font-medium ${activeFilter === filter
                        ? 'bg-blue-600 text-white'
                        : 'bg-white text-gray-700 hover:bg-gray-50'
                    }`}
            >
                {label}
            </button>
        );

    return (
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            {/* Header Chart dan Filter */}
            <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
                <div>
                    <h3 className="text-xl font-semibold text-gray-900">
                        Traffic Website
                    </h3>
                    <p className="text-sm text-gray-600">
                        Page views dan pengunjung unik.
                    </p>
                </div>

                {/* Filter */}
                <div className="flex flex-wrap items-center gap-2 rounded-lg bg-gray-100 p-1.5">
                    <FilterButton filter="today" label="Hari Ini" />
                    <FilterButton filter="7days" label="7 Hari" />
                    <FilterButton filter="30days" label="30 Hari" />
                </div>
            </div>

            {/* Filter Rentang Kustom */}
            <div className="mt-4 flex flex-col gap-4 md:flex-row">
                <div>
                    <label
                        htmlFor="start-date"
                        className="mb-1 block text-xs font-medium text-gray-600"
                    >
                        Mulai
                    </label>
                    <input
                        type="date"
                        id="start-date"
                        // Gunakan manualFormat
                        value={manualFormat(dateRange.start, 'yyyy-MM-dd')}
                        onChange={(e) => handleDateChange(e, 'start')}
                        className="rounded-md border-gray-300 text-sm shadow-sm focus:border-blue-500 focus:ring-blue-500"
                    />
                </div>
                <div>
                    <label
                        htmlFor="end-date"
                        className="mb-1 block text-xs font-medium text-gray-600"
                    >
                        Selesai
                    </label>
                    <input
                        type="date"
                        id="end-date"
                        // Gunakan manualFormat
                        value={manualFormat(dateRange.end, 'yyyy-MM-dd')}
                        onChange={(e) => handleDateChange(e, 'end')}
                        className="rounded-md border-gray-300 text-sm shadow-sm focus:border-blue-500 focus:ring-blue-500"
                    />
                </div>
            </div>

            {/* Chart */}
            <div className="mt-8 h-80 w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart
                        data={chartData}
                        margin={{ top: 5, right: 20, left: -20, bottom: 5 }}
                    >
                        <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                        <XAxis dataKey="date" fontSize={12} tickLine={false} />
                        <YAxis fontSize={12} tickLine={false} />
                        <Tooltip
                            contentStyle={{
                                backgroundColor: '#fff',
                                borderRadius: '8px',
                                border: '1px solid #e0e0e0',
                                boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
                            }}
                        />
                        <Legend />
                        <Line
                            type="monotone"
                            dataKey="pageViews"
                            stroke="#3b82f6" // biru
                            strokeWidth={2}
                            dot={false}
                        />
                        <Line
                            type="monotone"
                            dataKey="visitors"
                            stroke="#10b981" // hijau
                            strokeWidth={2}
                            dot={false}
                        />
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default TrafficChart;