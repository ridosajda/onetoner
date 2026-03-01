"use client";

import ProductCard from "@/components/produk/ProductCard";
import Image from "next/image";
import { ChevronDown } from "lucide-react";
import ModernBackground from "@/components/ModernBackground";

const PRODUCTS = [
    {
        id: "1",
        image: "/toner.png",
        badge: "BARU",
        category: "UNIVERSAL - SPAREPART",
        title: "Drum Unit DR-2355 Brother Original",
        rating: 4.8,
        reviews: 88,
        features: ["12.000 hal.", "Cetak Lebih Tajam", "OEM"],
        oldPrice: 520000,
        price: 450000,
        discount: 13,
        description: "Investasi jangka panjang untuk printer Anda",
        stockStatus: "Ready",
    },
    {
        id: "2",
        image: "/toner.png",
        badge: "BARU",
        category: "UNIVERSAL - SPAREPART",
        title: "HP 85A (CE285A) Black Toner Cartridge",
        rating: 4.8,
        reviews: 88,
        features: ["12.000 hal.", "Cetak Lebih Tajam", "OEM"],
        oldPrice: 357000,
        price: 285000,
        discount: 20,
        description: "Investasi jangka panjang untuk printer Anda",
        stockStatus: "Ready",
    },
    {
        id: "3",
        image: "/toner.png",
        badge: "BARU",
        category: "UNIVERSAL - SPAREPART",
        title: "Drum Unit DR-2355 Brother Original",
        rating: 4.8,
        reviews: 88,
        features: ["12.000 hal.", "Cetak Lebih Tajam", "OEM"],
        oldPrice: 520000,
        price: 450000,
        discount: 13,
        description: "Investasi jangka panjang untuk printer Anda",
        stockStatus: "Ready",
    },
    {
        id: "4",
        image: "/toner.png",
        badge: "BARU",
        category: "UNIVERSAL - SPAREPART",
        title: "Drum Unit DR-2355 Brother Original",
        rating: 4.8,
        reviews: 88,
        features: ["12.000 hal.", "Cetak Lebih Tajam", "OEM"],
        oldPrice: 520000,
        price: 450000,
        discount: 13,
        description: "Investasi jangka panjang untuk printer Anda",
        stockStatus: "Ready",
    },
    {
        id: "5",
        image: "/toner.png",
        badge: "BARU",
        category: "UNIVERSAL - SPAREPART",
        title: "HP 85A (CE285A) Black Toner Cartridge",
        rating: 4.8,
        reviews: 88,
        features: ["12.000 hal.", "Cetak Lebih Tajam", "OEM"],
        oldPrice: 357000,
        price: 285000,
        discount: 20,
        description: "Investasi jangka panjang untuk printer Anda",
        stockStatus: "Ready",
    },
    {
        id: "6",
        image: "/toner.png",
        badge: "BARU",
        category: "UNIVERSAL - SPAREPART",
        title: "Drum Unit DR-2355 Brother Original",
        rating: 4.8,
        reviews: 88,
        features: ["12.000 hal.", "Cetak Lebih Tajam", "OEM"],
        oldPrice: 520000,
        price: 450000,
        discount: 13,
        description: "Investasi jangka panjang untuk printer Anda",
        stockStatus: "Ready",
    },
];

export default function ProdukPage() {
    return (
        <div className="min-h-screen bg-[#FAFCF8] relative overflow-hidden">

            <ModernBackground />

            <main className="relative z-10 pt-24 pb-20">
                <div className="max-w-7xl mx-auto px-6">
                    {/* Hero Section */}
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                        <div>
                            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                                Produk Unggulan <span className="text-[#76BA1B]">One Toner</span>
                            </h1>
                            <p className="text-lg md:text-xl text-gray-600">
                                <span className="text-[#76BA1B] font-semibold">Lagi Cari Catridge</span> / Toner berkualitas, Kami solusinya
                            </p>
                        </div>

                        <button className="flex items-center gap-2 px-6 py-3 bg-white border border-gray-200 rounded-full text-gray-700 font-medium hover:border-[#76BA1B] hover:text-[#76BA1B] transition-all shadow-sm self-start md:self-auto">
                            Produk Toner
                            <ChevronDown size={18} />
                        </button>
                    </div>

                    {/* Modern Refined Promo Banner */}
                    <div className="relative w-full h-48 md:h-64 rounded-[30px] overflow-hidden mb-16 shadow-lg group">
                        {/* Banner Background */}
                        <div className="absolute inset-0 bg-gradient-to-r from-[#F0FDF4] to-[#E0F2FE] flex items-center">
                            {/* Geometric decorative elements */}
                            <div className="absolute left-0 top-0 w-1/2 h-full bg-white skew-x-[-15deg] -translate-x-1/4 z-0" />

                            {/* Text Content */}
                            <div className="relative z-10 pl-8 md:pl-16 flex flex-col justify-center max-w-[60%]">
                                <h2 className="text-[#76BA1B] text-xl md:text-3xl font-black italic mb-1 tracking-tight">
                                    PROMO EXCLUSIVE
                                </h2>
                                <h3 className="text-[#22C55E] text-lg md:text-2xl font-bold mb-4 leading-tight opacity-80">
                                    Solusi Cetak Hemat & Berkualitas
                                </h3>

                                <div className="flex items-center gap-4">
                                    <div className="bg-[#E11D48] text-white text-2xl md:text-5xl font-black px-5 py-1.5 rounded-xl rotate-[-2deg] shadow-lg">
                                        10% OFF
                                    </div>
                                    <p className="text-gray-400 text-[10px] md:text-sm font-medium">
                                        *Syarat & Ketentuan Berlaku
                                    </p>
                                </div>
                            </div>

                            {/* Person Image - More Integrated */}
                            <div className="absolute right-0 bottom-0 h-full w-2/5 flex items-end justify-end pointer-events-none">
                                <div className="relative h-[115%] w-full flex items-end justify-end mr-6 md:mr-12">
                                    <Image
                                        src="/board1.png"
                                        alt="Promo Person"
                                        width={400}
                                        height={500}
                                        className="object-contain object-bottom transition-all duration-700 group-hover:scale-105 group-hover:-translate-y-2"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Product Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {PRODUCTS.map((product, index) => (
                            <ProductCard key={index} {...product} />
                        ))}
                    </div>
                </div>
            </main>

        </div>
    );
}
