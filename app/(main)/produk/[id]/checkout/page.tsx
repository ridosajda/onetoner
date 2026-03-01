"use client";

import { useState } from "react";
import ModernBackground from "@/components/ModernBackground";
import Image from "next/image";
import {
    Star,
    Minus,
    Plus,
    ArrowLeft,
    Truck,
    MapPin,
    CreditCard,
    Info,
    CheckCircle2
} from "lucide-react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";

// Mock data (same as PDP)
const PRODUCT_DATA = {
    "1": {
        id: "1",
        title: "HP 85A (CE285A) Black Toner Cartridge",
        tags: ["HP", "LASER PRINTER", "ORIGINAL"],
        price: 285000,
        oldPrice: 357000,
        discount: 20,
        saveAmount: 72000,
        variant: "HP 85A Standard",
        image: "/toner.png",
    }
};

export default function CheckoutPage() {
    const params = useParams();
    const router = useRouter();
    const id = (params.id as string) || "1";
    const product = PRODUCT_DATA[id as keyof typeof PRODUCT_DATA] || PRODUCT_DATA["1"];

    const [quantity, setQuantity] = useState(1);
    const [shipping, setShipping] = useState("sameday");
    const [payment, setPayment] = useState("qris");

    // Calculations
    const unitPrice = product.price;
    const shippingCost = shipping === "sameday" ? 25000 : shipping === "express" ? 17000 : 0;
    const subtotal = unitPrice * quantity;
    const total = subtotal + shippingCost;

    return (
        <div className="min-h-screen bg-[#FAFCF8] relative overflow-hidden pb-20">
            <ModernBackground />

            <main className="relative z-10 pt-32 px-6">
                <div className="max-w-7xl mx-auto">

                    {/* Back Button and Stepper */}
                    <div className="mb-8">
                        <Link
                            href={`/produk/${id}`}
                            className="inline-flex items-center gap-2 text-gray-500 hover:text-[#76BA1B] font-bold text-sm mb-6 group transition-colors"
                        >
                            <div className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center group-hover:border-[#76BA1B] transition-colors">
                                <ArrowLeft size={16} />
                            </div>
                            Kembali ke Detail Produk
                        </Link>
                        <div className="flex items-center gap-3 mb-3">
                            <span className="bg-[#DCFCE7] text-[#22C55E] text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-wider">
                                Langkah 1 dari 3
                            </span>
                        </div>
                        <h1 className="text-3xl font-black text-gray-900">Detail Pemesanan</h1>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

                        {/* LEFT COLUMN */}
                        <div className="lg:col-span-7 space-y-6">

                            {/* Product Card (Horizontal) */}
                            <div className="bg-white rounded-[24px] border border-[#E2F5D5] p-5 shadow-sm">
                                <div className="flex flex-col md:flex-row gap-5">
                                    <div className="w-24 h-24 bg-[#F8F9FA] rounded-2xl flex items-center justify-center p-2 flex-shrink-0">
                                        <Image src={product.image} alt={product.title} width={80} height={80} className="object-contain" />
                                    </div>
                                    <div className="flex-grow">
                                        <div className="flex items-center gap-2 mb-1">
                                            <span className="text-[#76BA1B] text-[8px] font-bold tracking-widest uppercase">HP · LASER PRINTER · ORIGINAL</span>
                                        </div>
                                        <h3 className="font-black text-gray-900 text-sm mb-2">{product.title}</h3>
                                        <div className="flex items-center gap-3">
                                            <span className="text-gray-400 text-xs line-through">Rp {product.oldPrice.toLocaleString()}</span>
                                            <div className="flex items-center gap-1">
                                                <span className="text-[#E11D48] font-black text-sm">Rp {product.price.toLocaleString()}</span>
                                                <span className="bg-[#E11D48] text-white text-[8px] font-bold px-1.5 py-0.5 rounded italic">-{product.discount}%</span>
                                            </div>
                                        </div>
                                        <p className="text-[#22C55E] text-[9px] font-bold mt-1">Hemat Rp {product.saveAmount.toLocaleString()} hari ini!</p>
                                    </div>
                                </div>
                                <div className="mt-5 pt-5 border-t border-gray-50 flex items-center justify-between">
                                    <div className="flex items-center bg-[#F0FDF4] border border-[#DCFCE7] rounded-lg p-0.5">
                                        <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="w-8 h-8 flex items-center justify-center text-[#22C55E] hover:bg-white rounded-md transition-colors">
                                            <Minus size={14} />
                                        </button>
                                        <span className="px-3 font-black text-sm text-gray-800">{quantity}</span>
                                        <button onClick={() => setQuantity(quantity + 1)} className="w-8 h-8 flex items-center justify-center text-[#22C55E] hover:bg-white rounded-md transition-colors">
                                            <Plus size={14} />
                                        </button>
                                    </div>
                                    <div className="text-right">
                                        <span className="text-gray-400 text-[10px] block font-medium">Subtotal:</span>
                                        <span className="text-[#E11D48] font-black">Rp {subtotal.toLocaleString()}</span>
                                    </div>
                                </div>
                            </div>

                            {/* Data Pemesanan Form */}
                            <div className="bg-white rounded-[24px] border border-gray-100 p-6 shadow-sm">
                                <h2 className="text-lg font-black text-gray-900 mb-6 flex items-center gap-2">
                                    <Info className="text-[#76BA1B]" size={20} /> Data Pemesanan
                                </h2>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                                    <div className="space-y-1.5">
                                        <label className="text-[11px] font-bold text-gray-700">Nama Lengkap *</label>
                                        <input type="text" placeholder="Masukkan nama lengkap sesuai KTP (Contoh: Budi Santoso)" className="w-full bg-white border border-gray-100 rounded-xl px-4 py-3 text-sm focus:border-[#76BA1B] outline-none transition-colors" />
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-[11px] font-bold text-gray-700">Nomor WhatsApp *</label>
                                        <input type="text" placeholder="Masukkan nomor WhatsApp aktif (Contoh: 081234567890)" className="w-full bg-white border border-gray-100 rounded-xl px-4 py-3 text-sm focus:border-[#76BA1B] outline-none transition-colors" />
                                    </div>
                                </div>
                                <div className="space-y-1.5 mb-4">
                                    <label className="text-[11px] font-bold text-gray-700">Email (opsional)</label>
                                    <input type="email" placeholder="Masukkan alamat email aktif (Contoh: budi@gmail.com)" className="w-full bg-white border border-gray-100 rounded-xl px-4 py-3 text-sm focus:border-[#76BA1B] outline-none transition-colors" />
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-[11px] font-bold text-gray-700">Tipe Printer Kamu</label>
                                    <input type="text" placeholder="Sebutkan tipe printer Anda (Contoh: HP LaserJet P1102W)" className="w-full bg-white border border-gray-100 rounded-xl px-4 py-3 text-sm focus:border-[#76BA1B] outline-none transition-colors" />
                                </div>
                            </div>

                            {/* Alamat Pengiriman Form */}
                            <div className="bg-white rounded-[24px] border border-gray-100 p-6 shadow-sm">
                                <h2 className="text-lg font-black text-gray-900 mb-6 flex items-center gap-2">
                                    <MapPin className="text-[#76BA1B]" size={20} /> Alamat Pengiriman
                                </h2>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                                    <div className="space-y-1.5">
                                        <label className="text-[11px] font-bold text-gray-700">Nama Penerima *</label>
                                        <input type="text" placeholder="Masukkan nama penerima paket" className="w-full bg-white border border-gray-100 rounded-xl px-4 py-3 text-sm focus:border-[#76BA1B] outline-none transition-colors" />
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-[11px] font-bold text-gray-700">No. Telepon Penerima *</label>
                                        <input type="text" placeholder="Masukkan nomor telepon penerima" className="w-full bg-white border border-gray-100 rounded-xl px-4 py-3 text-sm focus:border-[#76BA1B] outline-none transition-colors" />
                                    </div>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                                    <div className="space-y-1.5">
                                        <label className="text-[11px] font-bold text-gray-700">Provinsi *</label>
                                        <select className="w-full bg-white border border-gray-100 rounded-xl px-4 py-3 text-sm focus:border-[#76BA1B] outline-none transition-colors text-gray-400">
                                            <option>Provinsi</option>
                                        </select>
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-[11px] font-bold text-gray-700">Kota / Kabupaten *</label>
                                        <input type="text" placeholder="Masukkan nama kota atau kabupaten" className="w-full bg-white border border-gray-100 rounded-xl px-4 py-3 text-sm focus:border-[#76BA1B] outline-none transition-colors" />
                                    </div>
                                </div>
                                <div className="space-y-1.5 mb-4">
                                    <label className="text-[11px] font-bold text-gray-700">Alamat Lengkap *</label>
                                    <textarea rows={3} placeholder="Sebutkan nama jalan, nomor rumah, RT/RW, Kelurahan, dan Kecamatan" className="w-full bg-white border border-gray-100 rounded-xl px-4 py-3 text-sm focus:border-[#76BA1B] outline-none transition-colors resize-none"></textarea>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                                    <div className="space-y-1.5">
                                        <label className="text-[11px] font-bold text-gray-700">Kode Pos</label>
                                        <input type="text" placeholder="Masukkan 5 digit kode pos" className="w-full bg-white border border-gray-100 rounded-xl px-4 py-3 text-sm focus:border-[#76BA1B] outline-none transition-colors" />
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-[11px] font-bold text-gray-700">Catatan untuk Kurir</label>
                                        <input type="text" placeholder="Instruksi khusus (Contoh: Pagar biru, titip ke satpam)" className="w-full bg-white border border-gray-100 rounded-xl px-4 py-3 text-sm focus:border-[#76BA1B] outline-none transition-colors" />
                                    </div>
                                </div>
                                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 bg-[#F8F9FA] rounded-2xl border border-dashed border-gray-200">
                                    <span className="text-[11px] font-bold text-gray-600">Sinkronkan Alamat dengan Peta</span>
                                    <button className="bg-[#22C55E] hover:bg-[#16A34A] text-white text-[10px] font-black px-6 py-2.5 rounded-lg transition-all shadow-sm cursor-pointer">
                                        Pilih Alamat Dengan Peta
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* RIGHT COLUMN - SIDEBAR */}
                        <div className="lg:col-span-5 space-y-6">

                            <div className="bg-white rounded-[32px] border border-[#DCFCE7] shadow-xl overflow-hidden md:sticky md:top-32">
                                <div className="p-8">
                                    <h2 className="text-lg font-black text-gray-900 mb-6">Ringkasan Pesanan</h2>

                                    <div className="space-y-4 mb-8">
                                        <div className="flex justify-between text-xs font-medium">
                                            <span className="text-gray-500">Produk</span>
                                            <span className="text-gray-900">HP 85A Toner</span>
                                        </div>
                                        <div className="flex justify-between text-xs font-medium">
                                            <span className="text-gray-500">Varian</span>
                                            <span className="text-gray-900">{product.variant}</span>
                                        </div>
                                        <div className="flex justify-between text-xs font-medium">
                                            <span className="text-gray-500">Jumlah</span>
                                            <span className="text-gray-900 font-bold">{quantity} unit</span>
                                        </div>
                                        <div className="flex justify-between text-xs font-medium">
                                            <span className="text-gray-500">Harga satuan</span>
                                            <span className="text-gray-900">Rp {unitPrice.toLocaleString()}</span>
                                        </div>
                                        <div className="flex justify-between text-xs font-medium">
                                            <span className="text-gray-500">Pengiriman</span>
                                            <span className="text-gray-900">Rp {shippingCost.toLocaleString()}</span>
                                        </div>
                                        <div className="flex justify-between text-xs font-medium">
                                            <span className="text-gray-500">Diskon</span>
                                            <span className="text-[#E11D48]">- Rp {(product.saveAmount * quantity).toLocaleString()}</span>
                                        </div>
                                        <div className="pt-4 border-t border-gray-100 flex justify-between items-center">
                                            <span className="text-sm font-black text-gray-900 uppercase">Total Bayar</span>
                                            <span className="text-xl font-black text-[#E11D48]">Rp {total.toLocaleString()}</span>
                                        </div>
                                    </div>

                                    {/* Shipping Selection */}
                                    <div className="mb-8">
                                        <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">Pengiriman</h3>
                                        <div className="space-y-3">
                                            {[
                                                { id: "sameday", name: "Same Day Delivery", vendor: "Gojek, Grab", price: 25000, icon: <Truck size={14} /> },
                                                { id: "express", name: "Pengiriman Ekspres", vendor: "J&T, JNE, SiCepat, Paxel", price: 17000, icon: <Truck size={14} /> },
                                                { id: "pickup", name: "Ambil Sendiri - Pick Up", vendor: "Datang ke Kantor Kami", price: 0, icon: <MapPin size={14} /> },
                                            ].map((opt) => (
                                                <div
                                                    key={opt.id}
                                                    onClick={() => setShipping(opt.id)}
                                                    className={`p-4 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${shipping === opt.id ? 'bg-[#F0FDF4] border-[#22C55E]' : 'border-gray-100 hover:border-gray-200'}`}
                                                >
                                                    <div className="flex items-center gap-3">
                                                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${shipping === opt.id ? 'bg-[#22C55E] text-white' : 'bg-gray-50 text-gray-400'}`}>
                                                            {opt.icon}
                                                        </div>
                                                        <div>
                                                            <p className="text-[11px] font-black text-gray-900 leading-none mb-1">{opt.name}</p>
                                                            <p className="text-[9px] text-gray-500 font-medium">{opt.vendor}</p>
                                                        </div>
                                                    </div>
                                                    <div className="flex items-center gap-3">
                                                        <span className="text-[11px] font-black text-gray-900">{opt.price === 0 ? 'Gratis' : `Rp ${opt.price.toLocaleString()}`}</span>
                                                        <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${shipping === opt.id ? 'border-[#22C55E]' : 'border-gray-200'}`}>
                                                            {shipping === opt.id && <div className="w-2.5 h-2.5 rounded-full bg-[#22C55E]" />}
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Payment Selection */}
                                    <div className="mb-10">
                                        <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">Metode Pembayaran</h3>
                                        <div className="space-y-3">
                                            {[
                                                { id: "qris", name: "QRIS", detail: "GoPay, OVO, Dana, BSI, dll", icon: <CreditCard size={14} /> },
                                                { id: "bank", name: "Transfer Bank", detail: "BCA, Mandiri, BNI, BRI", icon: <CreditCard size={14} /> },
                                            ].map((opt) => (
                                                <div
                                                    key={opt.id}
                                                    onClick={() => setPayment(opt.id)}
                                                    className={`p-4 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${payment === opt.id ? 'bg-[#F0FDF4] border-[#22C55E]' : 'border-gray-100 hover:border-gray-200'}`}
                                                >
                                                    <div className="flex items-center gap-3">
                                                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${payment === opt.id ? 'bg-[#22C55E] text-white' : 'bg-gray-50 text-gray-400'}`}>
                                                            {opt.icon}
                                                        </div>
                                                        <div>
                                                            <p className="text-[11px] font-black text-gray-900 leading-none mb-1">{opt.name}</p>
                                                            <p className="text-[9px] text-gray-500 font-medium">{opt.detail}</p>
                                                        </div>
                                                    </div>
                                                    <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${payment === opt.id ? 'border-[#22C55E]' : 'border-gray-200'}`}>
                                                        {payment === opt.id && <div className="w-2.5 h-2.5 rounded-full bg-[#22C55E]" />}
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Bottom Alert and Button */}
                                    <div className="space-y-4">
                                        <div className="bg-[#FFF1F2] border border-[#FECDD3] rounded-xl p-3 flex items-center gap-3">
                                            <div className="w-6 h-6 rounded-full bg-[#E11D48] flex items-center justify-center text-white flex-shrink-0 animate-pulse">
                                                <Info size={12} />
                                            </div>
                                            <p className="text-[10px] font-bold text-[#E11D48] italic">
                                                18 unit tersisa! Promo hemat 20% berakhir hari ini.
                                            </p>
                                        </div>
                                        <button className="w-full bg-[#22C55E] hover:bg-[#16A34A] text-white font-black py-4 rounded-xl shadow-lg shadow-[#22C55E]/20 transition-all hover:-translate-y-1 cursor-pointer flex items-center justify-center gap-2 group">
                                            Lanjut Bayar
                                            <ArrowLeft size={18} className="rotate-180 group-hover:translate-x-1 transition-transform" />
                                        </button>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
