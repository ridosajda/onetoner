"use client";

import { motion } from "framer-motion";
import { CheckCircle, Shield, Zap, Settings, Truck, PenTool, Check, Users } from "lucide-react";

export default function FeatureCards() {
    const cards = [
        {
            title: "Standar Kualitas",
            theme: "green",
            icon: <CheckCircle size={32} strokeWidth={2.5} />,
            content: (
                <ul className="space-y-4">
                    {[
                        "ISO 9001:2015 Quality Management",
                        "ISO 14001:2015 Environmental Management",
                        "STMC (REACH) Compliance",
                        "RoHS Directive Compliance",
                        "Page Yield Testing Standard",
                    ].map((item, i) => (
                        <li key={i} className="flex items-start gap-4">
                            <div className="shrink-0 w-6 h-6 rounded-full border-2 border-[#4ADE80] flex items-center justify-center text-[#16A34A]">
                                <Check size={14} strokeWidth={4} />
                            </div>
                            <span className="text-gray-600 font-medium text-[15px] leading-snug">{item}</span>
                        </li>
                    ))}
                </ul>
            )
        },
        {
            title: "Jaminan Kualitas",
            theme: "blue",
            icon: <Shield size={32} strokeWidth={2.5} />,
            content: (
                <ul className="space-y-5">
                    {[
                        { icon: Shield, title: "Garansi Seumur Hidup", desc: "Garansi penuh selama masa pakai cartridge" },
                        { icon: Zap, title: "Performa Optimal", desc: "Hasil cetak tajam dan konsisten" },
                        { icon: Users, title: "Support 24/7", desc: "Dukungan teknis kapan saja dibutuhkan" }, // Using Users for Support
                        { icon: Settings, title: "Easy Installation", desc: "Mudah dipasang tanpa tools khusus" },
                    ].map((item, i) => (
                        <li key={i} className="flex gap-4">
                            <item.icon className="text-blue-600 shrink-0 mt-1" size={24} />
                            <div>
                                <p className="font-bold text-gray-900 text-[15px] leading-tight">{item.title}</p>
                                <p className="text-gray-500 text-sm leading-tight mt-1">{item.desc}</p>
                            </div>
                        </li>
                    ))}
                </ul>
            )
        },
        {
            title: "Benefit Bersama Kami",
            theme: "green",
            icon: <CheckCircle size={32} strokeWidth={2.5} />,
            content: (
                <div className="grid grid-cols-2 gap-x-4 gap-y-5">
                    {[
                        "Harga Kompetitif", "Produk Original",
                        "Garansi 3 Tahun", "Warna Nyata",
                        "Pengiriman Cepat", "Daftar Kemitraan",
                        "Service On-Site", "Kerjasama Brand",
                        "Layanan 24/7", "10+ Tahun Bersama"
                    ].map((item, i) => (
                        <div key={i} className="flex items-start gap-3">
                            <div className="shrink-0 w-5 h-5 rounded-full border-2 border-[#4ADE80] flex items-center justify-center text-[#16A34A] mt-0.5">
                                <Check size={12} strokeWidth={4} />
                            </div>
                            <span className="text-gray-600 font-medium text-[14px] leading-snug">{item}</span>
                        </div>
                    ))}
                </div>
            )
        }
    ];

    return (
        <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {cards.map((card, idx) => {
                const isBlue = card.theme === "blue";
                const borderColor = isBlue ? "group-hover:border-blue-300" : "group-hover:border-green-300";
                const iconColor = isBlue ? "text-blue-600 bg-blue-50 border-blue-200" : "text-[#16A34A] bg-green-50 border-green-200";

                return (
                    <motion.div
                        key={idx}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{
                            delay: idx * 0.1,
                            duration: 0.6,
                            ease: "easeOut"
                        }}
                        whileHover={{
                            y: -12,
                            transition: { duration: 0.3, ease: "easeOut" }
                        }}
                        className={`
                bg-white p-8 rounded-[32px] 
                shadow-[0_4px_20px_-5px_rgba(0,0,0,0.05)] 
                border-2 border-transparent ${borderColor}
                relative overflow-hidden group
              `}
                    >
                        {/* Border Animation Gradient */}
                        <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-[32px] p-[2px] bg-gradient-to-br ${isBlue ? 'from-blue-400 via-transparent to-purple-400' : 'from-green-400 via-transparent to-yellow-400'} -z-10`} />

                        {/* Content Bg */}
                        <div className="absolute inset-[2px] bg-white rounded-[30px] -z-10" />

                        <div className="relative z-10">
                            <div className="flex items-center gap-4 mb-8">
                                <div className={`w-12 h-12 rounded-full border-2 flex items-center justify-center ${iconColor}`}>
                                    {card.icon}
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 leading-tight">{card.title}</h3>
                            </div>

                            {card.content}
                        </div>
                    </motion.div>
                );
            })}
        </div>
    );
}
