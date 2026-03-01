"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Calendar, ArrowRight } from "lucide-react";

export default function ArticleCard({ id, title, date, category, image, index = 0 }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            className="group bg-white rounded-[24px] overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col h-full"
        >
            {/* IMAGE CONTAINER */}
            <div className="relative h-56 overflow-hidden">
                <motion.img
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                    src={image}
                    alt={title}
                    className="w-full h-full object-cover transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                    <span className="px-4 py-1.5 rounded-full bg-white/90 backdrop-blur-md text-[#365E0D] text-xs font-bold tracking-wide shadow-sm">
                        {category.toUpperCase()}
                    </span>
                </div>
            </div>

            {/* CONTENT */}
            <div className="p-6 flex flex-col flex-grow">
                <div className="flex items-center gap-2 text-gray-400 text-xs font-bold mb-3">
                    <Calendar size={14} className="text-[#76BA1B]" />
                    <span>{date}</span>
                </div>

                <h3 className="text-xl font-black text-gray-900 mb-4 leading-tight group-hover:text-[#76BA1B] transition-colors line-clamp-2">
                    {title}
                </h3>

                <div className="mt-auto pt-4 border-t border-gray-50 flex justify-end">
                    <Link href={`/artikel/${id}`}>
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="flex items-center gap-2 text-[#365E0D] font-bold text-sm hover:text-[#76BA1B] transition-all cursor-pointer group/btn"
                        >
                            Baca Artikel
                            <ArrowRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
                        </motion.button>
                    </Link>
                </div>
            </div>
        </motion.div>
    );
}
