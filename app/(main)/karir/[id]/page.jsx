"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import JobCard from "@/components/karir/JobCard";
import {
    MapPin,
    Briefcase,
    Clock,
    Wallet,
    CheckCircle2,
    ChevronLeft
} from "lucide-react";

export default function CareerDetailPage({ params }) {
    const { id } = React.use(params);
    // Placeholder data - in a real app, you'd fetch this based on params.id
    const job = {
        company: "One Toner",
        category: "SALES & MARKETING",
        location: "Jakarta",
        title: "Senior Sales Executive",
        type: "Full Time",
        insight: "Tambahkan gaji yang diharapkan ke profil untuk menambah wawasan",
        posted: "Diposting 5 hari yang lalu",
        applicants: "Pelamar sangat banyak",
        description: "Memberikan dukungan teknis ringan untuk membantu proses penjualan dan presentasi solusi percetakan kepada klien.",
        requirements: [
            "Minimal S1 semua jurusan",
            "Pengalaman sales minimal 2 tahun",
            "Memiliki kendaraan bermotor dan SIM C"
        ],
        benefits: [
            "Gaji pokok + komisi menarik",
            "Tunjangan transportasi dan komunikasi",
            "Asuransi kesehatan"
        ]
    };

    return (
        <section className="relative bg-[#FAFCF8] min-h-screen overflow-hidden py-16 md:py-24">

            {/* BACKGROUND SHAPES */}
            <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
                <div className="absolute -left-[10%] top-[5%] w-[60vw] h-[60vw] bg-[#E2F5D5] rounded-full blur-[120px] opacity-30" />
                <div className="absolute -right-[5%] bottom-[5%] w-[40vw] h-[40vw] bg-[#F1F8E9] rounded-full blur-[100px] opacity-40" />
                <div className="absolute inset-0 opacity-[0.02]" style={{ backgroundImage: "radial-gradient(#365E0D 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
            </div>

            <div className="relative z-10 max-w-5xl mx-auto px-6">

                {/* BACK BUTTON */}
                <Link href="/karir">
                    <motion.button
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="flex items-center gap-2 text-[#365E0D] font-bold mb-8 hover:text-[#76BA1B] transition-colors cursor-pointer"
                    >
                        <ChevronLeft size={20} />
                        Kembali ke Lowongan
                    </motion.button>
                </Link>

                {/* MAIN CARD */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="bg-white rounded-[32px] border border-gray-100 shadow-xl overflow-hidden p-8 md:p-12"
                >
                    {/* HEADER */}
                    <div className="space-y-4">
                        <h1 className="text-3xl md:text-4xl font-black text-gray-900 tracking-tight">
                            {job.company}
                        </h1>
                        <p className="text-[#76BA1B] font-black tracking-wider text-sm md:text-base">
                            {job.category}
                        </p>

                        <div className="pt-4 space-y-4">
                            <div className="flex items-center gap-3 text-gray-700 font-bold">
                                <MapPin className="text-gray-400" size={20} />
                                <span>{job.location}</span>
                            </div>
                            <div className="flex items-center gap-3 text-gray-700 font-bold">
                                <Briefcase className="text-gray-400" size={20} />
                                <span>{job.title}</span>
                            </div>
                            <div className="flex items-center gap-3 text-gray-700 font-bold">
                                <Clock className="text-gray-400" size={20} />
                                <span>{job.type}</span>
                            </div>
                            <div className="flex items-center gap-3 text-gray-700 font-bold">
                                <Wallet className="text-gray-400" size={20} />
                                <span>{job.insight}</span>
                            </div>
                        </div>

                        <p className="pt-4 text-sm text-gray-500 font-medium">
                            {job.posted} • <span className="text-gray-900 font-bold">{job.applicants}</span>
                        </p>

                        <div className="pt-6 flex gap-4">
                            <Link href={`/karir/${id}/apply`}>
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="bg-[#365E0D] text-white px-8 py-3 rounded-full font-black text-sm hover:bg-[#2a4a0a] transition-all duration-300 shadow-lg shadow-[#365E0D]/20 cursor-pointer"
                                >
                                    Lamar Sekarang
                                </motion.button>
                            </Link>
                        </div>
                    </div>

                    {/* DETAILS */}
                    <div className="mt-12 space-y-10">
                        {/* DESCRIPTION */}
                        <div className="space-y-4">
                            <h2 className="text-xl font-black text-gray-900 tracking-tight">
                                Deskripsi Pekerjaan :
                            </h2>
                            <p className="text-[#365E0D] font-bold text-lg leading-relaxed">
                                {job.description}
                            </p>
                        </div>

                        {/* REQUIREMENTS */}
                        <div className="space-y-4">
                            <h2 className="text-xl font-black text-gray-900 tracking-tight">
                                Persyaratan Pekerjaan :
                            </h2>
                            <ul className="space-y-3">
                                {job.requirements.map((req, i) => (
                                    <li key={i} className="flex items-start gap-3 text-[#365E0D] font-bold">
                                        <div className="w-1.5 h-1.5 rounded-full bg-[#76BA1B] mt-2.5 shrink-0" />
                                        <span>{req}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* BENEFITS */}
                        <div className="space-y-4">
                            <h2 className="text-xl font-black text-gray-900 tracking-tight">
                                Benefit :
                            </h2>
                            <ul className="space-y-3">
                                {job.benefits.map((benefit, i) => (
                                    <li key={i} className="flex items-start gap-3 text-[#365E0D] font-bold">
                                        <div className="w-1.5 h-1.5 rounded-full bg-[#76BA1B] mt-2.5 shrink-0" />
                                        <span>{benefit}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </motion.div>

                {/* LOWONGAN PILIHAN */}
                <div className="mt-24">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl font-black text-gray-900 mb-10 tracking-tight"
                    >
                        Lowongan Pilihan :
                    </motion.h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <JobCard
                            id="2"
                            category="Customer Service"
                            title="Technical Support Specialist"
                            desc="Memberikan dukungan teknis penuh, termasuk instalasi dan penanganan masalah pada solusi percetakan agar berjalan optimal."
                            index={1}
                        />
                        <JobCard
                            id="3"
                            category="Finance Administrator"
                            title="Accounting Staff"
                            desc="Bertanggung jawab atas pencatatan, pengolahan, dan pelaporan keuangan perusahaan secara akurat dan tepat waktu."
                            index={2}
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
