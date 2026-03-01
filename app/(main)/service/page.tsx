"use client";

import React, { useState } from "react";
import {
    Wrench,
    Zap,
    Award,
    CheckCircle2,
    Clock,
    MapPin,
    MessageCircle,
    ShieldCheck,
    Settings,
    Hammer,
    Smartphone,
    Monitor,
    Shield,
    Check,
    Calendar,
    User,
    ChevronDown,
    Map
} from "lucide-react";
import { motion } from "framer-motion";
import ModernBackground from "@/components/ModernBackground";

const SERVICES = [
    {
        title: "General Service",
        price: "150.000",
        description: "Pembersihan menyeluruh, kalibrasi, dan maintenance rutin printer.",
        icon: <Settings className="w-8 h-8" />,
        features: [
            "Cleaning head & drum",
            "Kalibrasi warna",
            "Cek kondisi roller",
            "Test print kualitas",
            "Garansi 1 bulan"
        ],
        color: "blue",
    },
    {
        title: "Repair Service",
        price: "250.000",
        description: "Perbaikan kerusakan hardware, ganti spare part, dan troubleshooting menyeluruh.",
        icon: <Hammer className="w-8 h-8" />,
        features: [
            "Diagnosa lengkap",
            "Ganti sparepart rusak",
            "Perbaikan hardware",
            "Troubleshooting error",
            "Garansi 2 bulan"
        ],
        color: "green",
        featured: true
    },
    {
        title: "Premium Service",
        price: "400.000",
        description: "Servis lengkap dengan upgrade firmware dan optimasi performa maksimal.",
        icon: <Award className="w-8 h-8" />,
        features: [
            "Semua fitur Repair",
            "Upgrade firmware terbaru",
            "Optimasi performa",
            "Setup & Konfigurasi Ulang",
            "Garansi 3 bulan"
        ],
        color: "purple",
    }
];

const WHAT_WE_DO = [
    {
        title: "Layanan On-Site",
        desc: "Teknisi datang langsung ke rumah atau kantor Anda dengan peralatan lengkap.",
        image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=2070&auto=format&fit=crop"
    },
    {
        title: "Semua Brand",
        desc: "HP, Canon, Epson, Brother, Samsung, Fuji Xerox, dan brand lainnya.",
        image: "https://images.unsplash.com/photo-1563333333-e1808061989f?q=80&w=2070&auto=format&fit=crop"
    },
    {
        title: "Garansi 3 Bulan",
        desc: "Garansi resmi setiap perbaikan. Masalah berulang ditangani tanpa biaya tambahan.",
        image: "https://images.unsplash.com/photo-1454165833767-13309a63378b?q=80&w=2070&auto=format&fit=crop"
    },
    {
        title: "Diagnosa Gratis",
        desc: "Tidak ada biaya diagnosa. Anda hanya bayar jika setuju dengan estimasi perbaikan.",
        image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=2070&auto=format&fit=crop"
    }
];

