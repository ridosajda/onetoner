import Link from "next/link";
import Image from "next/image";
import { Facebook, Instagram, Linkedin, Twitter, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-white border-t border-gray-100 pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

                    {/* COLUMN 1: BRAND */}
                    <div className="space-y-6">
                        <Link href="/" className="inline-block">
                            <Image
                                src="/logo3.png" // Pastikan path logo sesuai
                                alt="OneToner Logo"
                                width={160}
                                height={40}
                                className="object-contain"
                            />
                        </Link>
                        <p className="text-gray-500 text-sm leading-relaxed">
                            Solusi terbaik untuk kebutuhan toner dan cartridge printer Anda.
                            Kualitas premium, bergaransi, dan layanan memuaskan.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center text-green-600 hover:bg-green-600 hover:text-white transition">
                                <Instagram size={20} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center text-green-600 hover:bg-green-600 hover:text-white transition">
                                <Facebook size={20} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center text-green-600 hover:bg-green-600 hover:text-white transition">
                                <Linkedin size={20} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center text-green-600 hover:bg-green-600 hover:text-white transition">
                                <Twitter size={20} />
                            </a>
                        </div>
                    </div>

                    {/* COLUMN 2: PERUSAHAAN */}
                    <div>
                        <h3 className="font-bold text-gray-900 mb-6">Perusahaan</h3>
                        <ul className="space-y-4 text-sm text-gray-500">
                            <li>
                                <Link href="#" className="hover:text-green-600 transition">Tentang Kami</Link>
                            </li>
                            <li>
                                <Link href="#" className="hover:text-green-600 transition">Visi & Misi</Link>
                            </li>
                            <li>
                                <Link href="/careers" className="hover:text-green-600 transition">Karir</Link>
                            </li>
                            <li>
                                <Link href="#" className="hover:text-green-600 transition">Artikel</Link>
                            </li>
                            <li>
                                <Link href="#" className="hover:text-green-600 transition">Kebijakan Privasi</Link>
                            </li>
                        </ul>
                    </div>

                    {/* COLUMN 3: PRODUK & LAYANAN */}
                    <div>
                        <h3 className="font-bold text-gray-900 mb-6">Produk & Layanan</h3>
                        <ul className="space-y-4 text-sm text-gray-500">
                            <li>
                                <Link href="#" className="hover:text-green-600 transition">Toner Cartridge</Link>
                            </li>
                            <li>
                                <Link href="#" className="hover:text-green-600 transition">Service Printer</Link>
                            </li>
                            <li>
                                <Link href="#" className="hover:text-green-600 transition">Sewa Printer</Link>
                            </li>
                            <li>
                                <Link href="/kemitraan" className="hover:text-green-600 transition">Program Kemitraan</Link>
                            </li>
                            <li>
                                <Link href="#" className="hover:text-green-600 transition">Total Laser Care</Link>
                            </li>
                        </ul>
                    </div>

                    {/* COLUMN 4: HUBUNGI KAMI */}
                    <div>
                        <h3 className="font-bold text-gray-900 mb-6">Hubungi Kami</h3>
                        <ul className="space-y-6 text-sm text-gray-500">
                            <li className="flex items-start gap-3">
                                <MapPin className="text-green-600 mt-1 shrink-0" size={18} />
                                <span>
                                    Jl. Contoh No. 123, Kelapa Gading,<br />
                                    Jakarta Utara, Indonesia
                                </span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail className="text-green-600 shrink-0" size={18} />
                                <span>sales@onetoner.id</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone className="text-green-600 shrink-0" size={18} />
                                <span>(021) 1234-5678</span>
                            </li>
                        </ul>
                    </div>

                </div>

                {/* BOTTOM COPYRIGHT */}
                <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-400">
                    <p>&copy; {new Date().getFullYear()} PT. Anugerah Karya Mandiri Indonesia. All rights reserved.</p>
                    <div className="flex gap-6">
                        <Link href="#" className="hover:text-green-600">Terms of Service</Link>
                        <Link href="#" className="hover:text-green-600">Privacy Policy</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
