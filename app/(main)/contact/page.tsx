"use client";

import React from "react";
import { motion, Variants } from "framer-motion";
import {
    MessageCircle,
    Instagram,
    Send,
    Mail,
    MapPin,
    Phone,
    ArrowRight,
    Clock,
    Printer,
    ShieldCheck,
    Users,
    Zap,
    PhoneCall,
    Printer as FaxIcon
} from "lucide-react";
import ModernBackground from "@/components/ModernBackground";

// Custom TikTok Icon
const TikTokIcon = ({ size = 24 }: { size?: number }) => (
    <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
    >
        <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
    </svg>
);

// Reusing Award icon since it's not in standard lucide for some reason in this context or just use Shield
const AwardIcon = ({ className }: { className?: string }) => (
    <div className={className}>
        <ShieldCheck />
    </div>
);

const WHY_CHOOSE_US = [
    {
        title: "10+ Tahun Pengalaman",
        description: "Menjadi mitra terpercaya ribuan pelanggan sejak tahun 2014.",
        icon: <AwardIcon className="w-6 h-6 text-[#76BA1B]" />
    },
    {
        title: "Respon Cepat",
        description: "Tim admin dan teknisi kami siap merespon kebutuhan Anda dengan segera.",
        icon: <Zap className="w-6 h-6 text-[#76BA1B]" />
    },
    {
        title: "Konsultasi Gratis",
        description: "Konsultasikan masalah printer Anda tanpa biaya tambahan.",
        icon: <Users className="w-6 h-6 text-[#76BA1B]" />
    },
    {
        title: "Support 24/7",
        description: "Layanan bantuan teknis darurat tersedia kapan pun Anda butuhkan.",
        icon: <ShieldCheck className="w-6 h-6 text-[#76BA1B]" />
    }
];


