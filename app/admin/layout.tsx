"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    LayoutDashboard,
    ShoppingBag,
    FileText,
    Users,
    Image as ImageIcon,
    Briefcase,
    LogOut,
    Menu,
    X,
    Bell,
    Search,
    ChevronRight,
    Wrench,
    MessageSquare
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const SIDEBAR_ITEMS = [
    { name: "Dashboard", href: "/admin", icon: LayoutDashboard },
    { name: "Produk & Pesanan", href: "/admin/produk", icon: ShoppingBag },
    { name: "Layanan Service", href: "/admin/service", icon: Wrench },
    { name: "Pesan Kontak", href: "/admin/contact", icon: MessageSquare },
    { name: "Artikel", href: "/admin/artikel", icon: FileText },
    { name: "Kemitraan", href: "/admin/kemitraan", icon: Users },
    { name: "Galeri", href: "/admin/galeri", icon: ImageIcon },
    { name: "Karir", href: "/admin/karir", icon: Briefcase },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);

    return (
        <div className="min-h-screen bg-[#F8FAFC] flex font-sans">
            {/* Sidebar */}
            <aside
                className={`fixed inset-y-0 left-0 z-50 transition-all duration-300 bg-white border-r border-slate-200 ${isSidebarOpen ? "w-64" : "w-20"
                    } hidden md:flex flex-col`}
            >
                <div className="p-6 flex items-center gap-3">
                    <div className="w-8 h-8 bg-[#76BA1B] rounded-lg flex items-center justify-center text-white font-black">
                        O
                    </div>
                    {isSidebarOpen && (
                        <span className="font-bold text-slate-800 tracking-tight">OneToner Admin</span>
                    )}
                </div>

                <nav className="flex-grow px-3 py-4 space-y-1">
                    {SIDEBAR_ITEMS.map((item) => {
                        const isActive = pathname === item.href;
                        return (
                            <Link
                                key={item.name}
                                href={item.href}
                                className={`flex items-center gap-3 px-3 py-3 rounded-xl transition-all group ${isActive
                                    ? "bg-[#76BA1B]/10 text-[#76BA1B]"
                                    : "text-slate-500 hover:bg-slate-50 hover:text-slate-800"
                                    }`}
                            >
                                <item.icon size={20} className={isActive ? "text-[#76BA1B]" : "group-hover:text-slate-800"} />
                                {isSidebarOpen && (
                                    <span className="font-semibold text-sm">{item.name}</span>
                                )}
                                {isActive && isSidebarOpen && (
                                    <motion.div
                                        layoutId="active-pill"
                                        className="ml-auto w-1.5 h-5 bg-[#76BA1B] rounded-full"
                                    />
                                )}
                            </Link>
                        );
                    })}
                </nav>

                <div className="p-4 border-t border-slate-100">
                    <button className="w-full flex items-center gap-3 px-3 py-3 rounded-xl text-slate-500 hover:bg-red-50 hover:text-red-600 transition-all group">
                        <LogOut size={20} />
                        {isSidebarOpen && <span className="font-semibold text-sm">Logout</span>}
                    </button>
                </div>

                {/* Toggle Button */}
                <button
                    onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                    className="absolute -right-3 top-20 bg-white border border-slate-200 rounded-full p-1 text-slate-400 hover:text-[#76BA1B] transition-colors shadow-sm"
                >
                    <ChevronRight size={16} className={`transition-transform duration-300 ${isSidebarOpen ? "rotate-180" : ""}`} />
                </button>
            </aside>

            {/* Main Content */}
            <div className={`flex-grow flex flex-col transition-all duration-300 ${isSidebarOpen ? "md:ml-64" : "md:ml-20"}`}>
                {/* Header */}
                <header className="h-20 bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-40 px-8 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <button className="md:hidden text-slate-500">
                            <Menu size={24} />
                        </button>
                        <div className="relative hidden sm:block">
                            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                            <input
                                type="text"
                                placeholder="Search anything..."
                                className="pl-10 pr-4 py-2 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-[#76BA1B]/20 outline-none text-sm w-64"
                            />
                        </div>
                    </div>

                    <div className="flex items-center gap-6">
                        <button className="relative text-slate-500 hover:text-slate-800 transition-colors">
                            <Bell size={20} />
                            <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 border-2 border-white rounded-full"></span>
                        </button>
                        <div className="h-8 w-[1px] bg-slate-200 mx-2"></div>
                        <div className="flex items-center gap-3">
                            <div className="text-right hidden sm:block">
                                <p className="text-xs font-bold text-slate-800 leading-none">Admin OneToner</p>
                                <p className="text-[10px] text-slate-400 font-medium tracking-wide">SUPER ADMIN</p>
                            </div>
                            <div className="w-10 h-10 bg-slate-100 rounded-xl overflow-hidden border border-slate-200">
                                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Admin" alt="Avatar" className="w-full h-full object-cover" />
                            </div>
                        </div>
                    </div>
                </header>

                <main className="p-8">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={pathname}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.2 }}
                        >
                            {children}
                        </motion.div>
                    </AnimatePresence>
                </main>
            </div>
        </div>
    );
}
