"use client";

import { useState } from "react";
import ModernBackground from "@/components/ModernBackground";
import Image from "next/image";
import { Star, Minus, Plus, Phone, Check, ArrowLeft } from "lucide-react";
import { useParams } from "next/navigation";
import Link from "next/link";

// Mock data based on the image
const PRODUCT_DATA = {
    "1": {
        id: "1",
        title: "HP 85A (CE285A) Black Toner Cartridge",
        tags: ["HP", "LASER PRINTER", "ORIGINAL"],
        rating: 4.9,
        reviews: 312,
        oldPrice: 357000,
        price: 285000,
        discount: 20,
        saveAmount: 72000,
        mainImage: "/toner.png",
        thumbnails: ["/toner.png", "/toner.png", "/toner.png", "/toner.png"],
        specs: [
            { label: "Kode Produk", value: "CE285A / HP 85A" },
            { label: "Merek", value: "HP (Hewlett-Packard)" },
            { label: "Kompatibel Dengan", value: "HP LaserJet P1102 / P1102W / M1132 / M1212 / M1212nf / M1217nfw" },
            { label: "Warna Toner", value: "Hitam (Black)" },
            { label: "Page Yield", value: "±1.600 halaman (pada 5% coverage A4)" },
            { label: "Berat Toner", value: "±0.7 kg (dengan kemasan)" },
            { label: "Kondisi", value: "Baru, Tersegel, Original" },
            { label: "Garansi", value: "Garansi Resmi HP 1 Tahun" },
        ]
    }
};