export default function ServicePage() {
    return (
        <div className="min-h-screen bg-[#FAFCF8] font-sans text-slate-900 relative overflow-x-hidden">
            {/* Standard Modern Background - Full Page */}
            <div className="absolute inset-0 z-0 pointer-events-none">
                <ModernBackground />
            </div>

            {/* Hero Section */}
            <section className="relative pt-32 pb-20 px-6 md:px-12 max-w-7xl mx-auto z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <span className="inline-block text-[#365E0D]/80 text-xl font-medium tracking-tight mb-4">
                            Service Printer Profesional · Jabodetabek
                        </span>
                        <h1 className="text-6xl md:text-[84px] font-black mb-6 leading-[1] tracking-tight text-slate-900">
                            Printer Rusak? <br />
                            <span className="text-[#365E0D]">Kami Datang</span> <br />
                            <span className="text-[#365E0D]">ke Lokasi Anda</span>
                        </h1>
                        <p className="text-[#365E0D] text-lg font-bold mb-12 max-w-xl leading-relaxed">
                            Teknisi Bersertifikat, Spare Part Original, Garansi 3 Bulan
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <button className="px-10 py-5 bg-[#365E0D] text-white rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-[#2d4d0b] transition-all shadow-xl shadow-[#365E0D]/10">
                                Booking Sekarang
                            </button>
                            <button className="px-10 py-5 bg-[#8ED64D] text-white rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-[#7bc23e] transition-all shadow-xl shadow-[#8ED64D]/10">
                                Konsultasi Printer
                            </button>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="flex flex-col gap-4"
                    >
                        {[
                            { label: "Printer diperbaiki", value: "1.200+", color: "text-slate-900" },
                            { label: "Tingkat kepuasan", value: "98%", color: "text-slate-900" },
                            { label: "Garansi service", value: "3 Bulan", color: "text-slate-900" },
                            { label: "Biaya diagnosa", value: "Gratis", color: "text-[#365E0D]" },
                        ].map((stat, idx) => (
                            <div key={idx} className="bg-white p-7 rounded-[22px] border border-slate-200 shadow-sm flex justify-between items-center group transition-all duration-300 hover:border-[#365E0D] hover:shadow-xl hover:shadow-[#365E0D]/5">
                                <span className="text-slate-600 font-black text-lg group-hover:text-slate-900 transition-colors tracking-tight">{stat.label}</span>
                                <span className={`${stat.color} text-2xl font-black group-hover:scale-105 transition-transform`}>{stat.value}</span>
                            </div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* Apa yang Kami Kerjakan */}
            <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto relative z-10">
                <div className="mb-16">
                    <span className="text-[#76BA1B] font-bold uppercase tracking-widest text-xs">Layanan</span>
                    <h2 className="text-4xl font-black mt-2 mb-4">Apa yang Kami Kerjakan</h2>
                    <p className="text-slate-400 font-medium">On-site service untuk semua jenis and brand printer di lokasi Anda</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {WHAT_WE_DO.map((item, idx) => (
                        <motion.div
                            key={idx}
                            whileHover={{ y: -5 }}
                            className="bg-white/60 backdrop-blur-sm rounded-[32px] overflow-hidden border border-white/50 shadow-sm hover:shadow-xl hover:shadow-slate-100 transition-all group"
                        >
                            <div className="h-40 overflow-hidden relative">
                                <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                            </div>
                            <div className="p-8">
                                <h4 className="text-lg font-black mb-3">{item.title}</h4>
                                <p className="text-sm text-slate-500 leading-relaxed font-medium">
                                    {item.desc}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Jenis Layanan Service */}
            <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto relative z-10">
                <div className="text-center mb-20 max-w-3xl mx-auto">
                    <h2 className="text-4xl font-black mb-6">Jenis Layanan Service</h2>
                    <p className="text-slate-400 font-medium leading-relaxed">
                        Berbagai layanan perbaikan printer untuk kebutuhan Anda, mulai dari maintenance rutin hingga perbaikan berat
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch pt-8">
                    {SERVICES.map((service, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: idx * 0.1 }}
                            className={`relative bg-white/70 backdrop-blur-md rounded-[40px] p-10 border transition-all duration-300 flex flex-col ${service.featured
                                ? "border-[#76BA1B] shadow-2xl shadow-[#76BA1B]/20 lg:scale-[1.05] z-20"
                                : "border-white/50 shadow-sm hover:border-[#76BA1B]/50"
                                }`}
                        >
                            {service.featured && (
                                <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-[#76BA1B] text-white px-6 py-2 rounded-full text-xs font-black uppercase tracking-widest shadow-lg">
                                    Recommended
                                </div>
                            )}

                            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-8 relative ${service.color === 'blue' ? 'bg-blue-50 text-blue-500' :
                                service.color === 'green' ? 'bg-green-50 text-green-500' :
                                    'bg-purple-50 text-purple-500'
                                }`}>
                                {idx === 0 ? <Settings size={28} /> : idx === 1 ? <Hammer size={28} /> : <Award size={28} />}
                                <div className="absolute -top-2 -right-2 w-6 h-6 bg-white rounded-full flex items-center justify-center shadow-sm border border-slate-50">
                                    {idx === 0 ? <Wrench size={12} className="text-blue-500" /> : idx === 1 ? <Zap size={12} className="text-green-500" /> : <ShieldCheck size={12} className="text-purple-500" />}
                                </div>
                            </div>

                            <h3 className="text-2xl font-black mb-2">{service.title}</h3>
                            <p className="text-slate-400 text-sm font-medium mb-6 leading-relaxed">
                                {service.description}
                            </p>

                            <div className="mb-0">
                                <span className="text-slate-900 font-black text-2xl">Mulai Rp {service.price}</span>
                                <span className="text-slate-400 text-sm font-bold ml-1">/ unit</span>
                            </div>

                            <div className="space-y-4 mt-8 flex-grow">
                                {service.features.map((f, i) => (
                                    <div key={i} className="flex items-center gap-3 text-slate-600 font-medium text-sm">
                                        <div className="w-5 h-5 rounded-full bg-green-50 flex items-center justify-center shrink-0">
                                            <Check size={12} className="text-[#76BA1B]" />
                                        </div>
                                        {f}
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Area & Waktu Operasional */}
            <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto relative z-10 pb-32">
                <div className="mb-16">
                    <h2 className="text-4xl font-black mb-2 tracking-tight">Area & Waktu Operasional</h2>
                    <p className="text-slate-400 font-medium">Melayani seluruh wilayah Jabodetabek</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Form Component */}
                    <div className="bg-white/80 backdrop-blur-md p-8 md:p-12 rounded-[40px] border border-white/50 shadow-sm relative overflow-hidden group">
                        <div className="absolute top-0 left-0 w-2 h-full bg-[#76BA1B]/20" />
                        <h3 className="text-2xl font-black mb-10">Formulir Booking Service</h3>

                        <form className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Nama <span className="text-red-500">*</span></label>
                                    <div className="relative">
                                        <input type="text" placeholder="Nama lengkap" className="w-full bg-slate-50/50 border-none rounded-xl px-4 py-4 text-sm font-medium focus:ring-2 focus:ring-[#76BA1B]/20 outline-none" />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest">WhatsApp <span className="text-red-500">*</span></label>
                                    <div className="relative">
                                        <input type="text" placeholder="08xxxxxxxxxx" className="w-full bg-slate-50/50 border-none rounded-xl px-4 py-4 text-sm font-medium focus:ring-2 focus:ring-[#76BA1B]/20 outline-none" />
                                    </div>
                                </div>
                            </div>
                            {/* Rest of form remains unchanged but with subtle glass effect on inputs if needed */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Paket <span className="text-red-500">*</span></label>
                                    <div className="relative">
                                        <select className="w-full bg-slate-50/50 border-none rounded-xl px-4 py-4 text-sm font-medium focus:ring-2 focus:ring-[#76BA1B]/20 outline-none appearance-none">
                                            <option>Pilih paket...</option>
                                            <option>General Service</option>
                                            <option>Repair Service</option>
                                            <option>Premium Service</option>
                                        </select>
                                        <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Merek Printer <span className="text-red-500">*</span></label>
                                    <div className="relative">
                                        <select className="w-full bg-slate-50/50 border-none rounded-xl px-4 py-4 text-sm font-medium focus:ring-2 focus:ring-[#76BA1B]/20 outline-none appearance-none">
                                            <option>Pilih merek...</option>
                                            <option>HP</option>
                                            <option>Canon</option>
                                            <option>Epson</option>
                                            <option>Brother</option>
                                            <option>Lainnya</option>
                                        </select>
                                        <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Type / Model <span className="text-red-500">*</span></label>
                                    <input type="text" placeholder="Contoh: LaserJet P1102W" className="w-full bg-slate-50/50 border-none rounded-xl px-4 py-4 text-sm font-medium focus:ring-2 focus:ring-[#76BA1B]/20 outline-none" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Keluhan <span className="text-red-500">*</span></label>
                                    <div className="relative">
                                        <select className="w-full bg-slate-50/50 border-none rounded-xl px-4 py-4 text-sm font-medium focus:ring-2 focus:ring-[#76BA1B]/20 outline-none appearance-none">
                                            <option>Pilih keluhan...</option>
                                            <option>Mati Total</option>
                                            <option>Paper Jam</option>
                                            <option>Hasil Print Bergaris</option>
                                            <option>Lainnya</option>
                                        </select>
                                        <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Kota / Area <span className="text-red-500">*</span></label>
                                    <input type="text" placeholder="Contoh: Jakarta Selatan" className="w-full bg-slate-50/50 border-none rounded-xl px-4 py-4 text-sm font-medium focus:ring-2 focus:ring-[#76BA1B]/20 outline-none" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Jadwal</label>
                                    <input type="date" className="w-full bg-slate-50/50 border-none rounded-xl px-4 py-4 text-sm font-medium focus:ring-2 focus:ring-[#76BA1B]/20 outline-none" />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Alamat Rumah / Kantor</label>
                                <textarea placeholder="Contoh: Jakarta Selatan" rows={2} className="w-full bg-slate-50/50 border-none rounded-xl px-4 py-4 text-sm font-medium focus:ring-2 focus:ring-[#76BA1B]/20 outline-none resize-none" />
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Catatan</label>
                                <textarea placeholder="Detail Keluhan Printer untuk catatan teknisi" rows={3} className="w-full bg-slate-50/50 border-none rounded-xl px-4 py-4 text-sm font-medium focus:ring-2 focus:ring-[#76BA1B]/20 outline-none resize-none" />
                            </div>

                            <button className="w-full py-5 bg-[#28A745] text-white rounded-2xl font-black text-sm uppercase tracking-widest shadow-xl shadow-green-100 hover:bg-[#218838] transition-all transform active:scale-[0.98]">
                                Konfirmasi Booking
                            </button>
                        </form>
                    </div>

                    {/* Info Side */}
                    <div className="space-y-8">
                        {/* Area Layanan */}
                        <div className="bg-white/40 backdrop-blur-sm rounded-[40px] overflow-hidden border border-white/50">
                            <div className="p-8 border-b border-white/50 bg-white/60">
                                <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest">Area Layanan</h4>
                            </div>
                            <div className="p-4 space-y-1">
                                {[
                                    { name: "Jakarta", time: "Same Day" },
                                    { name: "Tangerang & Tangerang Selatan", time: "Same Day" },
                                    { name: "Bekasi", time: "Same Day" },
                                    { name: "Depok", time: "Same Day" },
                                    { name: "Bogor", time: "1-2 Hari", urgent: true },
                                ].map((area, i) => (
                                    <div key={i} className="flex justify-between items-center p-4 hover:bg-white/80 rounded-2xl transition-all group">
                                        <span className="font-bold text-slate-700">{area.name}</span>
                                        <span className={`text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-tighter ${area.urgent ? 'bg-orange-50/80 text-orange-500 border border-orange-100' : 'bg-green-50/80 text-[#76BA1B] border border-green-100'}`}>
                                            {area.time}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Jam Operasional */}
                        <div className="bg-white/40 backdrop-blur-sm rounded-[40px] overflow-hidden border border-white/50">
                            <div className="p-8 border-b border-white/50 bg-white/60">
                                <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest">Jam Operasional</h4>
                            </div>
                            <div className="p-8 space-y-6">
                                <div className="flex justify-between items-center">
                                    <span className="text-slate-500 font-medium">Senin - Jumat</span>
                                    <span className="font-black text-slate-900">08:00 - 17:00</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-slate-500 font-medium">Sabtu</span>
                                    <span className="font-black text-slate-900">08:00 - 15:00</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-slate-500 font-medium">Minggu</span>
                                    <span className="font-black text-orange-500">Emergency Only</span>
                                </div>
                            </div>
                        </div>

                        {/* Konsultasi Button */}
                        <button className="w-full py-5 bg-[#b4e674] text-white rounded-2xl font-black text-sm uppercase tracking-widest shadow-xl shadow-[#76BA1B]/20 hover:bg-[#a3d463] transition-all">
                            Konsultasi Printer
                        </button>
                    </div>
                </div>
            </section>
        </div>
    );
}
