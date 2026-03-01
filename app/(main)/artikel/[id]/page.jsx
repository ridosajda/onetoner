"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ChevronLeft, Calendar, User, Clock, Share2 } from "lucide-react";

export default function ArticleDetailPage({ params }) {
    const { id } = React.use(params);

    // Placeholder Article Content
    const article = {
        title: "Cara Merawat Printer Agar Awet dan Selalu Tajam",
        category: "Tips & Trik",
        date: "15 Februari 2026",
        author: "Tim OneToner",
        readTime: "5 Menit Baca",
        image: "https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?q=80&w=1200&auto=format&fit=crop",
        content: `
      Printer merupakan perangkat yang krusial bagi produktivitas, baik di rumah maupun di kantor. Namun, seringkali printer mengalami masalah seperti tinta mampet atau hasil cetak yang bergaris karena kurangnya perawatan rutin. Berikut adalah beberapa tips dari tim OneToner untuk menjaga printer Anda tetap dalam kondisi prima.

      Pertama, pastikan untuk menggunakan printer secara rutin. Setidaknya seminggu sekali, lakukan cetak dokumen sederhana untuk menjaga agar sirkulasi tinta tetap lancar dan mencegah nozzle head mengering.

      Kedua, gunakan toner atau tinta berkualitas tinggi. Penggunaan tinta yang tidak standar dapat memperpendek usia komponen internal printer Anda. OneToner hadir dengan solusi tinta berkualitas yang dirancang khusus untuk berbagai jenis printer.

      Ketiga, rutin bersihkan bagian luar dan dalam printer dari debu yang menumpuk. Debu adalah musuh utama perangkat elektronik yang memiliki banyak komponen bergerak seperti printer.
    `
    };

    return (
        <section className="relative bg-[#FAFCF8] min-h-screen overflow-hidden py-16 md:py-24">

            {/* BACKGROUND DECORATIONS */}
            <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
                <div className="absolute -left-[10%] top-[0%] w-[50vw] h-[50vw] bg-[#E2F5D5] rounded-full blur-[120px] opacity-20" />
                <div className="absolute -right-[10%] bottom-[0%] w-[50vw] h-[50vw] bg-[#F1F8E9] rounded-full blur-[100px] opacity-30" />
                <div className="absolute inset-0 opacity-[0.015]" style={{ backgroundImage: "radial-gradient(#365E0D 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
            </div>

            <div className="relative z-10 max-w-4xl mx-auto px-6">

                {/* BACK BUTTON */}
                <Link href="/artikel">
                    <motion.button
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="flex items-center gap-2 text-[#365E0D] font-bold mb-8 hover:text-[#76BA1B] transition-colors cursor-pointer group"
                    >
                        <ChevronLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
                        Kembali ke Artikel
                    </motion.button>
                </Link>

                {/* HEADER */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-10 text-center md:text-left"
                >
                    <span className="px-4 py-1.5 rounded-full bg-[#E2F5D5] text-[#365E0D] text-xs font-black tracking-widest uppercase mb-4 inline-block">
                        {article.category}
                    </span>
                    <h1 className="text-3xl md:text-5xl font-black text-gray-900 tracking-tight leading-tight mt-4">
                        {article.title}
                    </h1>

                    <div className="mt-8 flex flex-wrap items-center justify-center md:justify-start gap-6 text-gray-500 font-bold text-sm">
                        <div className="flex items-center gap-2">
                            <Calendar size={18} className="text-[#76BA1B]" />
                            <span>{article.date}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <User size={18} className="text-[#76BA1B]" />
                            <span>{article.author}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Clock size={18} className="text-[#76BA1B]" />
                            <span>{article.readTime}</span>
                        </div>
                    </div>
                </motion.div>

                {/* COVER IMAGE */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2 }}
                    className="relative h-[300px] md:h-[500px] rounded-[32px] overflow-hidden shadow-2xl mb-12"
                >
                    <img
                        src={article.image}
                        alt={article.title}
                        className="w-full h-full object-cover"
                    />
                </motion.div>

                {/* CONTENT */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="bg-white rounded-[32px] border border-gray-100 shadow-xl p-8 md:p-12"
                >
                    <div className="prose prose-lg prose-green max-w-none">
                        {article.content.split('\n\n').map((para, i) => (
                            <p key={i} className="text-[#365E0D] font-medium text-lg leading-relaxed mb-6">
                                {para.trim()}
                            </p>
                        ))}
                    </div>

                    {/* SHARE SECTION */}
                    <div className="mt-12 pt-8 border-t border-gray-50 flex items-center justify-between flex-wrap gap-4">
                        <div className="flex items-center gap-4">
                            <span className="text-gray-400 font-bold text-sm">Bagikan :</span>
                            <div className="flex gap-3">
                                {[1, 2, 3].map((i) => (
                                    <motion.div
                                        key={i}
                                        whileHover={{ scale: 1.1, y: -2 }}
                                        className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-[#365E0D] hover:bg-[#E2F5D5] hover:text-[#76BA1B] transition-all cursor-pointer shadow-sm"
                                    >
                                        <Share2 size={18} />
                                    </motion.div>
                                ))}
                            </div>
                        </div>

                        <Link href="/artikel">
                            <button className="text-[#76BA1B] font-black text-sm hover:underline cursor-pointer">
                                Lanjut Membaca Lainnya →
                            </button>
                        </Link>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
