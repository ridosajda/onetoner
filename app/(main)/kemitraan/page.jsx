"use client";

import BenefitItem from "@/components/kemitraan/BenefitItem";
import PartnershipForm from "@/components/kemitraan/PartnershipForm";
import ModernBackground from "@/components/ModernBackground";
import { motion } from "framer-motion";
import {
  TrendingUp,
  ShieldCheck,
  Headphones,
  GraduationCap,
  FileText,
  MapPin,
  CheckCircle2,
  PackageCheck
} from "lucide-react";

const DETAILED_BENEFITS = [
  {
    title: "Margin Keuntungan Menarik",
    description: "Dapatkan margin keuntungan yang kompetitif untuk setiap penjualan produk OneToner.",
    icon: <TrendingUp className="w-6 h-6 text-[#76BA1B]" />
  },
  {
    title: "Produk Original Terjamin",
    description: "Semua produk 100% original dengan garansi resmi dari distributor.",
    icon: <ShieldCheck className="w-6 h-6 text-[#76BA1B]" />
  },
  {
    title: "Support Marketing & Teknis",
    description: "Dukungan penuh dari tim marketing dan teknis untuk membantu kesuksesan bisnis Anda.",
    icon: <Headphones className="w-6 h-6 text-[#76BA1B]" />
  },
  {
    title: "Training & Development",
    description: "Program pelatihan berkala untuk meningkatkan pengetahuan produk dan kemampuan penjualan.",
    icon: <GraduationCap className="w-6 h-6 text-[#76BA1B]" />
  }
];

const TERMS = [
  "Memiliki usaha atau toko yang bergerak di bidang komputer, printer, atau office supplies.",
  "Memiliki SIUP atau dokumen legalitas usaha yang sah.",
  "Berkomitmen untuk hanya menjual produk original dari OneToner.",
  "Memiliki lokasi tempat usaha yang strategis dan mudah diakses oleh pelanggan.",
  "Bersedia mengikuti program pelatihan (training) dan pengembangan yang disediakan."
];

export default function KemitraanPage() {
  return (
    <div className="relative bg-[#FAFCF8] min-h-screen">
      {/* GLOBAL BACKGROUND DECOR */}
      <ModernBackground />

      <div className="relative z-10">
        {/* HERO SECTION */}
        <section className="overflow-hidden py-24 md:py-32">
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* LEFT CONTENT */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-5 space-y-8"
            >
              <h1 className="text-5xl md:text-7xl font-black leading-[1.1] text-gray-900 tracking-tight">
                Jalin <span className="text-[#76BA1B]">Kemitraan</span><br />
                bersama Kami
              </h1>

              <p className="text-[#365E0D] font-bold text-lg md:text-xl max-w-lg leading-relaxed">
                Bergabunglah dengan jaringan kemitraan kami dan dapatkan
                akses eksklusif ke harga distributor, serta dukungan teknis prioritas
              </p>

              <div className="mt-8 space-y-4">
                <BenefitItem text="Harga Grosir Kompetitif" index={1} />
                <BenefitItem text="Update Produk Tercepat" index={2} />
                <BenefitItem text="Training Produk & Penjualan" index={3} />
                <BenefitItem text="Bonus & Reward Penjualan" index={4} />
              </div>
            </motion.div>

            {/* RIGHT FORM */}
            <div className="lg:col-span-7 flex justify-center lg:justify-end">
              <PartnershipForm />
            </div>
          </div>
        </section>

        {/* DETAILED BENEFITS SECTION */}
        <section className="py-24">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <span className="text-[#76BA1B] font-black text-xs uppercase tracking-[0.3em] mb-4 block">EKSKLUSIF MITRA</span>
              <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-6 tracking-tight">
                Keuntungan Menjadi <span className="text-[#76BA1B]">Mitra OneToner</span>
              </h2>
              <div className="w-24 h-1.5 bg-[#76BA1B] mx-auto rounded-full" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {DETAILED_BENEFITS.map((benefit, index) => (
                <motion.div
                  key={benefit.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="p-8 bg-white/60 backdrop-blur-sm rounded-[32px] border border-white/50 hover:bg-white hover:shadow-xl transition-all duration-300 group shadow-sm"
                >
                  <div className="w-14 h-14 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    {benefit.icon}
                  </div>
                  <h3 className="text-xl font-black text-slate-900 mb-3">{benefit.title}</h3>
                  <p className="text-sm text-slate-500 font-medium leading-relaxed">
                    {benefit.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* TERMS & CONDITIONS SECTION */}
        <section className="py-24 overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="bg-[#76BA1B] w-12 h-12 rounded-2xl flex items-center justify-center mb-8 shadow-lg shadow-[#76BA1B]/20">
                <FileText className="text-white w-6 h-6" />
              </div>
              <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-8 tracking-tight">
                Syarat & <span className="text-[#76BA1B]">Ketentuan</span>
              </h2>
              <p className="text-slate-600 text-lg font-medium mb-10 leading-relaxed">
                Untuk menjaga kualitas layanan dan ekosistem bisnis yang sehat,
                kami menetapkan beberapa kriteria dasar bagi calon mitra OneToner.
              </p>

              <div className="space-y-4">
                {TERMS.map((term, index) => (
                  <div key={index} className="flex gap-4 p-4 bg-white/80 backdrop-blur-sm rounded-2xl border border-white items-start shadow-sm">
                    <CheckCircle2 className="w-5 h-5 text-[#76BA1B] shrink-0 mt-0.5" />
                    <span className="text-sm font-bold text-slate-700">{term}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="bg-white p-4 rounded-[40px] shadow-2xl relative z-20">
                <img
                  src="https://images.unsplash.com/photo-1556761175-4b46a572b786?q=80&w=2070&auto=format&fit=crop"
                  alt="Partnership Meeting"
                  className="rounded-[32px] w-full"
                />
              </div>
              {/* Decor */}
              <div className="absolute -top-10 -right-10 w-64 h-64 bg-[#76BA1B]/20 rounded-full blur-3xl z-10" />
              <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl z-10" />
            </motion.div>
          </div>
        </section>

        {/* SMALL CTA */}
        <section className="py-20 max-w-7xl mx-auto px-6">
          <div className="bg-slate-900 rounded-[40px] p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden">
            <div className="relative z-10">
              <h3 className="text-2xl font-black text-white mb-2">Siap untuk Bertumbuh Bersama?</h3>
              <p className="text-slate-400 font-medium">Isi formulir pendaftaran di atas dan tim kami akan segera menghubungi Anda.</p>
            </div>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="relative z-10 px-8 py-4 bg-[#76BA1B] text-white rounded-2xl font-black text-sm uppercase tracking-widest hover:scale-105 transition-all shadow-xl shadow-[#76BA1B]/20"
            >
              Daftar Sekarang
            </button>
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#76BA1B]/10 rounded-full blur-3xl -mr-32 -mt-32" />
          </div>
        </section>
      </div>
    </div>
  );
}
