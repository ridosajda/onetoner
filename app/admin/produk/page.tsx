"use client";

import React, { useState } from "react";
import {
    Plus,
    Search,
    Filter,
    Edit,
    Trash2,
    MoreVertical,
    ExternalLink,
    Package,
    AlertCircle,
    CheckCircle2
} from "lucide-react";

// Mock data based on the existing PRODUCTS in produk/page.tsx
const INITIAL_PRODUCTS = [
    {
        id: "1",
        image: "/toner.png",
        badge: "BARU",
        category: "UNIVERSAL - SPAREPART",
        title: "Drum Unit DR-2355 Brother Original",
        price: 450000,
        stockStatus: "Ready",
        stockCount: 12,
    },
    {
        id: "2",
        image: "/toner.png",
        badge: "BARU",
        category: "UNIVERSAL - SPAREPART",
        title: "HP 85A (CE285A) Black Toner Cartridge",
        price: 285000,
        stockStatus: "Ready",
        stockCount: 5,
    },
    {
        id: "3",
        image: "/toner.png",
        badge: "PROMO",
        category: "UNIVERSAL - SPAREPART",
        title: "HP 12A (Q2612A) Black LaserJet Toner",
        price: 195000,
        stockStatus: "Ready",
        stockCount: 20,
    }
];

export default function AdminProdukPage() {
    const [products, setProducts] = useState(INITIAL_PRODUCTS);
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-black text-slate-800 tracking-tight">Manajemen Produk</h1>
                    <p className="text-slate-400 text-sm font-medium mt-1">Kelola katalog produk OneToner Anda.</p>
                </div>
                <button
                    onClick={() => setIsAddModalOpen(true)}
                    className="flex items-center gap-2 px-6 py-3 bg-[#76BA1B] text-white font-bold rounded-2xl hover:bg-[#65a017] transition-all shadow-lg shadow-[#76BA1B]/20"
                >
                    <Plus size={20} />
                    TAMBAH PRODUK
                </button>
            </div>

            {/* List & Filtering */}
            <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
                <div className="p-6 border-b border-slate-50 flex flex-col md:flex-row justify-between gap-4">
                    <div className="relative flex-grow max-w-md">
                        <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input
                            type="text"
                            placeholder="Cari nama produk atau kategori..."
                            className="w-full pl-10 pr-4 py-3 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-[#76BA1B]/20 outline-none text-sm transition-all"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <div className="flex gap-2">
                        <button className="flex items-center gap-2 px-4 py-3 bg-white border border-slate-100 rounded-2xl text-slate-600 font-bold text-sm hover:bg-slate-50 transition-all">
                            <Filter size={18} />
                            FILTER
                        </button>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-slate-50/50 text-slate-400 text-[10px] uppercase font-black tracking-widest px-6 whitespace-nowrap">
                                <th className="px-6 py-4">PRODUK</th>
                                <th className="px-6 py-4">KATEGORI</th>
                                <th className="px-6 py-4">HARGA</th>
                                <th className="px-6 py-4">STOK</th>
                                <th className="px-6 py-4 text-center">AKSI</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {products.filter(p => p.title.toLowerCase().includes(searchTerm.toLowerCase())).map((product) => (
                                <tr key={product.id} className="group hover:bg-slate-50/80 transition-colors">
                                    <td className="px-6 py-5">
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center p-2">
                                                <img src={product.image} alt={product.title} className="max-w-full max-h-full object-contain" />
                                            </div>
                                            <div>
                                                <p className="font-bold text-slate-800 text-sm mb-0.5">{product.title}</p>
                                                <div className="flex items-center gap-2">
                                                    <span className="text-[10px] font-black text-[#76BA1B] bg-[#76BA1B]/10 px-1.5 py-0.5 rounded leading-none">
                                                        {product.badge}
                                                    </span>
                                                    <span className="text-[10px] text-slate-400 font-bold">ID: #{product.id}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-5">
                                        <span className="text-xs font-bold text-slate-500">{product.category}</span>
                                    </td>
                                    <td className="px-6 py-5">
                                        <p className="font-black text-slate-800 text-sm">Rp {product.price.toLocaleString("id-ID")}</p>
                                    </td>
                                    <td className="px-6 py-5">
                                        <div className="flex flex-col gap-1">
                                            <div className="flex items-center gap-1.5">
                                                {product.stockCount > 5 ? (
                                                    <CheckCircle2 size={14} className="text-green-500" />
                                                ) : (
                                                    <AlertCircle size={14} className="text-orange-500" />
                                                )}
                                                <span className={`text-xs font-bold ${product.stockCount > 5 ? "text-slate-600" : "text-orange-600"}`}>
                                                    {product.stockCount} Tersisa
                                                </span>
                                            </div>
                                            <div className="h-1 w-20 bg-slate-100 rounded-full overflow-hidden">
                                                <div
                                                    className={`h-full rounded-full ${product.stockCount > 5 ? "bg-green-500" : "bg-orange-500"}`}
                                                    style={{ width: `${Math.min(100, (product.stockCount / 20) * 100)}%` }}
                                                />
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-5">
                                        <div className="flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button className="p-2 text-slate-400 hover:text-[#76BA1B] hover:bg-[#76BA1B]/10 rounded-lg transition-all">
                                                <Edit size={18} />
                                            </button>
                                            <button className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all">
                                                <Trash2 size={18} />
                                            </button>
                                            <button className="p-2 text-slate-400 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition-all">
                                                <MoreVertical size={18} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Footer / Pagination Placeholder */}
                <div className="p-6 border-t border-slate-50 flex justify-between items-center text-xs font-bold text-slate-400 uppercase tracking-widest">
                    <span>Menampilkan {products.length} Produk</span>
                    <div className="flex gap-2">
                        <button className="px-3 py-1 bg-slate-100 text-slate-400 rounded-lg disabled:opacity-50" disabled>Previous</button>
                        <button className="px-3 py-1 bg-[#76BA1B] text-white rounded-lg">1</button>
                        <button className="px-3 py-1 bg-slate-100 text-slate-500 rounded-lg">Next</button>
                    </div>
                </div>
            </div>

            {/* Quick Stats at Bottom */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-3xl border border-slate-100 flex items-center gap-4 shadow-sm">
                    <div className="bg-[#76BA1B]/10 p-3 rounded-2xl text-[#76BA1B]">
                        <Package size={24} />
                    </div>
                    <div>
                        <p className="text-3xl font-black text-slate-800">14</p>
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Kategori Aktif</p>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-3xl border border-slate-100 flex items-center gap-4 shadow-sm">
                    <div className="bg-blue-500/10 p-3 rounded-2xl text-blue-500">
                        <AlertCircle size={24} />
                    </div>
                    <div>
                        <p className="text-3xl font-black text-slate-800">3</p>
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Stok Menipis</p>
                    </div>
                </div>
                <div className="bg-slate-800 p-6 rounded-3xl flex items-center justify-between text-white shadow-xl shadow-slate-200 group cursor-pointer overflow-hidden relative">
                    <div className="relative z-10">
                        <p className="font-bold mb-1 opacity-80">Lihat Toko</p>
                        <p className="text-sm font-medium">Buka halaman publik produk</p>
                    </div>
                    <div className="relative z-10 p-3 rounded-2xl bg-white/10 group-hover:bg-white/20 transition-all text-white">
                        <ExternalLink size={24} />
                    </div>
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16 blur-xl" />
                </div>
            </div>
        </div>
    );
}
