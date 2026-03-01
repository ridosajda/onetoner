"use client";

import Image from "next/image";
import Link from "next/link";
import { Star, Check, ShoppingCart, MessageCircle } from "lucide-react";

interface ProductProps {
    id: string | number;
    image: string;
    badge?: string;
    category: string;
    title: string;
    rating: number;
    reviews: number;
    features: string[];
    oldPrice: number;
    price: number;
    discount: number;
    description: string;
    stockStatus: string;
}

export default function ProductCard({
    id,
    image,
    badge,
    category,
    title,
    rating,
    reviews,
    features,
    oldPrice,
    price,
    discount,
    description,
    stockStatus,
}: ProductProps) {
    return (
        <div className="bg-white rounded-[20px] shadow-sm border border-gray-100 overflow-hidden flex flex-col group hover:shadow-xl hover:-translate-y-1 transition-all duration-500">
            {/* Image Section */}
            <div className="relative aspect-[4/3] p-4 flex items-center justify-center overflow-hidden transition-colors duration-500">
                {/* Colorful background circles for depth */}
                <div className="absolute inset-0 bg-[#F8F9FA] group-hover:bg-[#F0FDF4] transition-colors duration-500" />
                <div className="absolute -top-12 -right-12 w-32 h-32 bg-[#DCFCE7] rounded-full blur-2xl opacity-0 group-hover:opacity-60 transition-opacity duration-700" />
                <div className="absolute -bottom-12 -left-12 w-32 h-32 bg-[#E0F2FE] rounded-full blur-2xl opacity-0 group-hover:opacity-60 transition-opacity duration-700 delay-100" />

                {badge && (
                    <div className="absolute top-4 left-4 z-10">
                        <span className="bg-[#E11D48] text-white text-[10px] font-bold px-2 py-1 rounded-md">
                            {badge}
                        </span>
                    </div>
                )}
                <div className="relative z-10 transition-transform duration-500 group-hover:scale-110">
                    <Image
                        src={image}
                        alt={title}
                        width={300}
                        height={200}
                        className="object-contain"
                    />
                </div>
            </div>

            {/* Content Section */}
            <div className="p-5 flex flex-col flex-grow">
                <div className="mb-2">
                    <span className="text-[#22C55E] text-[10px] font-bold uppercase tracking-wider bg-[#F0FDF4] px-2 py-1 rounded-md">
                        {category}
                    </span>
                </div>

                <h3 className="font-bold text-gray-900 text-sm md:text-base mb-2 line-clamp-2 leading-tight">
                    {title}
                </h3>

                {/* Rating */}
                <div className="flex items-center gap-1 mb-3">
                    <div className="flex text-yellow-400">
                        {[...Array(5)].map((_, i) => (
                            <Star
                                key={i}
                                size={12}
                                fill={i < Math.floor(rating) ? "currentColor" : "none"}
                                className={i < Math.floor(rating) ? "" : "text-gray-300"}
                            />
                        ))}
                    </div>
                    <span className="text-[11px] font-bold text-gray-800">{rating}</span>
                    <span className="text-[11px] text-gray-400">({reviews} ulasan)</span>
                </div>

                {/* Features Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className="flex items-center gap-1 bg-[#F0FDF4] text-[#22C55E] text-[10px] px-2 py-1 rounded-full border border-[#DCFCE7]"
                        >
                            <Check size={10} />
                            <span>{feature}</span>
                        </div>
                    ))}
                </div>

                {/* Price Section */}
                <div className="mt-auto">
                    <div className="flex items-center gap-2 mb-1">
                        <span className="text-gray-400 text-xs line-through">
                            Rp {oldPrice.toLocaleString("id-ID")}
                        </span>
                        <span className="bg-[#FFF1F2] text-[#E11D48] text-[10px] font-bold px-1.5 py-0.5 rounded">
                            -{discount}%
                        </span>
                    </div>
                    <div className="text-[#E11D48] font-bold text-lg">
                        Rp {price.toLocaleString("id-ID")}
                    </div>
                    <p className="text-[10px] text-gray-400 mt-1">{description}</p>
                </div>

                {/* Stock Status */}
                <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-50">
                    <span className="text-[11px] text-gray-500 font-medium">Stok</span>
                    <div className="flex items-center gap-1 text-[#22C55E] text-[11px] font-bold">
                        <Check size={12} />
                        <span>{stockStatus}</span>
                    </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2 mt-4">
                    <Link href={`/produk/${id}`} className="flex-grow cursor-pointer">
                        <button className="w-full bg-[#22C55E] hover:bg-[#16A34A] active:scale-95 text-white text-xs font-bold py-3 rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer hover:scale-[1.02] shadow-sm hover:shadow-md">
                            Pesan Sekarang
                        </button>
                    </Link>
                    <button className="bg-[#22C55E] hover:bg-[#16A34A] active:scale-90 text-white p-3 rounded-xl transition-all cursor-pointer hover:scale-[1.05] shadow-sm hover:shadow-md">
                        <MessageCircle size={18} />
                    </button>
                </div>

                <div className="mt-4 text-center">
                    <p className="text-[10px] text-[#E11D48] font-medium italic">
                        Cetak lebih bersih, lebih lama!
                    </p>
                </div>
            </div>
        </div>
    );
}
