import React from 'react';
import { ArrowUpRight } from 'lucide-react';

interface StatCardProps {
    title: string;
    value: string;
    change: string;
    icon: React.ReactNode;
}

const StatCard: React.FC<StatCardProps> = ({
    title,
    value,
    change,
    icon,
}) => {
    return (
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-600">{title}</span>
                <div className="text-blue-600">{icon}</div>
            </div>
            <div className="mt-4">
                <h3 className="text-3xl font-bold text-gray-900">{value}</h3>
                <div className="mt-1 flex items-center gap-1 text-sm text-green-600">
                    <ArrowUpRight size={16} />
                    <span>{change}</span>
                    <span className="ml-1 text-gray-500">vs bln lalu</span>
                </div>
            </div>
        </div>
    );
};

export default StatCard;