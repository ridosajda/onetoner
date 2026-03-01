"use client";

import React, { useState } from "react";
import {
    Plus,
    Search,
    Briefcase,
    Users,
    Calendar,
    MapPin,
    Clock,
    MoreVertical,
    CheckCircle,
    Eye,
    ChevronRight,
    ArrowUpRight,
    FileText,
    Mail,
    Phone,
    Edit,
    Trash2
} from "lucide-react";

const INITIAL_JOBS = [
    { id: "1", title: "Teknisi Printer Senior", department: "Technical", location: "Surabaya", type: "Full-Time", status: "Open", applicants: 12 },
    { id: "2", title: "Staff Administrasi", department: "Admin & Finance", location: "Jakarta", type: "Full-Time", status: "Open", applicants: 45 },
    { id: "3", title: "Sales Executive", department: "Marketing", location: "Medan", type: "Full-Time", status: "Closed", applicants: 8 },
];

const INITIAL_APPLICANTS = [
    { id: "1", name: "Rizky Ramadhan", position: "Staff Administrasi", status: "New", date: "2024-02-28", email: "rizky@gmail.com", phone: "0812-3333-4444" },
    { id: "2", name: "Maya Sari", position: "Staff Administrasi", status: "Review", date: "2024-02-27", email: "maya@yahoo.com", phone: "0856-7777-8888" },
    { id: "3", name: "Deni Irawan", position: "Teknisi Printer", status: "Interview", date: "2024-02-25", email: "deni@outlook.com", phone: "0813-9999-0000" },
];

