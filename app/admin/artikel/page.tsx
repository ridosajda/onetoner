"use client";

import React, { useState } from "react";
import {
    Plus,
    Search,
    Edit,
    Trash2,
    Eye,
    FileText,
    Calendar,
    User,
    CheckCircle,
    Clock,
    MoreHorizontal
} from "lucide-react";

const INITIAL_ARTICLES = [
    {
        id: "1",
        title: "Tips Merawat Printer Agar Awet dan Tahan Lama",
        category: "Edukasi",
        author: "Admin OneToner",
        date: "2024-02-28",
        status: "Published",
        views: 1240
    },
    {
        id: "2",
        title: "Perbandingan Toner Original vs Compatible",
        category: "Tips & Trik",
        author: "Admin OneToner",
        date: "2024-02-25",
        status: "Draft",
        views: 0
    },
    {
        id: "3",
        title: "Mengenal Jenis-Jenis Catridge Printer Brother",
        category: "Produk",
        author: "Admin OneToner",
        date: "2024-02-20",
        status: "Published",
        views: 856
    }
];

export default function AdminArtikelPage() {
    const [articles] = useState(INITIAL_ARTICLES);
    const [searchTerm, setSearchTerm] = useState("");

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-black text-slate-800 tracking-tight">Kelola Artikel</h1>
                    <p className="text-slate-400 text-sm font-medium mt-1">Tulis dan publikasikan konten edukasi untuk pelanggan.</p>
                </div>
                <button className="flex items-center gap-2 px-6 py-3 bg-[#76BA1B] text-white font-bold rounded-2xl hover:bg-[#65a017] transition-all shadow-lg shadow-[#76BA1B]/20">
                    <Plus size={20} />
                    BUAT ARTIKEL BARU
                </button>
            </div>

            <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
                <div className="p-6 border-b border-slate-50">
                    <div className="relative max-w-md">
                        <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input
                            type="text"
                            placeholder="Cari judul artikel..."
                            className="w-full pl-10 pr-4 py-3 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-[#76BA1B]/20 outline-none text-sm transition-all"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-slate-50/50 text-slate-400 text-[10px] uppercase font-black tracking-widest px-6 whitespace-nowrap">
                                <th className="px-6 py-4 text-center">STATUS</th>
                                <th className="px-6 py-4">ARTIKEL</th>
                                <th className="px-6 py-4">KATEGORI</th>
                                <th className="px-6 py-4">PENULIS / TANGGAL</th>
                                <th className="px-6 py-4 text-center">AKSI</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {articles.filter(a => a.title.toLowerCase().includes(searchTerm.toLowerCase())).map((article) => (
                                <tr key={article.id} className="group hover:bg-slate-50/80 transition-colors">
                                    <td className="px-6 py-5 text-center">
                                        <div className="flex justify-center">
                                            {article.status === "Published" ? (
                                                <div className="flex items-center gap-1 text-green-600 bg-green-50 px-2 py-1 rounded-full text-[10px] font-black uppercase ring-1 ring-green-100">
                                                    <CheckCircle size={10} />
                                                    PUBLISHED
                                                </div>
                                            ) : (
                                                <div className="flex items-center gap-1 text-slate-400 bg-slate-50 px-2 py-1 rounded-full text-[10px] font-black uppercase ring-1 ring-slate-100">
                                                    <Clock size={10} />
                                                    DRAFT
                                                </div>
                                            )}
                                        </div>
                                    </td>
                                    <td className="px-6 py-5 max-w-xs md:max-w-md">
                                        <p className="font-bold text-slate-800 text-sm line-clamp-1 group-hover:text-[#76BA1B] transition-colors">{article.title}</p>
                                        <div className="flex items-center gap-3 mt-1.5 text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                                            <span className="flex items-center gap-1"><Eye size={12} /> {article.views} Views</span>
                                            <span className="w-1 h-1 bg-slate-200 rounded-full"></span>
                                            <span className="flex items-center gap-1"><FileText size={12} /> 1.2k Kata</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-5 whitespace-nowrap">
                                        <span className="text-xs font-bold text-slate-500 bg-slate-100 px-2 py-1 rounded-lg">{article.category}</span>
                                    </td>
                                    <td className="px-6 py-5 whitespace-nowrap">
                                        <div className="flex flex-col gap-0.5">
                                            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700">
                                                <User size={12} className="text-[#76BA1B]" />
                                                {article.author}
                                            </div>
                                            <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                                                <Calendar size={12} />
                                                {article.date}
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-5">
                                        <div className="flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button className="p-2 text-slate-400 hover:text-[#76BA1B] hover:bg-[#76BA1B]/10 rounded-lg transition-all" title="Edit">
                                                <Edit size={18} />
                                            </button>
                                            <button className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all" title="Hapus">
                                                <Trash2 size={18} />
                                            </button>
                                            <button className="p-2 text-slate-400 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition-all">
                                                <MoreHorizontal size={18} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Simple Grid Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-[#1E293B] p-8 rounded-[40px] text-white overflow-hidden relative group">
                    <div className="relative z-10 flex justify-between items-center mb-6">
                        <div className="bg-white/10 p-4 rounded-3xl">
                            <FileText size={32} className="text-[#76BA1B]" />
                        </div>
                        <div className="text-right">
                            <p className="text-4xl font-black">24</p>
                            <p className="text-xs font-bold opacity-50 uppercase tracking-wider">Total Artikel</p>
                        </div>
                    </div>
                    <div className="relative z-10 bg-white/5 rounded-3xl p-5 border border-white/10 group-hover:bg-white/10 transition-all cursor-pointer">
                        <p className="text-sm font-bold mb-1">Mulai Menulis Artikel Baru</p>
                        <p className="text-xs opacity-60">Insight dan tips terbaru untuk pelanggan setia OneToner.</p>
                    </div>
                    {/* Decorative Blur */}
                    <div className="absolute top-0 right-0 w-48 h-48 bg-[#76BA1B]/20 rounded-full -mr-24 -mt-24 blur-3xl transition-all group-hover:bg-[#76BA1B]/30" />
                </div>

                <div className="bg-white p-8 rounded-[40px] border border-slate-100 flex flex-col justify-between shadow-sm">
                    <div>
                        <h3 className="text-lg font-black text-slate-800 mb-2">Performa Konten</h3>
                        <p className="text-sm text-slate-400 font-medium">Statistik pembaca artikel Anda bulan ini.</p>
                    </div>
                    <div className="mt-6 space-y-4">
                        <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-slate-400">TOTAL PEMBACA</span>
                            <span className="text-lg font-black text-slate-800 tracking-tight">8,245 <span className="text-xs text-green-500">+12%</span></span>
                        </div>
                        <div className="h-2 w-full bg-slate-50 rounded-full overflow-hidden">
                            <div className="h-full bg-[#76BA1B] rounded-full" style={{ width: '75%' }} />
                        </div>
                        <p className="text-[10px] text-slate-300 font-bold uppercase tracking-widest text-center">Data diperbarui secara realtime</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
