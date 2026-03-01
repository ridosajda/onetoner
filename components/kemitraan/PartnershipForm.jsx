import { motion } from "framer-motion";

export default function PartnershipForm() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="w-full max-w-xl bg-white rounded-[32px] border-2 border-[#365E0D] shadow-2xl p-8 md:p-10"
    >
      <h2 className="text-2xl font-extrabold text-black mb-8">
        Formulir Kemitraan
      </h2>

      <form className="space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Input label="Nama Lengkap" placeholder="Ucup Sinaga" />
          <Input label="Nama Perusahaan / Toko" placeholder="CV. Jadi Kaya Raya Bersama" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Input label="Email Bisnis" placeholder="jadikayaraya@gmail.com" type="email" />
          <Input label="Nomor WhatsApp" placeholder="0813676767" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Select label="Jenis Kemitraan" options={["Kemitraan One Heart", "Kemitraan One Toner", "Kemitraan Retail"]} />
          <Select label="Jenis Perusahaan" options={["Commanditaire Vennootschap (CV)", "Perseroan Terbatas (PT)", "Usaha Dagang (UD)"]} />
        </div>

        <Input label="Alamat Perusahaan" full placeholder="Jl. Profesor DR. HR Boenyamin No.708, Dukuhbandong, Grendeng," />

        <div className="pt-2">
          <button
            type="submit"
            className="
              w-full
              bg-[#365E0D] text-white
              py-4 rounded-xl
              font-bold text-lg
              shadow-lg shadow-[#365E0D]/20
              hover:bg-[#2a4a0a]
              hover:shadow-xl hover:shadow-[#365E0D]/30
              hover:-translate-y-1
              transition-all duration-300
              active:translate-y-0
              cursor-pointer
            "
          >
            Daftar Sekarang
          </button>
        </div>
      </form>
    </motion.div>
  );
}

function Input({ label, full, placeholder, type = "text" }) {
  return (
    <div className={full ? "md:col-span-2" : ""}>
      <label className="block text-[15px] font-bold text-gray-900 mb-3 ml-1">
        {label}
      </label>
      <input
        type={type}
        placeholder={placeholder}
        className="
          w-full h-12
          rounded-lg
          bg-[#F3F4F6]
          border-transparent
          px-5
          text-sm text-gray-900
          placeholder-gray-400
          focus:bg-white
          focus:border-[#365E0D]
          focus:ring-2
          focus:ring-[#365E0D]/10
          transition-all duration-300
          outline-none
        "
      />
    </div>
  );
}

function Select({ label, options }) {
  return (
    <div>
      <label className="block text-[15px] font-bold text-gray-900 mb-3 ml-1">
        {label}
      </label>
      <div className="relative">
        <select
          className="
            w-full h-12
            rounded-lg
            bg-[#F3F4F6]
            border-transparent
            px-5 appearance-none
            text-sm text-gray-800
            focus:bg-white
            focus:border-[#365E0D]
            focus:ring-2
            focus:ring-[#365E0D]/10
            transition-all duration-300
            outline-none
            cursor-pointer
          "
        >
          {options.map((opt, i) => (
            <option key={i} value={opt}>{opt}</option>
          ))}
        </select>
        <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
          </svg>
        </div>
      </div>
    </div>
  );
}