export default function ContactPage() {
    const contactMethods = [
        {
            name: "WhatsApp",
            icon: <MessageCircle className="w-8 h-8" />,
            label: "Chat Admin OneToner",
            description: "Konsultasi teknis & pemesanan cepat langsung dengan tim kami.",
            link: "https://wa.me/628123456789",
            color: "bg-[#25D366]",
            hoverColor: "group-hover:text-[#25D366]",
        },
        {
            name: "Instagram",
            icon: <Instagram className="w-8 h-8" />,
            label: "@onetoner.id",
            description: "Lihat galeri hasil cetak, testimoni, dan promo menarik setiap hari.",
            link: "https://instagram.com/onetoner.id",
            color: "bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7]",
            hoverColor: "group-hover:text-[#ee2a7b]",
        },
        {
            name: "TikTok",
            icon: <TikTokIcon size={32} />,
            label: "@onetoner.official",
            description: "Kumpulan video edukasi dan tips perawatan printer agar tetap awet.",
            link: "https://tiktok.com/@onetoner.official",
            color: "bg-[#000000]",
            hoverColor: "group-hover:text-black",
        },
    ];

    const containerVariants: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
            },
        },
    };

    const itemVariants: Variants = {
        hidden: { y: 30, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: { duration: 0.6, ease: "easeOut" },
        },
    };

    return (
        <div className="bg-white">
            <section className="relative bg-[#FAFCF8] overflow-hidden py-24 md:py-32">
                <ModernBackground />

                <div className="relative z-10 max-w-7xl mx-auto px-6">
                    {/* HERO TITLE */}
                    <div className="text-center mb-20">
                        <motion.div
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                            className="space-y-4"
                        >
                            <span className="inline-block px-4 py-2 rounded-full bg-[#E2F5D5] text-[#4F8A10] font-black text-xs tracking-widest uppercase mb-2">
                                Hubungi Kami
                            </span>
                            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-gray-900 tracking-tight leading-tight">
                                Terhubung dengan <span className="text-[#76BA1B]">Tim Kami</span>
                            </h1>
                            <p className="max-w-2xl mx-auto text-gray-600 font-bold text-lg md:text-xl leading-relaxed">
                                Kami siap melayani kebutuhan printer dan toner Anda dengan solusi terbaik dan layanan yang ramah.
                            </p>
                        </motion.div>
                    </div>

                    {/* CONTACT INFO GRID */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-24">
                        {/* Address & Hours */}
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="lg:col-span-1 space-y-8"
                        >
                            <div className="p-8 bg-white rounded-[40px] border border-slate-100 shadow-xl shadow-slate-100/50 h-full">
                                <h3 className="text-xl font-black text-slate-900 mb-8 flex items-center gap-3">
                                    <div className="w-1.5 h-6 bg-[#76BA1B] rounded-full" />
                                    Informasi Kantor
                                </h3>

                                <div className="space-y-10">
                                    <div className="flex gap-5">
                                        <div className="w-12 h-12 bg-[#76BA1B]/10 rounded-2xl flex items-center justify-center shrink-0">
                                            <MapPin className="text-[#76BA1B]" size={24} />
                                        </div>
                                        <div>
                                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Alamat Utama</p>
                                            <p className="text-sm font-bold text-slate-700 leading-relaxed">
                                                Ruko Sing Asri Plaza 2 Blok A1 No.16, Jl. Merpati Raya, Ciputat, Tangerang Selatan 15413
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex gap-5">
                                        <div className="w-12 h-12 bg-[#76BA1B]/10 rounded-2xl flex items-center justify-center shrink-0">
                                            <Clock className="text-[#76BA1B]" size={24} />
                                        </div>
                                        <div>
                                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Jam Operasional</p>
                                            <p className="text-sm font-bold text-slate-700">Senin - Jumat: 09:00 - 17:00</p>
                                            <p className="text-sm font-bold text-slate-400">Sabtu - Minggu: Tutup</p>
                                        </div>
                                    </div>

                                    <div className="flex gap-5">
                                        <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center shrink-0">
                                            <PhoneCall className="text-blue-500" size={24} />
                                        </div>
                                        <div>
                                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Telepon & Fax</p>
                                            <p className="text-sm font-bold text-slate-700">(021) 29042244 / 29042245</p>
                                            <p className="text-sm font-bold text-slate-500">Fax: (021) 29042137</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        {/* Contact Form */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="lg:col-span-2 bg-white p-8 md:p-12 rounded-[50px] border border-slate-100 shadow-2xl shadow-slate-200/50"
                        >
                            <div className="flex items-center gap-4 mb-8">
                                <div className="w-1.5 h-8 bg-[#76BA1B] rounded-full"></div>
                                <div>
                                    <h2 className="text-2xl font-black text-gray-900 tracking-tight">Kirim Pesan</h2>
                                    <p className="text-gray-500 font-bold text-sm">Target respon: kurang dari 24 jam.</p>
                                </div>
                            </div>

                            <form className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label htmlFor="name" className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">Nama</label>
                                        <input
                                            type="text"
                                            id="name"
                                            placeholder="Nama Lengkap"
                                            className="w-full px-6 py-4 rounded-[20px] border-2 border-gray-50 focus:border-[#76BA1B] outline-none transition-all bg-[#FAFCF8] font-bold text-gray-700"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label htmlFor="email" className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">Email</label>
                                        <input
                                            type="email"
                                            id="email"
                                            placeholder="onetoner@yahoo.com"
                                            className="w-full px-6 py-4 rounded-[20px] border-2 border-gray-50 focus:border-[#76BA1B] outline-none transition-all bg-[#FAFCF8] font-bold text-gray-700"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="message" className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">Pesan</label>
                                    <textarea
                                        id="message"
                                        rows={4}
                                        placeholder="Tuliskan pesan Anda..."
                                        className="w-full px-6 py-4 rounded-[24px] border-2 border-gray-50 focus:border-[#76BA1B] outline-none transition-all bg-[#FAFCF8] font-bold text-gray-700 resize-none"
                                    ></textarea>
                                </div>
                                <motion.button
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    className="w-full py-5 bg-[#76BA1B] text-white font-black rounded-[20px] shadow-xl shadow-[#76BA1B]/20 flex items-center justify-center gap-3 group"
                                >
                                    KIRIM PESAN
                                    <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                                </motion.button>
                            </form>
                        </motion.div>
                    </div>

                    {/* WHY CHOOSE US */}
                    <div className="mb-24">
                        <div className="text-center mb-16">
                            <span className="text-[#76BA1B] font-black text-xs uppercase tracking-[0.3em] mb-4 block">VALUE PROPOSITION</span>
                            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-6 tracking-tight">
                                Mengapa Memilih <span className="text-[#76BA1B]">OneToner?</span>
                            </h2>
                            <div className="w-24 h-1.5 bg-[#76BA1B] mx-auto rounded-full" />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                            {WHY_CHOOSE_US.map((item, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="p-8 bg-slate-50/50 rounded-[35px] border border-slate-100 hover:bg-white hover:shadow-xl transition-all duration-300 group"
                                >
                                    <div className="w-14 h-14 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                        {item.icon}
                                    </div>
                                    <h4 className="text-lg font-black text-slate-900 mb-3">{item.title}</h4>
                                    <p className="text-sm text-slate-500 font-medium leading-relaxed">{item.description}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* SOCIALS */}
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                        className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24"
                    >
                        {contactMethods.map((method) => (
                            <motion.a
                                key={method.name}
                                href={method.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                variants={itemVariants}
                                whileHover={{ y: -10 }}
                                className="flex flex-col items-center text-center p-10 bg-white rounded-[40px] border border-slate-100 shadow-sm hover:border-[#76BA1B]/40 hover:shadow-2xl transition-all group"
                            >
                                <div className={`w-20 h-20 rounded-[24px] ${method.color} text-white flex items-center justify-center mb-8 shadow-xl shadow-gray-200 group-hover:scale-110 transition-transform duration-500`}>
                                    {method.icon}
                                </div>
                                <h3 className={`text-2xl font-black text-gray-900 mb-3 transition-colors ${method.hoverColor}`}>{method.name}</h3>
                                <p className="text-gray-500 font-bold mb-6 text-sm flex-grow">{method.description}</p>
                                <div className="w-full pt-6 border-t border-gray-50 flex items-center justify-center gap-2 text-[#76BA1B] font-black">
                                    {method.label}
                                    <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
                                </div>
                            </motion.a>
                        ))}
                    </motion.div>

                    {/* MAP PLACEHOLDER */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="relative rounded-[50px] overflow-hidden border-8 border-white shadow-2xl h-[450px] bg-slate-200"
                    >
                        <div className="absolute inset-0 flex items-center justify-center bg-slate-100">
                            <div className="text-center">
                                <MapPin size={48} className="text-[#76BA1B] mx-auto mb-4 animate-bounce" />
                                <p className="text-slate-500 font-black uppercase tracking-widest text-sm">Lokasi Showroom Kami</p>
                                <p className="text-slate-400 font-bold text-xs mt-2">Ciputat, Tangerang Selatan</p>
                            </div>
                        </div>
                        {/* Interactive overlay could go here */}
                    </motion.div>
                </div>
            </section>
        </div>
    );
}
