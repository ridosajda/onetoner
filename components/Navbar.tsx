"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { ChevronDown } from "lucide-react";
import Image from "next/image";
import { usePathname } from "next/navigation";


export default function Navbar() {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const BRAND_COLOR = "#76BA1B"; // Precise brand color requested

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
        ? "bg-white/90 backdrop-blur-md shadow-sm py-3"
        : "bg-transparent py-5"
        }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8 flex items-center justify-between">

        {/* Logo */}
        <Link href="/" className="flex items-center relative z-10">
          <Image
            src="/logo3.png"
            alt="OneToner Logo"
            width={140}
            height={40}
            priority
            className="object-contain w-32 md:w-40"
          />
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-8 text-[15px] font-medium text-gray-600">

          {/* Tentang Kami */}
          <Link href="/">
            <li
              className="relative group h-10 flex items-center"
              onMouseEnter={() => setOpenMenu("tentang")}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <button className="flex items-center gap-1 group-hover:text-[#76BA1B] transition-colors">
                Tentang Kami
                <ChevronDown size={14} className={`transition-transform duration-200 ${openMenu === "tentang" ? "rotate-180" : ""}`} />
              </button>

              {/* Dropdown */}
              <div className={`absolute left-0 top-full pt-2 transition-all duration-200 origin-top-left ${openMenu === "tentang"
                ? "opacity-100 scale-100 translate-y-0 visible"
                : "opacity-0 scale-95 -translate-y-2 invisible"
                }`}>
                <div className="w-56 bg-white rounded-xl shadow-xl border border-gray-100 p-2 overflow-hidden">
                  <ul className="space-y-1">
                    {["Perusahaan", "Keunggulan", "Keuntungan"].map((item) => (
                      <li
                        key={item}
                        onClick={() => {
                          const id = item.toLowerCase();
                          document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
                          setOpenMenu(null);
                        }}
                        className="px-4 py-2.5 rounded-lg hover:bg-[#F0FDF4] hover:text-[#76BA1B] cursor-pointer text-sm transition-colors"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </li>
          </Link>

          {/* Produk & Layanan */}
          <li
            className="relative group h-10 flex items-center"
            onMouseEnter={() => setOpenMenu("produk")}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <button className="flex items-center gap-1 group-hover:text-[#76BA1B] transition-colors">
              Produk & Layanan
              <ChevronDown size={14} className={`transition-transform duration-200 ${openMenu === "produk" ? "rotate-180" : ""}`} />
            </button>

            <div className={`absolute left-0 top-full pt-2 transition-all duration-200 origin-top-left ${openMenu === "produk"
              ? "opacity-100 scale-100 translate-y-0 visible"
              : "opacity-0 scale-95 -translate-y-2 invisible"
              }`}>
              <div className="w-56 bg-white rounded-xl shadow-xl border border-gray-100 p-2">
                <ul className="space-y-1">
                  {["Produk", "Service"].map((item) => (
                    <Link
                      key={item}
                      href={item === "Produk" ? "/produk" : "/service"}
                    >
                      <li
                        className="px-4 py-2.5 rounded-lg hover:bg-[#F0FDF4] hover:text-[#76BA1B] cursor-pointer text-sm transition-colors"
                      >
                        {item}
                      </li>
                    </Link>
                  ))}
                </ul>
              </div>
            </div>
          </li>

          {["Kemitraan", "Artikel", "Galeri", "Karir", "Contact"].map((item) => {
            const href = item === "Contact" ? "/contact" : `/${item.toLowerCase().replace(/\s+/g, '-')}`;
            const isActive = pathname === href;

            return (
              <li key={item}>
                <Link
                  href={href}
                  className={`transition-colors hover:text-[#76BA1B] ${isActive ? "text-[#76BA1B] font-semibold" : ""}`}
                >
                  {item}
                </Link>
              </li>
            );
          })}

        </ul>

        {/* Mobile menu button could go here */}

      </div>
    </nav>
  );
}
