import { motion } from "framer-motion";
import Link from "next/link";

export default function JobCard({ category, title, desc, index = 0, id = "1" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ y: -5 }}
      className="border border-gray-100 rounded-[24px] p-6 bg-white flex flex-col h-full shadow-sm hover:shadow-xl transition-all duration-300"
    >
      {/* TOP */}
      <div className="flex justify-between items-center mb-5">
        <span className="px-5 py-1.5 rounded-full bg-[#E2F5D5] text-[#365E0D] text-xs font-bold tracking-wide">
          {category.toUpperCase()}
        </span>
        <span className="text-gray-400 font-medium text-xs">
          Full Time
        </span>
      </div>

      {/* CONTENT */}
      <h3 className="text-xl md:text-2xl text-gray-900 font-black mb-3 leading-tight">
        {title}
      </h3>

      <p className="text-gray-600 text-sm leading-relaxed font-medium">
        {desc}
      </p>

      {/* ACTION */}
      <div className="mt-6 flex justify-end">
        <Link href={`/karir/${id}`}>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="
              px-6 py-2.5
              border-2 border-gray-100
              rounded-full
              text-gray-500 font-bold text-xs
              hover:border-[#76BA1B] hover:text-[#76BA1B]
              transition-all duration-300
              cursor-pointer
            "
          >
            LAMAR SEKARANG →
          </motion.button>
        </Link>
      </div>
    </motion.div>
  );
}
