"use client";

import { motion } from "framer-motion";

interface StatItem {
    value: string;
    label: string;
}

export default function StatsGrid() {
    const stats: StatItem[] = [
        { value: "10+", label: "Tahun Pengalaman" },
        { value: "10K+", label: "Pelanggan Puas" },
        { value: "10+", label: "Kerjasama Brand" },
        { value: "50+", label: "Produk One Toner" },
    ];

    return (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 w-full">
            {stats.map((stat, index) => (
                <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    whileHover={{ y: -5 }}
                    className="flex flex-col items-center justify-center p-6 bg-green-50/50 rounded-2xl border border-green-100 hover:bg-white hover:shadow-lg transition-all duration-300"
                >
                    <div className="text-4xl md:text-5xl font-black text-[#76BA1B] mb-2 font-sans tracking-tight">
                        {stat.value}
                    </div>
                    <div className="text-sm font-bold text-gray-700 uppercase tracking-wide text-center">
                        {stat.label}
                    </div>
                </motion.div>
            ))}
        </div>
    );
}