export default function ProductDetailPage() {
    const params = useParams();
    const id = (params.id as string) || "1";
    const product = PRODUCT_DATA[id as keyof typeof PRODUCT_DATA] || PRODUCT_DATA["1"];

    const [quantity, setQuantity] = useState(1);
    const [activeTab, setActiveTab] = useState("spesifikasi");
    const [selectedImage, setSelectedImage] = useState(0);

    return (
        <div className="min-h-screen bg-[#FAFCF8] relative overflow-hidden">
            <ModernBackground />

            <main className="relative z-10 pt-32 pb-20">
                <div className="max-w-7xl mx-auto px-6">
                    {/* Back Button */}
                    <Link
                        href="/produk"
                        className="inline-flex items-center gap-2 text-gray-500 hover:text-[#76BA1B] font-bold text-sm mb-8 group transition-colors"
                    >
                        <div className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center group-hover:border-[#76BA1B] transition-colors">
                            <ArrowLeft size={16} />
                        </div>
                        Kembali ke Halaman Produk
                    </Link>

                    {/* Top Detail Section */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">

                        {/* LEFT: IMAGE GALLERY */}
                        <div className="space-y-4">
                            <div className="relative aspect-[4/3] bg-white rounded-3xl shadow-sm border border-[#E2F5D5] overflow-hidden p-8 flex items-center justify-center group">
                                <div className="absolute top-4 left-4 z-10">
                                    <span className="bg-[#E11D48] text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1 shadow-lg">
                                        <Star size={12} fill="white" /> Best Seller
                                    </span>
                                </div>

                                <Image
                                    src={product.thumbnails[selectedImage]}
                                    alt={product.title}
                                    width={500}
                                    height={400}
                                    className="object-contain transition-transform duration-500 group-hover:scale-110"
                                />

                                <div className="absolute bottom-4 left-4 text-gray-400 text-[10px] flex items-center gap-1">
                                    <span className="w-4 h-4 rounded-full bg-gray-100 flex items-center justify-center">🔍</span>
                                    Ketuk untuk zoom
                                </div>

                                <div className="absolute bottom-4 right-4 bg-white/80 backdrop-blur-sm px-3 py-1 rounded-full border border-green-100 text-[#22C55E] text-[10px] font-bold flex items-center gap-1">
                                    <Check size={12} /> Stok Ready
                                </div>
                            </div>

                            {/* Thumbnails */}
                            <div className="grid grid-cols-4 gap-4">
                                {product.thumbnails.map((img, idx) => (
                                    <button
                                        key={idx}
                                        onClick={() => setSelectedImage(idx)}
                                        className={`aspect-square rounded-xl bg-white border-2 overflow-hidden flex items-center justify-center transition-all ${selectedImage === idx ? 'border-[#76BA1B] ring-2 ring-[#76BA1B]/20' : 'border-gray-100 opacity-60 hover:opacity-100'}`}
                                    >
                                        <Image src={img} alt={`${product.title} ${idx}`} width={100} height={100} className="object-contain p-2" />
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* RIGHT: INFO */}
                        <div className="flex flex-col">
                            {/* Category Tags */}
                            <div className="flex items-center gap-2 mb-4 text-[10px] font-bold tracking-widest text-[#76BA1B] uppercase">
                                {product.tags.map((tag, i) => (
                                    <span key={tag} className="flex items-center gap-2">
                                        {tag}
                                        {i < product.tags.length - 1 && <span className="w-1 h-1 rounded-full bg-gray-300" />}
                                    </span>
                                ))}
                            </div>

                            <h1 className="text-3xl font-black text-gray-900 mb-4 leading-tight">
                                {product.title}
                            </h1>

                            <div className="flex items-center gap-4 mb-8">
                                <div className="flex items-center gap-1">
                                    <div className="flex text-yellow-400">
                                        {[...Array(5)].map((_, i) => (
                                            <Star key={i} size={14} fill={i < 4 ? "currentColor" : "none"} className={i < 4 ? "" : "text-gray-200"} />
                                        ))}
                                    </div>
                                    <span className="font-bold text-gray-800 ml-1">{product.rating}</span>
                                </div>
                                <span className="text-gray-400 text-sm">({product.reviews} ulasan)</span>
                            </div>

                            {/* Price Card */}
                            <div className="bg-[#F0FDF4] rounded-3xl p-6 md:p-8 border border-[#DCFCE7] shadow-sm relative overflow-hidden mb-8">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-[#DCFCE7] rounded-full blur-3xl -mr-16 -mt-16 opacity-50" />

                                <div className="relative z-10">
                                    <div className="flex items-center gap-3 mb-2">
                                        <span className="text-gray-400 text-lg line-through">
                                            Rp {product.oldPrice.toLocaleString('id-ID')}
                                        </span>
                                        <span className="bg-[#E11D48] text-white text-[10px] font-black px-2 py-0.5 rounded italic">
                                            HEMAT {product.discount}%
                                        </span>
                                    </div>

                                    <div className="text-[#E11D48] text-5xl font-black mb-2">
                                        Rp {product.price.toLocaleString('id-ID')}
                                    </div>

                                    <p className="text-[#22C55E] text-sm font-bold mb-6">
                                        Kamu hemat Rp {product.saveAmount.toLocaleString('id-ID')} hari ini!
                                    </p>

                                    <div className="border-t border-[#DCFCE7] pt-4 text-[11px] text-gray-500 font-medium">
                                        Beli <span className="text-[#22C55E] font-bold">5+ unit</span> harga <span className="text-[#22C55E] font-bold">Rp 265.000/unit</span> · <span className="text-[#22C55E] font-bold">10+ unit</span> hubungi kami
                                    </div>
                                </div>
                            </div>

                            {/* Quantity and Actions */}
                            <div className="space-y-6">
                                <div className="flex items-center gap-4">
                                    <div className="inline-flex items-center bg-[#F0FDF4] border border-[#DCFCE7] rounded-xl p-1">
                                        <button
                                            onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                            className="w-10 h-10 flex items-center justify-center text-[#22C55E] hover:bg-white rounded-lg transition-colors"
                                        >
                                            <Minus size={18} />
                                        </button>
                                        <input
                                            type="number"
                                            value={quantity}
                                            onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                                            className="w-12 text-center bg-transparent font-bold text-gray-800 outline-none"
                                        />
                                        <button
                                            onClick={() => setQuantity(quantity + 1)}
                                            className="w-10 h-10 flex items-center justify-center text-[#22C55E] hover:bg-white rounded-lg transition-colors"
                                        >
                                            <Plus size={18} />
                                        </button>
                                    </div>
                                </div>

                                <div className="flex flex-col sm:flex-row gap-4">
                                    <Link href={`/produk/${id}/checkout`} className="flex-grow">
                                        <button className="w-full bg-[#22C55E] hover:bg-[#16A34A] text-white font-black py-4 rounded-xl shadow-lg shadow-[#22C55E]/20 transition-all hover:-translate-y-1 cursor-pointer">
                                            Pesan Sekarang
                                        </button>
                                    </Link>
                                    <button className="flex-grow border-2 border-[#22C55E] text-[#22C55E] font-black py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-[#22C55E] hover:text-white transition-all group">
                                        <Phone size={18} />
                                        Telepon Langsung: 0812-3456-7890
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Specification and Reviews Section */}
                    <div className="bg-white rounded-[32px] border border-gray-100 shadow-sm overflow-hidden">
                        {/* Tabs Header */}
                        <div className="flex border-b border-gray-100">
                            {[
                                { id: 'spesifikasi', label: 'Spesifikasi', icon: '📋' },
                                { id: 'ulasan', label: `Ulasan (${product.reviews})`, icon: '⭐' }
                            ].map((tab) => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`px-8 py-5 text-sm font-bold flex items-center gap-2 transition-all relative ${activeTab === tab.id ? 'text-[#76BA1B]' : 'text-gray-400 hover:text-gray-600'}`}
                                >
                                    <span>{tab.icon}</span>
                                    {tab.label}
                                    {activeTab === tab.id && (
                                        <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#76BA1B] rounded-full" />
                                    )}
                                </button>
                            ))}
                        </div>

                        {/* Tabs Content */}
                        <div className="p-8">
                            {activeTab === 'spesifikasi' ? (
                                <div className="space-y-0 text-sm">
                                    {product.specs.map((spec, index) => (
                                        <div key={index} className={`grid grid-cols-1 md:grid-cols-3 p-4 rounded-xl ${index % 2 === 0 ? 'bg-transparent' : 'bg-[#F0FDF4]/30'}`}>
                                            <div className="text-gray-500 font-medium md:col-span-1">{spec.label}</div>
                                            <div className="text-gray-900 font-bold md:col-span-2">{spec.value}</div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="py-10 text-center text-gray-400 font-medium">
                                    Bagian ulasan sedang dikembangkan...
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
