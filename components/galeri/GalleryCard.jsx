"use client";

import { motion } from "framer-motion";
import { Calendar } from "lucide-react";

export default function GalleryCard({ title, date, image, index = 0 }) {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.05, duration: 0.5 }}
            className="group relative aspect-square rounded-[24px] overflow-hidden border border-gray-100 shadow-sm cursor-pointer"
        >
            {/* IMAGE */}
            <img
                src={image}
                alt={title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />

            {/* OVERLAY */}
            <motion.div
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
                className="absolute inset-0 bg-gradient-to-t from-[#365E0D]/90 via-[#365E0D]/40 to-transparent flex flex-col justify-end p-6"
            >
                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <div className="flex items-center gap-2 text-[#E2F5D5] text-xs font-bold mb-2">
                        <Calendar size={14} />
                        <span>{date}</span>
                    </div>
                    <h3 className="text-white text-xl font-black leading-tight">
                        {title}
                    </h3>
                </div>
            </motion.div>

            {/* SUBTLE BORDER GLOW ON HOVER */}
            <div className="absolute inset-0 border-2 border-transparent group-hover:border-[#76BA1B]/30 rounded-[24px] transition-colors duration-500 pointer-events-none" />
        </motion.div>
    );
}
