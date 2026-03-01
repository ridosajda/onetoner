"use client";

import React, { useState } from "react";
import {
    Users,
    Search,
    MessageSquare,
    Calendar,
    User,
    Mail,
    Phone,
    CheckCircle2,
    Clock,
    MoreVertical,
    ChevronDown,
    MapPin,
    ArrowRight
} from "lucide-react";

const INITIAL_MESSAGES = [
    {
        id: "1",
        name: "Andi Wijaya",
        company: "CV. Makmur Bersama",
        email: "andi@makmurbelajar.com",
        phone: "0812-3456-7890",
        message: "Kami tertarik untuk menjadi reseller toner di daerah Surabaya. Mohon info syarat dan ketentuannya.",
        date: "2024-02-28",
        time: "10:30",
        status: "New",
        location: "Surabaya"
    },
    {
        id: "2",
        name: "Siska Putri",
        company: "PT. Solo Print",
        email: "siska@soloprint.id",
        phone: "0856-9876-5432",
        message: "Halo, kami ingin menanyakan paket kemitraan untuk korporasi dengan kebutuhan rutin bulanan.",
        date: "2024-02-27",
        time: "14:15",
        status: "Read",
        location: "Solo"
    },
    {
        id: "3",
        name: "Budi Santoso",
        company: "Toko Alat Tulis Budi",
        email: "bud@atkbudi.com",
        phone: "0813-1122-3344",
        message: "Apakah tersedia paket dropship untuk produk toner compatible?",
        date: "2024-02-25",
        time: "09:00",
        status: "Replied",
        location: "Semarang"
    }
];

