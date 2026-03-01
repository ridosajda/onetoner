"use client";

import React, { useState } from "react";
import {
    Plus,
    Search,
    Trash2,
    Eye,
    Image as ImageIcon,
    Upload,
    Maximize2,
    CheckCircle,
    XCircle,
    MoreHorizontal
} from "lucide-react";

const INITIAL_GALLERY = [
    { id: "1", title: "Showroom Jakarta Utara", group: "Lokasi", date: "2024-02-15", image: "/toner.png" },
    { id: "2", title: "Workshop Perbaikan", group: "Layanan", date: "2024-02-10", image: "/toner.png" },
    { id: "3", title: "Pengiriman Alat Berat", group: "Logistik", date: "2024-02-05", image: "/toner.png" },
    { id: "4", title: "Event Partnership Day", group: "Event", date: "2024-01-28", image: "/toner.png" },
    { id: "5", title: "Tim OneToner Pusat", group: "Internal", date: "2024-01-20", image: "/toner.png" },
    { id: "6", title: "Gudang Stok Baru", group: "Lokasi", date: "2024-01-15", image: "/toner.png" },
];

export default function AdminGaleriPage() {
    const [gallery] = useState(INITIAL_GALLERY);
    const [searchTerm, setSearchTerm] = useState("");

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-black text-slate-800 tracking-tight">Galeri Foto</h1>
                    <p className="text-slate-400 text-sm font-medium mt-1">Kelola portofolio foto dan dokumentasi kegiatan.</p>
                </div>
                <button className="flex items-center gap-2 px-6 py-3 bg-[#76BA1B] text-white font-bold rounded-2xl hover:bg-[#65a017] transition-all shadow-lg shadow-[#76BA1B]/20">
                    <Upload size={20} />
                    UNGGAH FOTO
                </button>
            </div>

            <div className="bg-white rounded-[40px] shadow-sm border border-slate-100 overflow-hidden">
                <div className="p-8 border-b border-slate-50 flex flex-col md:flex-row justify-between gap-6">
                    <div className="relative max-w-md w-full">
                        <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input
                            type="text"
                            placeholder="Cari foto..."
                            className="w-full pl-10 pr-4 py-3 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-[#76BA1B]/20 outline-none text-sm transition-all"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <div className="flex items-center gap-4">
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Kategori :</span>
                        <div className="flex gap-2">
                            {["Semua", "Lokasi", "Layanan", "Event"].map(cat => (
                                <button key={cat} className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${cat === 'Semua' ? 'bg-[#76BA1B] text-white shadow-md' : 'bg-slate-50 text-slate-400 hover:text-slate-600'}`}>
                                    {cat}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="p-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {/* Upload Placeholder Card */}
                    <div className="aspect-square rounded-[30px] border-2 border-dashed border-slate-100 flex flex-col items-center justify-center gap-3 text-slate-300 hover:border-[#76BA1B] hover:text-[#76BA1B] transition-all cursor-pointer group bg-slate-50/20">
                        <div className="w-12 h-12 rounded-full bg-slate-50 flex items-center justify-center group-hover:bg-[#76BA1B]/10 transition-colors">
                            <Plus size={24} />
                        </div>
                        <span className="text-xs font-black uppercase tracking-widest leading-none mt-1">DRAG & DROP</span>
                    </div>

                    {gallery.filter(item => item.title.toLowerCase().includes(searchTerm.toLowerCase())).map((item) => (
                        <div key={item.id} className="group relative aspect-square rounded-[30px] overflow-hidden bg-slate-100 shadow-sm hover:shadow-xl transition-all border border-slate-50">
                            <img src={item.image} alt={item.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />

                            {/* Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 p-6 flex flex-col justify-end translate-y-4 group-hover:translate-y-0">
                                <span className="text-[10px] font-black text-[#76BA1B] mb-1 uppercase tracking-widest">{item.group}</span>
                                <h3 className="text-white font-bold text-sm mb-4">{item.title}</h3>

                                <div className="flex gap-2">
                                    <button className="flex-grow flex items-center justify-center gap-2 py-2.5 bg-white text-slate-900 text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-[#76BA1B] hover:text-white transition-all shadow-lg">
                                        <Maximize2 size={12} /> LIHAT
                                    </button>
                                    <button className="w-10 h-10 flex items-center justify-center bg-red-500/20 text-red-500 hover:bg-red-500 hover:text-white rounded-xl transition-all backdrop-blur-md border border-red-500/30">
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                            </div>

                            {/* Info Badge top right */}
                            <div className="absolute top-4 right-4 bg-white/80 backdrop-blur-md rounded-xl p-2 opacity-0 group-hover:opacity-100 transition-all shadow-sm">
                                <MoreHorizontal size={16} className="text-slate-600" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Quick Summary Bar */}
            <div className="bg-slate-900 rounded-[35px] p-6 text-white flex flex-wrap justify-between items-center gap-6 shadow-2xl relative overflow-hidden">
                <div className="relative z-10 flex items-center gap-4">
                    <div className="bg-white/10 p-4 rounded-2xl">
                        <ImageIcon size={24} className="text-[#76BA1B]" />
                    </div>
                    <div>
                        <p className="text-xl font-black">{gallery.length} FOTO</p>
                        <p className="text-[10px] font-bold opacity-50 uppercase tracking-widest italic">Penyimpanan Terpakai: 12.4 MB / 100 MB</p>
                    </div>
                </div>
                <div className="relative z-10 flex gap-6 pr-4">
                    <div className="text-center">
                        <span className="text-[10px] font-black opacity-30 uppercase tracking-widest block mb-1">PUBLISHED</span>
                        <div className="flex items-center gap-1.5 text-green-400 font-bold"><CheckCircle size={14} /> 148</div>
                    </div>
                    <div className="text-center">
                        <span className="text-[10px] font-black opacity-30 uppercase tracking-widest block mb-1">FAILURE</span>
                        <div className="flex items-center gap-1.5 text-red-400 font-bold"><XCircle size={14} /> 0</div>
                    </div>
                </div>
                {/* Decorative Pattern */}
                <div className="absolute top-0 right-0 w-64 h-full bg-gradient-to-l from-white/5 to-transparent pointer-events-none" />
            </div>
        </div>
    );
}
