import { motion } from "framer-motion";

export default function BenefitItem({ text, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ x: 5 }}
      className="flex items-center gap-3 group cursor-pointer"
    >
      <div className="w-5 h-5 rounded-full bg-[#365E0D] flex items-center justify-center shrink-0 shadow-sm group-hover:scale-110 transition-transform duration-300" />
      <p className="text-gray-900 font-bold text-base md:text-lg">{text}</p>
    </motion.div>
  );
}
