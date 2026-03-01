"use client";

import { motion } from "framer-motion";
import { Check, X, Award, Shield, Zap, Clock, Headphones } from "lucide-react";

export default function ComparisonTable() {
    const rows = [
        {
            feature: "Garansi Seumur Hidup",
            description: "Perlindungan jangka panjang untuk ketenangan pikiran Anda.",
            icon: Shield,
            oneToner: true,
            compA: "6 Bulan",
            compB: "1 Tahun"
        },
        {
            feature: "4X Quality Control",
            description: "Proses pengecekan ketat untuk menjamin kualitas terbaik.",
            icon: Award,
            oneToner: "4X",
            compA: "2X",
            compB: "1X"
        },
        {
            feature: "Same Day Delivery",
            description: "Pengiriman cepat di hari yang sama untuk kebutuhan mendesak.",
            icon: Zap,
            oneToner: true,
            compA: "4–5 Hari",
            compB: "3–4 Hari"
        },
        {
            feature: "Service On-Site",
            description: "Teknisi handal datang langsung ke lokasi Anda.",
            icon: Clock,
            oneToner: true,
            compA: false,
            compB: false
        },
        {
            feature: "24/7 Customer Support",
            description: "Dukungan pelanggan responsif kapan pun Anda butuhkan.",
            icon: Headphones,
            oneToner: "24/7",
            compA: "Jam Kerja",
            compB: "Jam Kerja"
        },
    ];

    return (
        <motion.div
            className="max-w-6xl mx-auto px-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
        >
            <div className="bg-white/80 backdrop-blur-xl rounded-[24px] md:rounded-[32px] shadow-[0_20px_50px_rgba(0,0,0,0.06)] border border-white/20 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full min-w-[850px] border-collapse">
                        <thead>
                            <tr className="border-b border-gray-100">
                                <th className="p-4 md:p-6 text-left w-1/3">
                                    <span className="text-xs md:text-sm uppercase tracking-wider text-black font-bold opacity-60">Layanan & Garansi</span>
                                </th>
                                <th className="p-0 w-1/4 relative">
                                    <div className="bg-gradient-to-r from-[#76BA1B] to-[#5a8f15] py-5 px-4 md:px-6 text-white text-center relative overflow-hidden">
                                        <div className="absolute top-0 right-0 p-1 scale-110 opacity-10 rotate-12">
                                            <Award size={60} />
                                        </div>
                                        <span className="block text-[10px] uppercase tracking-[0.2em] font-black mb-0.5 text-[#dcfce7]/80">Terbaik</span>
                                        <h3 className="text-lg md:text-xl font-black tracking-tight">One Toner</h3>
                                    </div>
                                </th>
                                <th className="p-4 md:p-6 text-center w-1/5">
                                    <span className="block text-[10px] uppercase tracking-widest text-black font-bold mb-0.5 opacity-50">Brand</span>
                                    <h3 className="text-sm md:text-base font-bold text-black opacity-80">Kompetitor A</h3>
                                </th>
                                <th className="p-4 md:p-6 text-center w-1/5">
                                    <span className="block text-[10px] uppercase tracking-widest text-black font-bold mb-0.5 opacity-50">Brand</span>
                                    <h3 className="text-sm md:text-base font-bold text-black opacity-80">Kompetitor B</h3>
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {rows.map((row, i) => (
                                <motion.tr
                                    key={i}
                                    className="group border-b border-gray-50 last:border-0 hover:bg-gray-50/30 transition-all duration-300"
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.05 }}
                                >
                                    <td className="p-4 md:p-5 pl-8 md:pl-10">
                                        <div className="flex items-center gap-3">
                                            <div className="p-1.5 rounded-lg bg-gray-50 text-[#76BA1B] group-hover:bg-[#76BA1B] group-hover:text-white transition-colors duration-300">
                                                <row.icon size={16} />
                                            </div>
                                            <h4 className="font-bold text-gray-800 text-sm md:text-base">{row.feature}</h4>
                                        </div>
                                    </td>

                                    {/* OneToner Column Highlight */}
                                    <td className="p-0 relative group/col">
                                        <div className="absolute inset-y-0 left-0 right-0 bg-[#76BA1B]/[0.02] border-x border-[#76BA1B]/10 z-0" />
                                        <div className="relative z-10 p-4 md:p-5 flex flex-col justify-center items-center h-full text-center">
                                            {row.oneToner === true ? (
                                                <motion.div
                                                    whileHover={{ scale: 1.1 }}
                                                    className="w-7 h-7 md:w-8 md:h-8 rounded-lg md:rounded-xl bg-gradient-to-br from-[#8bed21] to-[#76BA1B] flex items-center justify-center text-white shadow-[0_5px_15px_-5px_rgba(118,186,27,0.4)]"
                                                >
                                                    <Check size={16} strokeWidth={3} />
                                                </motion.div>
                                            ) : typeof row.oneToner === "string" ? (
                                                <span className="font-black text-[#76BA1B] text-base md:text-lg tracking-tighter">{row.oneToner}</span>
                                            ) : null}
                                        </div>
                                    </td>

                                    <td className="p-4 md:p-5 text-center relative">
                                        <div className="flex justify-center items-center h-full">
                                            {row.compA === false ? (
                                                <div className="w-6 h-6 rounded-full bg-red-50 flex items-center justify-center text-red-300">
                                                    <X size={14} />
                                                </div>
                                            ) : (
                                                <span className="text-gray-400 font-bold text-xs md:text-sm tracking-tight">{row.compA}</span>
                                            )}
                                        </div>
                                    </td>
                                    <td className="p-4 md:p-5 text-center relative">
                                        <div className="flex justify-center items-center h-full">
                                            {row.compB === false ? (
                                                <div className="w-6 h-6 rounded-full bg-red-50 flex items-center justify-center text-red-300">
                                                    <X size={14} />
                                                </div>
                                            ) : (
                                                <span className="text-gray-400 font-bold text-xs md:text-sm tracking-tight">{row.compB}</span>
                                            )}
                                        </div>
                                    </td>
                                </motion.tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Footer Note */}
                <div className="bg-gray-50/50 p-3 md:p-4 border-t border-gray-100 text-center">
                    <p className="text-[8px] md:text-[9px] uppercase tracking-[0.2em] font-black text-gray-400">
                        Data berdasarkan standar industri & pengujian internal per Q1 2024
                    </p>
                </div>
            </div>
        </motion.div>
    );
}

