"use client";

import { motion } from "framer-motion";
import StatsGrid from "./StatsGrid";
import FeatureCards from "./FeatureCards";
import ComparisonTable from "./ComparisonTable";
import Image from "next/image";

export default function CompanyProfile() {
  return (
    <div className="relative overflow-hidden bg-white">

      {/* GLOBAL PATTERN BACKGROUND - White Theme */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.02]"
        style={{ backgroundImage: "radial-gradient(#000 1px, transparent 1px)", backgroundSize: "40px 40px" }}
      />

      {/* ADDED: Background Shapes for Visual Interest */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[-20%] right-[-10%] w-[50vw] h-[50vw] bg-[#E2F5D5] rounded-full blur-3xl opacity-40"></div>
        <div className="absolute bottom-[-20%] left-[-10%] w-[40vw] h-[40vw] bg-[#F1F8E9] rounded-full blur-3xl opacity-50"></div>
        <div className="absolute top-[40%] left-[20%] w-[20vw] h-[20vw] bg-[#76BA1B] rounded-full blur-[100px] opacity-5"></div>
      </div>

      {/* ================= TENTANG PERUSAHAAN ================= */}
      <section id="perusahaan" className="py-24 relative z-10 overflow-hidden">
        {/* Decorative Background Elements for Perusahaan */}
        <div className="absolute inset-0 pointer-events-none -z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 0.4, scale: 1 }}
            transition={{ duration: 1.5 }}
            className="absolute top-1/4 -left-20 w-80 h-80 bg-[#E2F5D5] rounded-full blur-3xl"
          />
          <div className="absolute bottom-0 right-0 w-full h-1/2 bg-gradient-to-t from-[#F1F8E9]/50 to-transparent" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-7xl mx-auto px-6"
        >
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#1B3C1D] mb-4">
              Tentang <span className="text-[#76BA1B]">Perusahaan</span>
            </h2>
            <div className="w-20 h-1.5 bg-[#76BA1B] mx-auto rounded-full"></div>
          </div>


          <div className="grid md:grid-cols-2 gap-16 items-center mb-20">

            {/* IMAGE */}
            <div className="relative">
              <div className="absolute top-4 left-4 w-full h-full border-2 border-[#76BA1B] rounded-[30px] -z-10 translate-x-2 translate-y-2"></div>
              <div className="relative rounded-[30px] overflow-hidden shadow-xl aspect-[4/3]">
                <Image
                  src="/tentang.png"
                  alt="Tentang Kami"
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>

            {/* TEXT */}
            <div className="space-y-6">
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 leading-tight">
                PT. Anugerah Karya Mandiri Indonesia
              </h3>
              <div className="space-y-4 text-gray-600 text-lg leading-relaxed">
                <p>
                  Perusahaan yang bergerak di bidang penyediaan toner dan cartridge printer berkualitas tinggi.
                  Didirikan dengan visi menjadi distributor terpercaya di Indonesia.
                </p>
                <p>
                  Kami berkomitmen menghadirkan solusi cetak hemat biaya tanpa mengorbankan kualitas,
                  memberikan layanan purna jual yang responsif, dan menjamin kepuasan setiap pelanggan.
                </p>
              </div>

              <div className="pt-4 flex items-center gap-4">
                <button className="px-6 py-3 bg-[#1B3C1D] text-white rounded-full font-bold shadow-lg hover:bg-[#76BA1B] transition-colors">
                  Hubungi Kami
                </button>
                <div className="flex -space-x-4">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-gray-200 flex items-center justify-center text-xs font-bold text-gray-500">Auto</div>
                  ))}
                </div>
                <span className="text-sm font-semibold text-gray-500">Trusted by Global Brands</span>
              </div>
            </div>
          </div>

          {/* STATS STRIP - now full width below content */}
          <div className="w-full">
            <StatsGrid />
          </div>

        </motion.div>
      </section>

      {/* ================= KEUNGGULAN ================= */}
      <section id="keunggulan" className="py-24 relative overflow-hidden">
        {/* Decorative Background Elements for Keunggulan */}
        <div className="absolute inset-0 pointer-events-none -z-10">
          <div className="absolute top-0 left-0 w-full h-full opacity-[0.03]"
            style={{ backgroundImage: "linear-gradient(30deg, #76BA1B 12%, transparent 12.5%, transparent 87%, #76BA1B 87.5%, #76BA1B), linear-gradient(150deg, #76BA1B 12%, transparent 12.5%, transparent 87%, #76BA1B 87.5%, #76BA1B), linear-gradient(30deg, #76BA1B 12%, transparent 12.5%, transparent 87%, #76BA1B 87.5%, #76BA1B), linear-gradient(150deg, #76BA1B 12%, transparent 12.5%, transparent 87%, #76BA1B 87.5%, #76BA1B), linear-gradient(60deg, #76BA1B 25%, transparent 25.5%, transparent 75%, #76BA1B 75%, #76BA1B), linear-gradient(60deg, #76BA1B 25%, transparent 25.5%, transparent 75%, #76BA1B 75%, #76BA1B)", backgroundSize: "80px 140px" }} />
          <motion.div
            animate={{
              y: [0, -20, 0],
              rotate: [0, 5, 0]
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-20 -right-20 w-96 h-96 bg-[#76BA1B]/10 rounded-full blur-3xl"
          />
          <motion.div
            animate={{
              y: [0, 20, 0],
              rotate: [0, -5, 0]
            }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-20 -left-20 w-96 h-96 bg-[#1B3C1D]/5 rounded-full blur-3xl"
          />
        </div>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-7xl mx-auto px-6 relative z-10"
        >
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-extrabold text-[#1B3C1D] mb-6">
              Keunggulan <span className="text-[#76BA1B]">OneToner</span>
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto">Kami memberikan standar baru dalam industri refill toner dengan jaminan kualitas dan layanan purna jual terbaik.</p>
          </div>

          <FeatureCards />
        </motion.div>
      </section>

      {/* ================= COMPARISON ================= */}
      <section id="keuntungan" className="py-28 relative overflow-hidden">
        {/* Decorative Background Elements for Comparison */}
        <div className="absolute inset-0 pointer-events-none -z-10">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-[#F1F8E9]/30 skew-y-3" />
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#E2F5D5]/40 rounded-full blur-3xl" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-6xl mx-auto px-6"
        >
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900">Mengapa Memilih Kami?</h2>
            <p className="text-gray-500 mt-2">Perbandingan langsung dengan kompetitor di pasar</p>
          </div>

          <ComparisonTable />
        </motion.div>
      </section>

    </div>
  );
}