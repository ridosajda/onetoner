"use client";

import React, { useState } from "react";
import {
    Search,
    Filter,
    MoreHorizontal,
    Eye,
    Trash2,
    Mail,
    User,
    Calendar,
    MessageSquare,
    CheckCircle2,
    Clock,
    AlertCircle
} from "lucide-react";
import { motion } from "framer-motion";

const MOCK_MESSAGES = [
    {
        id: "msg-1",
        name: "Budi Santoso",
        email: "budi.s@gmail.com",
        subject: "Tanya Harga Toner HP M15w",
        message: "Halo, saya mau tanya harga toner untuk HP Laserjet M15w yang original berapa ya? Dan apakah ready stock?",
        date: "2024-03-01 10:30",
        status: "unread"
    },
    {
        id: "msg-2",
        name: "Siska Putri",
        email: "siska.p@perusahaan.co.id",
        subject: "Kerjasama Maintenance Kantor",
        message: "Selamat siang admin OneToner. Perusahaan kami sedang mencari vendor untuk maintenance printer rutin di kantor kami (daerah Jakarta Selatan). Apakah bisa kirimkan company profile dan price list?",
        date: "2024-02-29 14:15",
        status: "read"
    },
    {
        id: "msg-3",
        name: "Andi Wijaya",
        email: "andi.wijaya@outlook.com",
        subject: "Printer Epson L3110 Bergaris",
        message: "Printer saya Epson L3110 hasilnya bergaris padahal sudah head cleaning berkali-kali. Estimasi biaya perbaikannya berapa ya?",
        date: "2024-02-28 09:00",
        status: "responded"
    },
    {
        id: "msg-4",
        name: "Rina Amelia",
        email: "rina.am@yahoo.com",
        subject: "Komplain Hasil Cetak",
        message: "Mohon bantuannya, printer yang kemarin baru diservis hasilnya masih kurang tajam. Kapan bisa dicek kembali?",
        date: "2024-02-27 16:45",
        status: "unread"
    }
];

export default function AdminContactPage() {
    const [messages, setMessages] = useState(MOCK_MESSAGES);
    const [searchTerm, setSearchTerm] = useState("");

    const getStatusStyles = (status: string) => {
        switch (status) {
            case "unread":
                return "bg-amber-100 text-amber-700 border-amber-200";
            case "read":
                return "bg-blue-100 text-blue-700 border-blue-200";
            case "responded":
                return "bg-emerald-100 text-emerald-700 border-emerald-200";
            default:
                return "bg-slate-100 text-slate-700 border-slate-200";
        }
    };

    const getStatusIcon = (status: string) => {
        switch (status) {
            case "unread":
                return <AlertCircle size={14} />;
            case "read":
                return <Clock size={14} />;
            case "responded":
                return <CheckCircle2 size={14} />;
            default:
                return null;
        }
    };

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-black text-slate-800 tracking-tight">Pesan Kontak</h1>
                    <p className="text-slate-500 font-medium text-sm">Kelola semua pesan yang masuk dari halaman Hubungi Kami</p>
                </div>
                <div className="flex items-center gap-3">
                    <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-slate-600 font-bold text-sm hover:bg-slate-50 transition-all">
                        <Filter size={18} />
                        Filter
                    </button>
                </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-2xl border border-slate-200">
                    <div className="flex items-center justify-between mb-4">
                        <div className="p-2 bg-amber-50 rounded-lg text-amber-600">
                            <Mail size={20} />
                        </div>
                    </div>
                    <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">Belum Dibaca</p>
                    <h3 className="text-2xl font-black text-slate-800">2</h3>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-slate-200">
                    <div className="flex items-center justify-between mb-4">
                        <div className="p-2 bg-[#76BA1B]/10 rounded-lg text-[#76BA1B]">
                            <MessageSquare size={20} />
                        </div>
                    </div>
                    <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">Total Pesan</p>
                    <h3 className="text-2xl font-black text-slate-800">48</h3>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-slate-200">
                    <div className="flex items-center justify-between mb-4">
                        <div className="p-2 bg-blue-50 rounded-lg text-blue-600">
                            <CheckCircle2 size={20} />
                        </div>
                    </div>
                    <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">Sudah Dibalas</p>
                    <h3 className="text-2xl font-black text-slate-800">42</h3>
                </div>
            </div>

            {/* Main Content Table */}
            <div className="bg-white rounded-[32px] border border-slate-200 shadow-sm overflow-hidden">
                <div className="p-6 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="relative w-full md:w-96">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input
                            type="text"
                            placeholder="Cari nama, email, atau subjek..."
                            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border-none rounded-2xl outline-none focus:ring-2 focus:ring-[#76BA1B]/20 text-sm font-medium"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-slate-50/50">
                                <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">Pengirim</th>
                                <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">Subjek</th>
                                <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase tracking-widest text-center">Status</th>
                                <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase tracking-widest text-right">Aksi</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {messages.map((item) => (
                                <tr key={item.id} className="hover:bg-slate-50/50 transition-colors group">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 shrink-0">
                                                <User size={20} />
                                            </div>
                                            <div>
                                                <p className="font-bold text-slate-800">{item.name}</p>
                                                <p className="text-xs text-slate-500">{item.email}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <p className="font-bold text-slate-800 text-sm truncate max-w-[200px]">{item.subject}</p>
                                        <p className="text-[10px] text-slate-400 flex items-center gap-1 mt-1 font-bold italic">
                                            <Calendar size={10} />
                                            {item.date}
                                        </p>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex justify-center">
                                            <span className={`px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border flex items-center gap-1.5 ${getStatusStyles(item.status)}`}>
                                                {getStatusIcon(item.status)}
                                                {item.status}
                                            </span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex items-center justify-end gap-2">
                                            <button className="p-2 text-slate-400 hover:text-[#76BA1B] hover:bg-[#76BA1B]/10 rounded-lg transition-all">
                                                <Eye size={18} />
                                            </button>
                                            <button className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all">
                                                <Trash2 size={18} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