export default function AdminKemitraanPage() {
    const [messages] = useState(INITIAL_MESSAGES);
    const [selectedMessage, setSelectedMessage] = useState(INITIAL_MESSAGES[0]);

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-black text-slate-800 tracking-tight">Permohonan Kemitraan</h1>
                    <p className="text-slate-400 text-sm font-medium mt-1">Kelola calon mitra dan reseller OneToner.</p>
                </div>
                <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-2xl border border-slate-100 shadow-sm">
                    <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                    <span className="text-xs font-black text-slate-600 uppercase tracking-widest">{messages.filter(m => m.status === 'New').length} Pesan Baru</span>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 h-[calc(100vh-280px)] min-h-[500px]">
                {/* List Sidebar */}
                <div className="lg:col-span-1 bg-white rounded-3xl shadow-sm border border-slate-100 flex flex-col overflow-hidden">
                    <div className="p-6 border-b border-slate-50">
                        <div className="relative">
                            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                            <input
                                type="text"
                                placeholder="Cari nama atau perusahaan..."
                                className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-[#76BA1B]/20 outline-none text-sm transition-all"
                            />
                        </div>
                    </div>
                    <div className="flex-grow overflow-y-auto divide-y divide-slate-50">
                        {messages.map((m) => (
                            <button
                                key={m.id}
                                onClick={() => setSelectedMessage(m)}
                                className={`w-full text-left p-6 flex flex-col gap-2 transition-all hover:bg-slate-50 ${selectedMessage?.id === m.id ? 'bg-[#76BA1B]/5 border-r-2 border-[#76BA1B]' : ''}`}
                            >
                                <div className="flex justify-between items-start">
                                    <h3 className="font-bold text-slate-800 text-sm truncate">{m.company}</h3>
                                    {m.status === 'New' && <div className="w-2 h-2 bg-[#76BA1B] rounded-full"></div>}
                                </div>
                                <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium">
                                    <User size={12} className="text-slate-400" />
                                    {m.name}
                                </div>
                                <p className="text-xs text-slate-400 line-clamp-1 italic">"{m.message}"</p>
                                <div className="flex justify-between items-center mt-2">
                                    <span className={`text-[10px] font-black uppercase tracking-widest ${m.status === 'Replied' ? 'text-green-500' : 'text-slate-400'}`}>
                                        {m.status}
                                    </span>
                                    <span className="text-[10px] font-bold text-slate-300">{m.date}</span>
                                </div>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Message Detail Content */}
                <div className="lg:col-span-2 bg-white rounded-[40px] shadow-sm border border-slate-100 overflow-hidden flex flex-col relative">
                    {selectedMessage ? (
                        <>
                            <div className="p-8 border-b border-slate-50 flex justify-between items-start">
                                <div className="flex items-center gap-5">
                                    <div className="w-16 h-16 bg-slate-50 rounded-3xl flex items-center justify-center text-[#76BA1B]">
                                        <Users size={32} />
                                    </div>
                                    <div>
                                        <h2 className="text-xl font-black text-slate-800 tracking-tight">{selectedMessage.company}</h2>
                                        <p className="text-slate-400 text-sm font-bold flex items-center gap-2 mt-1 uppercase tracking-widest italic">
                                            <MapPin size={14} className="text-[#76BA1B]" />
                                            {selectedMessage.location}, Indonesia
                                        </p>
                                    </div>
                                </div>
                                <div className="flex gap-2">
                                    <button className="p-3 bg-slate-50 text-slate-400 hover:text-slate-700 rounded-2xl transition-all">
                                        <MoreVertical size={20} />
                                    </button>
                                </div>
                            </div>

                            <div className="p-8 flex-grow overflow-y-auto space-y-8">
                                <div className="grid grid-cols-2 gap-8">
                                    <div className="space-y-4 pt-4 border-t border-slate-50">
                                        <p className="text-[10px] font-black text-slate-300 uppercase tracking-[0.2em]">Data Persona</p>
                                        <div className="space-y-3">
                                            <div className="flex items-center gap-3">
                                                <div className="w-8 h-8 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400"><User size={16} /></div>
                                                <div>
                                                    <p className="text-[10px] font-black text-slate-400 leading-none">KONTAK PERSON</p>
                                                    <p className="text-sm font-bold text-slate-700">{selectedMessage.name}</p>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-3">
                                                <div className="w-8 h-8 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400"><Mail size={16} /></div>
                                                <div>
                                                    <p className="text-[10px] font-black text-slate-400 leading-none">EMAIL BISNIS</p>
                                                    <p className="text-sm font-bold text-slate-700 underline decoration-[#76BA1B]">{selectedMessage.email}</p>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-3">
                                                <div className="w-8 h-8 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400"><Phone size={16} /></div>
                                                <div>
                                                    <p className="text-[10px] font-black text-slate-400 leading-none">TELEPON / WA</p>
                                                    <p className="text-sm font-bold text-slate-700">{selectedMessage.phone}</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="space-y-4 pt-4 border-t border-slate-50">
                                        <p className="text-[10px] font-black text-slate-300 uppercase tracking-[0.2em]">Status Pengajuan</p>
                                        <div className="space-y-3">
                                            <div className="flex items-center gap-3">
                                                <div className="w-8 h-8 bg-[#76BA1B]/10 rounded-xl flex items-center justify-center text-[#76BA1B]"><Calendar size={16} /></div>
                                                <div>
                                                    <p className="text-[10px] font-black text-slate-400 leading-none">TANGGAL MASUK</p>
                                                    <p className="text-sm font-bold text-slate-700">{selectedMessage.date}, {selectedMessage.time}</p>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-3">
                                                <div className="w-8 h-8 bg-[#76BA1B]/10 rounded-xl flex items-center justify-center text-[#76BA1B]"><CheckCircle2 size={16} /></div>
                                                <div>
                                                    <p className="text-[10px] font-black text-slate-400 leading-none">STATUS TERKINI</p>
                                                    <p className="text-sm font-bold text-slate-700 uppercase tracking-widest">{selectedMessage.status}</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="bg-[#F8FAFC] p-8 rounded-[30px] border border-slate-100 relative group overflow-hidden">
                                    <div className="relative z-10">
                                        <div className="flex items-center gap-2 mb-4">
                                            <MessageSquare size={18} className="text-[#76BA1B]" />
                                            <h4 className="text-xs font-black text-slate-800 uppercase tracking-widest">Detail Pesan :</h4>
                                        </div>
                                        <p className="text-slate-600 font-medium leading-relaxed italic">
                                            "{selectedMessage.message}"
                                        </p>
                                    </div>
                                    <ChevronDown className="absolute right-8 top-8 text-slate-100" size={64} />
                                </div>

                                <div className="flex justify-end gap-3 pt-4">
                                    <button className="px-8 py-3 bg-white border border-slate-200 text-slate-600 font-black text-xs uppercase tracking-widest rounded-2xl hover:bg-slate-50 transition-all">
                                        ARSIPKAN
                                    </button>
                                    <button className="px-10 py-4 bg-[#76BA1B] text-white font-black text-xs uppercase tracking-[0.2em] rounded-2xl shadow-xl shadow-[#76BA1B]/20 hover:translate-x-1 hover:shadow-2xl transition-all flex items-center gap-3">
                                        BALAS PESAN <ArrowRight size={16} />
                                    </button>
                                </div>
                            </div>
                        </>
                    ) : (
                        <div className="h-full flex flex-col items-center justify-center text-slate-300 p-12 text-center">
                            <Users size={64} className="mb-4 opacity-20" />
                            <p className="font-bold uppercase tracking-[0.3em]">Pilih pesan untuk melihat detail</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
