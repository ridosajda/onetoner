"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import {
    ChevronLeft,
    Upload,
    CheckCircle2,
    Mail,
    MessageSquare,
    ArrowRight
} from "lucide-react";

export default function CareerApplyPage({ params }) {
    const { id } = React.use(params);
    const [submitted, setSubmitted] = useState(false);
    const [resumeOption, setResumeOption] = useState("upload");

    // Placeholder Job Info
    const job = {
        company: "One Toner",
        category: "SALES & MARKETING",
        title: "Senior Sales Executive",
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
    };

    if (submitted) {
        return (
            <section className="relative bg-[#FAFCF8] min-h-screen flex items-center justify-center p-6">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="max-w-md w-full bg-white rounded-[32px] p-10 shadow-2xl border border-[#E2F5D5] text-center"
                >
                    <div className="w-20 h-20 bg-[#F1F8E9] rounded-full flex items-center justify-center mx-auto mb-6">
                        <CheckCircle2 size={40} className="text-[#76BA1B]" />
                    </div>
                    <h2 className="text-2xl font-black text-gray-900 mb-4 tracking-tight">
                        Lamaran Terkirim!
                    </h2>
                    <p className="text-gray-600 font-bold mb-8 leading-relaxed">
                        Terima kasih telah melamar di {job.company}. Lamaran Anda telah kami terima dengan baik.
                    </p>

                    <div className="bg-[#F9FAFB] rounded-2xl p-6 mb-8 text-left border border-gray-100">
                        <h3 className="text-sm font-black text-gray-400 uppercase tracking-widest mb-4">
                            Langkah Selanjutnya :
                        </h3>
                        <div className="space-y-4">
                            <div className="flex items-start gap-3">
                                <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-sm shrink-0">
                                    <Mail size={16} className="text-[#76BA1B]" />
                                </div>
                                <p className="text-gray-700 text-sm font-bold">
                                    Review dokumen oleh tim Talent Acquisition
                                </p>
                            </div>
                            <div className="flex items-start gap-3">
                                <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-sm shrink-0">
                                    <MessageSquare size={16} className="text-[#76BA1B]" />
                                </div>
                                <p className="text-gray-700 text-sm font-bold">
                                    Konfirmasi akan dikirim melalui <span className="text-[#76BA1B]">Email</span> atau <span className="text-[#76BA1B]">WhatsApp</span>
                                </p>
                            </div>
                        </div>
                    </div>

                    <Link href="/karir">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="w-full bg-[#365E0D] text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-[#365E0D]/20 cursor-pointer"
                        >
                            Kembali ke Karir
                            <ArrowRight size={18} />
                        </motion.button>
                    </Link>
                </motion.div>
            </section>
        );
    }

    return (
        <section className="relative bg-[#FAFCF8] min-h-screen overflow-hidden py-16 md:py-24">

            {/* BACKGROUND DECORATIONS */}
            <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
                <div className="absolute -left-[10%] top-[0%] w-[50vw] h-[50vw] bg-[#E2F5D5] rounded-full blur-[120px] opacity-30" />
                <div className="absolute -right-[10%] bottom-[0%] w-[50vw] h-[50vw] bg-[#F1F8E9] rounded-full blur-[100px] opacity-40" />
                <div className="absolute inset-0 opacity-[0.025]" style={{ backgroundImage: "radial-gradient(#365E0D 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
            </div>

            <div className="relative z-10 max-w-4xl mx-auto px-6">

                {/* BACK BUTTON */}
                <Link href={`/karir/${id}`}>
                    <motion.button
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="flex items-center gap-2 text-[#365E0D] font-bold mb-8 hover:text-[#76BA1B] transition-colors cursor-pointer group"
                    >
                        <ChevronLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
                        Kembali ke Detail
                    </motion.button>
                </Link>

                {/* JOB INFO SUMMARY */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-10"
                >
                    <h1 className="text-3xl md:text-5xl font-black text-gray-900 tracking-tight leading-tight">
                        {job.company}
                    </h1>
                    <p className="text-[#76BA1B] font-black tracking-widest text-sm md:text-base mt-2">
                        {job.category} • {job.title}
                    </p>
                </motion.div>

                <form onSubmit={handleSubmit} className="space-y-8">

                    {/* PERSONAL INFO CARD */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="bg-white rounded-[32px] border border-gray-100 shadow-xl p-8 md:p-10"
                    >
                        <h2 className="text-2xl font-black text-gray-900 mb-8 tracking-tight flex items-center gap-3">
                            <div className="w-2 h-8 bg-[#76BA1B] rounded-full" />
                            Informasi Pribadi
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <FormInput label="Nama Lengkap" placeholder="Contoh: Budi Santoso" required />
                            <FormInput label="Email" placeholder="budisantoso@email.com" type="email" required />
                            <FormInput label="Nomor Telepon / WhatsApp" placeholder="0812XXXXXXXX" required />
                            <FormInput label="Alamat Tinggal Sekarang" placeholder="Jakarta Selatan, DKI Jakarta" required />
                        </div>

                        <div className="mt-8">
                            <label className="block text-[15px] font-bold text-gray-900 mb-3 ml-1">
                                Kenapa Anda tertarik dengan posisi ini?
                            </label>
                            <textarea
                                rows={4}
                                className="w-full bg-[#FAFCF8] border-2 border-transparent border-b-gray-100 focus:border-b-[#76BA1B] focus:bg-white px-5 py-4 rounded-2xl outline-none transition-all duration-300 font-medium text-gray-800 placeholder-gray-400"
                                placeholder="Ceritakan sedikit tentang motivasi dan pengalaman relevan Anda..."
                            />
                        </div>
                    </motion.div>

                    {/* RESUME CARD */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="bg-white rounded-[32px] border border-gray-100 shadow-xl p-8 md:p-10"
                    >
                        <h2 className="text-2xl font-black text-gray-900 mb-8 tracking-tight flex items-center gap-3">
                            <div className="w-2 h-8 bg-[#76BA1B] rounded-full" />
                            Resumé
                        </h2>

                        <div className="space-y-6">
                            {/* OPTION UPLOAD */}
                            <div
                                className={`group p-6 rounded-2xl border-2 transition-all duration-300 cursor-pointer ${resumeOption === 'upload' ? 'border-[#76BA1B] bg-[#F1F8E9]/30' : 'border-gray-50 hover:border-gray-200 bg-gray-50/50'}`}
                                onClick={() => setResumeOption('upload')}
                            >
                                <div className="flex items-center gap-4">
                                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${resumeOption === 'upload' ? 'border-[#76BA1B]' : 'border-gray-300'}`}>
                                        {resumeOption === 'upload' && <div className="w-3 h-3 bg-[#76BA1B] rounded-full" />}
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-gray-900">Unggah Resume</h3>
                                        <p className="text-xs text-gray-500 font-medium mt-0.5">PDF, DOC, DOCX (Maksimal 5MB)</p>
                                    </div>
                                </div>

                                <AnimatePresence>
                                    {resumeOption === 'upload' && (
                                        <motion.div
                                            initial={{ opacity: 0, height: 0 }}
                                            animate={{ opacity: 1, height: 'auto' }}
                                            exit={{ opacity: 0, height: 0 }}
                                            className="mt-6 overflow-hidden"
                                        >
                                            <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-[#76BA1B]/30 rounded-2xl bg-white hover:bg-[#F1F8E9]/50 transition-colors cursor-pointer group/upload">
                                                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                                    <Upload className="w-8 h-8 text-[#76BA1B] mb-2 group-hover/upload:-translate-y-1 transition-transform" />
                                                    <p className="text-sm font-black text-[#365E0D]">Pilih File atau Drag & Drop</p>
                                                </div>
                                                <input type="file" className="hidden" />
                                            </label>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>

                            {/* OPTION LATER */}
                            <div
                                className={`p-6 rounded-2xl border-2 transition-all duration-300 cursor-pointer ${resumeOption === 'later' ? 'border-[#76BA1B] bg-[#F1F8E9]/30' : 'border-gray-50 hover:border-gray-200 bg-gray-50/50'}`}
                                onClick={() => setResumeOption('later')}
                            >
                                <div className="flex items-center gap-4">
                                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${resumeOption === 'later' ? 'border-[#76BA1B]' : 'border-gray-300'}`}>
                                        {resumeOption === 'later' && <div className="w-3 h-3 bg-[#76BA1B] rounded-full" />}
                                    </div>
                                    <h3 className="font-bold text-gray-900">Jangan Sertakan Resume</h3>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* SUBMIT BUTTON */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3 }}
                        className="flex flex-col items-center gap-6"
                    >
                        <p className="text-center text-gray-400 text-sm font-medium max-w-sm">
                            Dengan menekan tombol di bawah, Anda menyetujui kebijakan privasi dan pemrosesan data pelamar kami.
                        </p>

                        <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            type="submit"
                            className="w-full md:w-auto md:min-w-[300px] bg-[#365E0D] text-white py-5 px-12 rounded-2xl font-black text-lg shadow-2xl shadow-[#365E0D]/20 hover:bg-[#2a4a0a] transition-all duration-300 cursor-pointer"
                        >
                            Kirim Lamaran Sekarang
                        </motion.button>
                    </motion.div>
                </form>
            </div>
        </section>
    );
}

function FormInput({ label, placeholder, type = "text", required }) {
    return (
        <div className="space-y-3">
            <label className="block text-[15px] font-bold text-gray-900 ml-1">
                {label} {required && <span className="text-red-500">*</span>}
            </label>
            <input
                type={type}
                required={required}
                placeholder={placeholder}
                className="w-full h-14 bg-[#FAFCF8] border-2 border-transparent border-b-gray-100 focus:border-b-[#76BA1B] focus:bg-white px-5 rounded-2xl outline-none transition-all duration-300 font-bold text-gray-800 placeholder-gray-400"
            />
        </div>
    );
}
