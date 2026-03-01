"use client";

import { motion } from "framer-motion";
import GalleryCard from "@/components/galeri/GalleryCard";
import ModernBackground from "@/components/ModernBackground";

export default function GalleryPage() {
    const galleryItems = [
        {
            id: "1",
            title: "Kunjungan Industri SMK Nasional",
            date: "12 Februari 2026",
            image: "https://images.unsplash.com/photo-1524178232363-1fb28f74b671?q=80&w=800&auto=format&fit=crop",
        },
        {
            id: "2",
            title: "Workshop Teknisi Printer Internal",
            date: "08 Februari 2026",
            image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=800&auto=format&fit=crop",
        },
        {
            id: "3",
            title: "Launching Produk OneHeart 2026",
            date: "01 Februari 2026",
            image: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?q=80&w=800&auto=format&fit=crop",
        },
        {
            id: "4",
            title: "Gathering Mitra OneToner Jawa Barat",
            date: "25 Januari 2026",
            image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=800&auto=format&fit=crop",
        },
        {
            id: "5",
            title: "CSR OneToner: Penghijauan Kota",
            date: "15 Januari 2026",
            image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=800&auto=format&fit=crop",
        },
        {
            id: "6",
            title: "Rapat Tahunan Strategi 2026",
            date: "10 Januari 2026",
            image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=800&auto=format&fit=crop",
        },
        {
            id: "7",
            title: "Pengiriman Unit Ke Wilayah Timur",
            date: "05 Januari 2026",
            image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=800&auto=format&fit=crop",
        },
        {
            id: "8",
            title: "Sertifikasi Teknisi Profesional",
            date: "28 Desember 2025",
            image: "https://images.unsplash.com/photo-1513258496099-48168024aec0?q=80&w=800&auto=format&fit=crop",
        },
        {
            id: "9",
            title: "Perayaan Ulang Tahun OneToner",
            date: "20 Desember 2025",
            image: "https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=800&auto=format&fit=crop",
        }
    ];

    return (
        <section className="relative bg-[#FAFCF8] min-h-screen overflow-hidden py-16 md:py-24">

            <ModernBackground />

            <div className="relative z-10 max-w-7xl mx-auto px-6">

                {/* HERO TITLE */}
                <div className="mb-16 text-center md:text-left">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                        className="space-y-4"
                    >
                        <h1 className="text-4xl md:text-6xl font-black text-gray-900 tracking-tight leading-tight">
                            Momen & <br />
                            <span className="text-[#76BA1B]">Galeri Kegiatan</span>
                        </h1>
                        <p className="max-w-xl text-gray-600 font-bold text-lg md:text-xl leading-relaxed mx-auto md:mx-0">
                            Kumpulan dokumentasi aktivitas, inovasi, dan dedikasi tim OneToner dalam melayani kebutuhan pelanggan.
                        </p>
                    </motion.div>
                </div>

                {/* GALLERY GRID */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                    {galleryItems.map((item, idx) => (
                        <GalleryCard
                            key={item.id}
                            {...item}
                            index={idx}
                        />
                    ))}
                </div>

                {/* BOTTOM CTA (Optional Aesthetic) */}
                <div className="mt-20 text-center">
                    <p className="text-gray-400 font-bold mb-6">Ingin tahu lebih banyak tentang kami?</p>
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-12 py-4 rounded-full bg-[#365E0D] text-white font-black shadow-xl shadow-[#365E0D]/20 hover:bg-[#2a4a0a] transition-all cursor-pointer"
                    >
                        IKUTI KEGIATAN KAMI
                    </motion.button>
                </div>
            </div>
        </section>
    );
}
