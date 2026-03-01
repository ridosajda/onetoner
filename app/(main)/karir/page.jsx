"use client";

import JobCard from "@/components/karir/JobCard";
import ModernBackground from "@/components/ModernBackground";
import { motion } from "framer-motion";

export default function CareerPage() {
  return (
    <section className="relative bg-[#FAFCF8] min-h-screen overflow-hidden py-16 md:py-24">

      <ModernBackground />

      {/* ================= HERO + JOB LIST ================= */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-4 space-y-6"
        >
          <h1 className="text-4xl md:text-6xl font-black leading-[1.05] text-gray-900 tracking-tight">
            Bergabung<br />
            Bersama<br />
            <span className="text-[#76BA1B]">Tim Ideal</span>
          </h1>

          <p className="text-gray-600 font-bold text-lg md:text-xl max-w-sm leading-relaxed">
            Kami selalu mencari talenta berbakat yang bersemangat
            untuk merevolusi industri kami
          </p>
        </motion.div>

        {/* RIGHT – SCROLLABLE JOB LIST */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-8"
        >
          <h2 className="text-2xl font-black text-gray-900 mb-6 tracking-tight">
            Lowongan Kerja (3)
          </h2>

          <div className="space-y-5 pr-4 max-h-[75vh] overflow-y-auto custom-scrollbar">
            <JobCard
              index={1}
              category="Sales & Marketing"
              title="Senior Sales Executive"
              desc="Memberikan dukungan teknis ringan untuk membantu proses penjualan dan presentasi solusi percetakan kepada klien."
            />

            <JobCard
              index={2}
              category="Customer Service"
              title="Technical Support Specialist"
              desc="Memberikan dukungan teknis penuh, termasuk instalasi dan penanganan masalah pada solusi percetakan agar berjalan optimal."
            />

            <JobCard
              index={3}
              category="Finance Administrator"
              title="Accounting Staff"
              desc="Bertanggung jawab atas pencatatan, pengolahan, dan pelaporan keuangan perusahaan secara akurat dan tepat waktu."
            />
          </div>
        </motion.div>
      </div>

      {/* ================= PROSES REKRUTMEN ================= */}
      <section className="relative z-10 mt-20 max-w-7xl mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-black text-center text-gray-900 tracking-tight"
        >
          Proses Rekrutmen
        </motion.h2>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
          {[
            { step: "1", title: "Aplikasi", desc: "Kirim CV dan surat lamaran" },
            { step: "2", title: "Seleksi", desc: "Review dokumen dan tes awal" },
            { step: "3", title: "Interview", desc: "Wawancara dengan tim HR" },
            { step: "4", title: "Onboarding", desc: "Orientasi dan training" },
          ].map((item, idx) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15 }}
              className="group flex flex-col items-center text-center"
            >
              {/* STEP CIRCLE */}
              <div className="w-12 h-12 flex items-center justify-center rounded-full bg-[#5D7E36] text-white text-lg font-bold transition-all duration-300 group-hover:bg-[#76BA1B] group-hover:scale-110 shadow-lg group-hover:shadow-[#76BA1B]/20">
                {item.step}
              </div>

              {/* TITLE */}
              <h3 className="mt-4 text-lg font-black text-gray-900 transition-all duration-300 group-hover:text-[#76BA1B]">
                {item.title}
              </h3>

              {/* DESC */}
              <p className="mt-1 text-sm text-gray-600 font-bold leading-snug">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ================= CTA JOIN TEAM ================= */}
      <section className="relative z-10 mt-20 mb-20 max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-[#5D7E36] rounded-[32px] px-10 py-16 text-center shadow-2xl relative overflow-hidden"
        >
          {/* Subtle decoration inside CTA */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl pointer-events-none" />

          <h2 className="text-2xl md:text-4xl font-black text-white relative z-10 tracking-tight">
            Siap Bergabung dengan Tim OneToner?
          </h2>

          <p className="mt-4 text-green-50 font-bold text-base md:text-lg max-w-2xl mx-auto relative z-10">
            Kirim CV Anda atau hubungi tim HR kami untuk informasi lebih lanjut
          </p>

          <div className="mt-10 flex justify-center gap-5 flex-wrap relative z-10">
            <div className="bg-white text-[#365E0D] px-6 py-3 rounded-xl font-black text-base shadow-xl">
              Email: hr@onetoner.com
            </div>

            <button className="bg-white text-[#365E0D] px-8 py-3 rounded-xl font-black text-base hover:bg-green-50 transition-all duration-300 hover:-translate-y-1 shadow-xl">
              Hubungi Kami
            </button>
          </div>
        </motion.div>
      </section>

    </section>
  );
}
