"use client";

import { motion } from "framer-motion";
import ArticleCard from "@/components/artikel/ArticleCard";
import ModernBackground from "@/components/ModernBackground";

export default function ArticlesPage() {
    const articles = [
        {
            id: "1",
            category: "Tips & Trik",
            date: "15 Februari 2026",
            title: "Cara Merawat Printer Agar Awet dan Selalu Tajam",
            image: "https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?q=80&w=800&auto=format&fit=crop",
        },
        {
            id: "2",
            category: "Info Produk",
            date: "10 Februari 2026",
            title: "Mengenal Perbedaan Tinta Dye dan Tinta Pigmen",
            image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=800&auto=format&fit=crop",
        },
        {
            id: "3",
            category: "Bisnis",
            date: "05 Februari 2026",
            title: "Peluang Usaha Percetakan di Era Digital 2026",
            image: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=800&auto=format&fit=crop",
        },
        {
            id: "4",
            category: "Teknologi",
            date: "01 Februari 2026",
            title: "Teknologi OneToner OneHeart: Revolusi Cetak Hemat",
            image: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?q=80&w=800&auto=format&fit=crop",
        },
        {
            id: "5",
            category: "Edukasi",
            date: "28 Januari 2026",
            title: "Panduan Memilih Toner yang Tepat untuk Kantor Anda",
            image: "https://images.unsplash.com/photo-1531297484001-80022131f5a1?q=80&w=800&auto=format&fit=crop",
        },
        {
            id: "6",
            category: "Lingkungan",
            date: "20 Januari 2026",
            title: "Komitmen OneToner Terhadap Kelestarian Lingkungan",
            image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=800&auto=format&fit=crop",
        }
    ];

    return (
        <section className="relative bg-[#FAFCF8] min-h-screen overflow-hidden py-16 md:py-24">

            <ModernBackground />

            <div className="relative z-10 max-w-7xl mx-auto px-6">

                {/* HERO TITLE */}
                <div className="mb-16">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="space-y-4"
                    >
                        <h1 className="text-4xl md:text-6xl font-black text-gray-900 tracking-tight leading-tight">
                            Wawasan & <br />
                            <span className="text-[#76BA1B]">Artikel Terkini</span>
                        </h1>
                        <p className="max-w-xl text-gray-600 font-bold text-lg md:text-xl leading-relaxed">
                            Jelajahi berita terbaru, tips ahli, dan inovasi teknologi percetakan dari tim OneToner.
                        </p>
                    </motion.div>
                </div>

                {/* ARTICLES GRID */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {articles.map((article, idx) => (
                        <ArticleCard
                            key={article.id}
                            {...article}
                            index={idx}
                        />
                    ))}
                </div>

                {/* LOAD MORE BUTTON (Optional Aesthetic) */}
                <div className="mt-20 flex justify-center">
                    <motion.button
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-12 py-4 rounded-2xl border-2 border-gray-100 text-[#365E0D] font-black hover:border-[#76BA1B] hover:text-[#76BA1B] transition-all duration-300 shadow-sm cursor-pointer bg-white"
                    >
                        LIHAT ARTIKEL LAINNYA
                    </motion.button>
                </div>
            </div>
        </section>
    );
}
