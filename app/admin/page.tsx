"use client";

import React from "react";
import {
    Users,
    ShoppingBag,
    TrendingUp,
    Clock,
    Eye,
    ChevronUp,
    ChevronDown,
    ArrowRight
} from "lucide-react";

export default function AdminDashboard() {
    const stats = [
        { name: "Total Produk", value: "148", change: "+12%", trend: "up", icon: ShoppingBag, color: "bg-blue-500" },
        { name: "Pesanan Baru", value: "24", change: "+8%", trend: "up", icon: ShoppingBag, color: "bg-[#76BA1B]" },
        { name: "Mitra Menunggu", value: "7", change: "-2", trend: "down", icon: Users, color: "bg-orange-500" },
        { name: "Pelamar Karir", value: "32", change: "+5", trend: "up", icon: Users, color: "bg-purple-500" },
    ];

    const recentActivities = [
        { id: 1, type: "MITRA", content: "CV. Jaya Mandiri mengirim permohonan kemitraan baru.", time: "2 menit yang lalu" },
        { id: 2, type: "ORDER", content: "Pesanan baru HP 85A Toner oleh Bpk. Budi - Jakarta.", time: "15 menit yang lalu" },
        { id: 3, type: "KARIR", content: "Ahmad Subarjo melamar untuk posisi Teknisi Printer.", time: "1 jam yang lalu" },
        { id: 4, type: "PRODUK", content: "Stok Catridge DR-2355 menipis (Sisa 3 unit).", time: "3 jam yang lalu" },
    ];

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-black text-slate-800 tracking-tight">Overview Dashboard</h1>
                <p className="text-slate-400 text-sm font-medium mt-1">Selamat datang kembali, Admin OneToner.</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat) => (
                    <div key={stat.name} className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                        <div className="flex justify-between items-start mb-4">
                            <div className={`${stat.color} p-3 rounded-2xl text-white shadow-lg shadow-${stat.color.split('-')[1]}-100`}>
                                <stat.icon size={24} />
                            </div>
                            <div className={`flex items-center gap-1 text-xs font-bold ${stat.trend === 'up' ? 'text-green-500' : 'text-red-500'}`}>
                                {stat.change}
                                {stat.trend === 'up' ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                            </div>
                        </div>
                        <h3 className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-1">{stat.name}</h3>
                        <p className="text-3xl font-black text-slate-800">{stat.value}</p>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Recent Activities */}
                <div className="lg:col-span-2 bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
                    <div className="p-6 border-b border-slate-50 flex justify-between items-center">
                        <h2 className="font-bold text-slate-800">Aktivitas Terbaru</h2>
                        <button className="text-xs font-black text-[#76BA1B] hover:underline flex items-center gap-1">
                            LIHAT SEMUA <ArrowRight size={14} />
                        </button>
                    </div>
                    <div className="divide-y divide-slate-50">
                        {recentActivities.map((activity) => (
                            <div key={activity.id} className="p-6 flex items-start gap-4 hover:bg-slate-50 transition-colors group">
                                <div className="mt-1 w-2 h-2 rounded-full bg-[#76BA1B] ring-4 ring-[#76BA1B]/10 shrink-0" />
                                <div className="flex-grow">
                                    <div className="flex justify-between mb-1">
                                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{activity.type}</span>
                                        <span className="text-[10px] font-bold text-slate-300">{activity.time}</span>
                                    </div>
                                    <p className="text-sm font-semibold text-slate-600 group-hover:text-slate-800 transition-colors">
                                        {activity.content}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Quick Info / Stats */}
                <div className="space-y-6">
                    <div className="bg-[#76BA1B] rounded-3xl p-6 text-white shadow-xl shadow-[#76BA1B]/20 relative overflow-hidden">
                        <div className="relative z-10">
                            <h3 className="font-bold mb-1 opacity-80">Traffic Website</h3>
                            <p className="text-3xl font-black mb-4">12,482</p>
                            <div className="flex items-center gap-2 text-xs font-bold bg-white/20 w-fit px-3 py-1.5 rounded-full">
                                <Eye size={14} />
                                +15% Dari Bulan Lalu
                            </div>
                        </div>
                        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-2xl" />
                    </div>

                    <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
                        <h3 className="font-bold text-slate-800 mb-4">Target Penjualan</h3>
                        <div className="space-y-4">
                            <div>
                                <div className="flex justify-between text-xs font-bold mb-2">
                                    <span className="text-slate-400">TONER CARTRIDGE</span>
                                    <span className="text-[#76BA1B]">85%</span>
                                </div>
                                <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                                    <div className="h-full bg-[#76BA1B] rounded-full" style={{ width: '85%' }} />
                                </div>
                            </div>
                            <div>
                                <div className="flex justify-between text-xs font-bold mb-2">
                                    <span className="text-slate-400">SPAREPART</span>
                                    <span className="text-blue-500">62%</span>
                                </div>
                                <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                                    <div className="h-full bg-blue-500 rounded-full" style={{ width: '62%' }} />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