export default function AdminKarirPage() {
    const [activeTab, setActiveTab] = useState("jobs"); // "jobs" or "applicants"

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-black text-slate-800 tracking-tight">Manajemen Karir</h1>
                    <p className="text-slate-400 text-sm font-medium mt-1">Kelola lowongan pekerjaan dan data pelamar OneToner.</p>
                </div>
                <div className="flex gap-2">
                    <button
                        onClick={() => setActiveTab("jobs")}
                        className={`px-6 py-3 rounded-2xl font-bold text-sm transition-all shadow-sm ${activeTab === 'jobs' ? 'bg-[#76BA1B] text-white shadow-[#76BA1B]/20 shadow-lg' : 'bg-white text-slate-500 hover:bg-slate-50 border border-slate-100'}`}
                    >
                        LOWONGAN
                    </button>
                    <button
                        onClick={() => setActiveTab("applicants")}
                        className={`px-6 py-3 rounded-2xl font-bold text-sm transition-all shadow-sm ${activeTab === 'applicants' ? 'bg-[#76BA1B] text-white shadow-[#76BA1B]/20 shadow-lg' : 'bg-white text-slate-500 hover:bg-slate-50 border border-slate-100'}`}
                    >
                        PELAMAR
                    </button>
                </div>
            </div>

            {activeTab === "jobs" ? (
                /* Job Openings Management */
                <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="md:col-span-2">
                            <div className="bg-white rounded-[40px] shadow-sm border border-slate-100 overflow-hidden divide-y divide-slate-50">
                                <div className="p-8 flex justify-between items-center transition-colors">
                                    <h2 className="font-black text-slate-800 tracking-tight">Lowongan Aktif</h2>
                                    <button className="w-10 h-10 bg-[#76BA1B]/10 text-[#76BA1B] rounded-2xl flex items-center justify-center hover:bg-[#76BA1B] hover:text-white transition-all">
                                        <Plus size={20} />
                                    </button>
                                </div>
                                {INITIAL_JOBS.map((job) => (
                                    <div key={job.id} className="p-8 hover:bg-slate-50/50 transition-all group">
                                        <div className="flex justify-between items-start gap-4">
                                            <div className="flex gap-5">
                                                <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-[#76BA1B] group-hover:bg-[#76BA1B]/10 transition-colors">
                                                    <Briefcase size={28} />
                                                </div>
                                                <div>
                                                    <h3 className="font-bold text-slate-800 text-lg mb-1">{job.title}</h3>
                                                    <div className="flex flex-wrap items-center gap-3 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                                                        <span className="flex items-center gap-1.5"><MapPin size={12} className="text-[#76BA1B]" /> {job.location}</span>
                                                        <span className="w-1 h-1 bg-slate-200 rounded-full"></span>
                                                        <span className="flex items-center gap-1.5"><Users size={12} className="text-[#76BA1B]" /> {job.applicants} Pelamar</span>
                                                        <span className="w-1 h-1 bg-slate-200 rounded-full"></span>
                                                        <span className={`px-2 py-0.5 rounded leading-none ${job.status === 'Open' ? 'text-green-500 bg-green-50' : 'text-slate-400 bg-slate-100'}`}>{job.status}</span>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <button className="p-3 bg-white border border-slate-200 text-slate-400 hover:text-slate-800 hover:border-slate-300 rounded-xl transition-all shadow-sm">
                                                    <Edit size={18} />
                                                </button>
                                                <button className="p-3 bg-white border border-slate-200 text-slate-400 hover:text-red-500 hover:border-red-100 rounded-xl transition-all shadow-sm">
                                                    <Trash2 size={18} />
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Quick Stats Sidebar */}
                        <div className="space-y-6">
                            <div className="bg-slate-900 rounded-[40px] p-8 text-white relative overflow-hidden group">
                                <h3 className="text-sm font-bold opacity-60 uppercase tracking-[0.2em] mb-4">Total Pelamar</h3>
                                <div className="flex items-end gap-3 mb-6">
                                    <p className="text-5xl font-black">124</p>
                                    <div className="flex items-center gap-1 text-green-400 font-bold text-xs mb-2">
                                        <ArrowUpRight size={14} /> +12%
                                    </div>
                                </div>
                                <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden mb-6">
                                    <div className="h-full bg-[#76BA1B] rounded-full" style={{ width: '65%' }} />
                                </div>
                                <button className="w-full py-4 bg-white/10 hover:bg-white/20 text-white font-black text-[10px] uppercase tracking-widest rounded-2xl transition-all border border-white/5">
                                    UNDUH LAPORAN BULANAN
                                </button>
                                <div className="absolute top-0 right-0 w-32 h-32 bg-[#76BA1B]/20 rounded-full -mr-16 -mt-16 blur-3xl" />
                            </div>

                            <div className="bg-white rounded-[40px] p-8 border border-slate-100 shadow-sm relative overflow-hidden group">
                                <h3 className="font-bold text-slate-800 mb-6 flex items-center justify-between">
                                    Aktivitas Terbaru
                                    <Clock size={16} className="text-[#76BA1B]" />
                                </h3>
                                <div className="space-y-6">
                                    {[1, 2, 3].map(i => (
                                        <div key={i} className="flex gap-4 relative">
                                            {i < 3 && <div className="absolute left-[7px] top-6 bottom-[-15px] w-[1px] bg-slate-100" />}
                                            <div className="w-4 h-4 rounded-full bg-[#76BA1B] shrink-0 mt-1 border-4 border-white shadow-sm ring-1 ring-slate-100" />
                                            <div>
                                                <p className="text-xs font-bold text-slate-800">Review Baru CV</p>
                                                <p className="text-[10px] text-slate-400 font-medium">Bpk. Tono mereview pelamar Maya Sari.</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            ) : (
                /* Applicants List Management */
                <div className="bg-white rounded-[40px] shadow-sm border border-slate-100 overflow-hidden">
                    <div className="p-8 border-b border-slate-50 flex flex-col md:flex-row justify-between gap-6">
                        <div className="relative max-w-md w-full">
                            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                            <input
                                type="text"
                                placeholder="Cari nama pelamar..."
                                className="w-full pl-10 pr-4 py-3 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-[#76BA1B]/20 outline-none text-sm transition-all"
                            />
                        </div>
                        <div className="flex gap-2">
                            {["Semua Status", "New", "Review", "Interview"].map(tab => (
                                <button key={tab} className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${tab === 'Semua Status' ? 'text-[#76BA1B] bg-[#76BA1B]/10' : 'text-slate-400 hover:text-slate-600'}`}>
                                    {tab}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="bg-slate-50/50 text-slate-400 text-[10px] uppercase font-black tracking-widest px-6 whitespace-nowrap">
                                    <th className="px-8 py-5">PELAMAR</th>
                                    <th className="px-8 py-5">POSISI</th>
                                    <th className="px-8 py-5">STATUS</th>
                                    <th className="px-8 py-5">DATA KONTAK</th>
                                    <th className="px-8 py-5 text-center">AKSI</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50">
                                {INITIAL_APPLICANTS.map((applicant) => (
                                    <tr key={applicant.id} className="group hover:bg-slate-50/80 transition-colors">
                                        <td className="px-8 py-6">
                                            <div className="flex items-center gap-4">
                                                <div className="w-12 h-12 bg-slate-100 rounded-[18px] flex items-center justify-center text-slate-400 font-black">
                                                    {applicant.name[0]}
                                                </div>
                                                <div>
                                                    <p className="font-black text-slate-800 text-sm leading-none mb-1.5">{applicant.name}</p>
                                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                                                        <Calendar size={10} className="text-[#76BA1B]" /> Masuk: {applicant.date}
                                                    </p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-8 py-6">
                                            <span className="text-xs font-bold text-slate-600 bg-slate-100 px-3 py-1 rounded-full">{applicant.position}</span>
                                        </td>
                                        <td className="px-8 py-6">
                                            <div className="flex items-center gap-2">
                                                <div className={`w-2 h-2 rounded-full ${applicant.status === 'New' ? 'bg-blue-500' : applicant.status === 'Review' ? 'bg-[#76BA1B]' : 'bg-purple-500'}`} />
                                                <span className="text-xs font-black uppercase tracking-widest text-slate-500">{applicant.status}</span>
                                            </div>
                                        </td>
                                        <td className="px-8 py-6">
                                            <div className="flex flex-col gap-1.5">
                                                <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                                                    <Mail size={12} className="text-slate-300" /> {applicant.email}
                                                </div>
                                                <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                                                    <Phone size={12} className="text-slate-300" /> {applicant.phone}
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-8 py-6">
                                            <div className="flex items-center justify-center gap-3">
                                                <button className="p-3 bg-slate-50 text-slate-400 hover:text-[#76BA1B] hover:bg-[#76BA1B]/10 rounded-2xl transition-all" title="Review CV">
                                                    <FileText size={18} />
                                                </button>
                                                <button className="p-3 bg-slate-50 text-slate-400 hover:text-slate-800 hover:bg-slate-100 rounded-2xl transition-all">
                                                    <ChevronRight size={18} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
    );
}
