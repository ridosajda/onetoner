"use client";

import React, { useState } from "react";
import {
    Search,
    Filter,
    MoreVertical,
    CheckCircle2,
    Clock,
    XCircle,
    Download,
    Eye,
    Trash2,
    Calendar,
    User,
    Smartphone,
    Printer,
    MapPin
} from "lucide-react";
import { motion } from "framer-motion";

const MOCK_BOOKINGS = [
    {
        id: "SVC-2024-001",
        customer: "Budi Santoso",
        phone: "081234567890",
        service: "General Service",
        brand: "Epson",
        model: "L3110",
        status: "PENDING",
        date: "2024-03-02",
        area: "Jakarta Selatan"
    },
    {
        id: "SVC-2024-002",
        customer: "Sari Wijaya",
        phone: "089876543210",
        service: "Repair Service",
        brand: "Canon",
        model: "Pixma MG2570",
        status: "IN_PROGRESS",
        date: "2024-03-01",
        area: "Depok"
    },
    {
        id: "SVC-2024-003",
        customer: "PT. Maju Mundur",
        phone: "081122334455",
        service: "Premium Service",
        brand: "HP",
        model: "LaserJet Pro M15w",
        status: "COMPLETED",
        date: "2024-02-28",
        area: "Tangerang"
    },
    {
        id: "SVC-2024-004",
        customer: "Andi Pratama",
        phone: "085566778899",
        service: "Repair Service",
        brand: "Brother",
        model: "DCP-T510W",
        status: "CANCELLED",
        date: "2024-02-27",
        area: "Bekasi"
    }
];

export default function ServiceAdminPage() {
    const [searchTerm, setSearchTerm] = useState("");

    const getStatusColor = (status: string) => {
        switch (status) {
            case "COMPLETED": return "bg-green-50 text-green-600 border-green-100";
            case "PENDING": return "bg-orange-50 text-orange-600 border-orange-100";
            case "IN_PROGRESS": return "bg-blue-50 text-blue-600 border-blue-100";
            case "CANCELLED": return "bg-red-50 text-red-600 border-red-100";
            default: return "bg-slate-50 text-slate-600 border-slate-100";
        }
    };

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-black text-slate-800 tracking-tight">Booking Service</h1>
                    <p className="text-slate-400 text-sm font-medium mt-1">Kelola permohonan service printer pelanggan.</p>
                </div>
                <div className="flex gap-3">
                    <button className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-50 transition-colors">
                        <Download size={18} />
                        Export Data
                    </button>
                </div>
            </div>

            {/* Filters and Search */}
            <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex flex-col md:flex-row gap-4">
                <div className="relative flex-grow">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input
                        type="text"
                        placeholder="Cari pelanggan, ID, atau model printer..."
                        className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border-none rounded-xl text-sm font-medium focus:ring-2 focus:ring-[#76BA1B]/20 outline-none"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <div className="flex gap-2">
                    <button className="flex items-center gap-2 px-4 py-2.5 bg-slate-50 border-none rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-100 transition-colors">
                        <Filter size={18} />
                        Filter
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2.5 bg-slate-50 border-none rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-100 transition-colors">
                        Urutkan
                    </button>
                </div>
            </div>

            {/* Bookings Table */}
            <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-slate-50 bg-slate-50/50">
                                <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">ID / TANGGAL</th>
                                <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">PELANGGAN</th>
                                <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">LAYANAN & PRINTER</th>
                                <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">AREA</th>
                                <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">STATUS</th>
                                <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">AKSI</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {MOCK_BOOKINGS.filter(b =>
                                b.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
                                b.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                                b.model.toLowerCase().includes(searchTerm.toLowerCase())
                            ).map((booking) => (
                                <tr key={booking.id} className="hover:bg-slate-50/50 transition-colors group">
                                    <td className="px-6 py-6">
                                        <div className="flex flex-col">
                                            <span className="text-xs font-black text-slate-800 mb-1">{booking.id}</span>
                                            <div className="flex items-center gap-1.5 text-[11px] text-slate-400 font-bold">
                                                <Calendar size={12} />
                                                {booking.date}
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-6">
                                        <div className="flex items-center gap-3">
                                            <div className="w-9 h-9 bg-slate-100 rounded-xl flex items-center justify-center text-slate-500 font-bold text-xs uppercase">
                                                {booking.customer.charAt(0)}
                                            </div>
                                            <div className="flex flex-col">
                                                <span className="text-sm font-bold text-slate-800">{booking.customer}</span>
                                                <div className="flex items-center gap-1.5 text-[11px] text-slate-400 font-bold">
                                                    <Smartphone size={12} />
                                                    {booking.phone}
                                                </div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-6">
                                        <div className="flex flex-col">
                                            <span className="text-xs font-black text-[#76BA1B] mb-1">{booking.service}</span>
                                            <div className="flex items-center gap-1.5 text-[11px] text-slate-400 font-bold uppercase tracking-tighter">
                                                <Printer size={12} />
                                                {booking.brand} {booking.model}
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-6">
                                        <div className="flex items-center gap-1.5 text-xs text-slate-600 font-bold">
                                            <MapPin size={14} className="text-slate-400" />
                                            {booking.area}
                                        </div>
                                    </td>
                                    <td className="px-6 py-6">
                                        <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-black border tracking-wider ${getStatusColor(booking.status)}`}>
                                            {booking.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-6 text-right">
                                        <div className="flex items-center justify-end gap-2">
                                            <button className="p-2 text-slate-400 hover:text-blue-500 hover:bg-blue-50 rounded-lg transition-all" title="Lihat Detail">
                                                <Eye size={18} />
                                            </button>
                                            <button className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all" title="Hapus">
                                                <Trash2 size={18} />
                                            </button>
                                            <button className="p-2 text-slate-400 hover:text-slate-800 rounded-lg transition-all">
                                                <MoreVertical size={18} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Pagination Placeholder */}
                <div className="p-6 border-t border-slate-50 flex items-center justify-between">
                    <p className="text-xs font-bold text-slate-400">Menampilkan 4 dari 4 booking</p>
                    <div className="flex gap-2">
                        <button className="px-4 py-2 border border-slate-200 rounded-xl text-xs font-black text-slate-400 disabled:opacity-50 cursor-not-allowed">SEBELUMNYA</button>
                        <button className="px-4 py-2 border border-slate-200 rounded-xl text-xs font-black text-slate-400 disabled:opacity-50 cursor-not-allowed">SELANJUTNYA</button>
                    </div>
                </div>
            </div>
        </div>
    );
}
