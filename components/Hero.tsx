"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      // Animate Background Shapes
      gsap.to(".bg-shape", {
        y: -30,
        rotation: 5,
        duration: 5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: 1,
      });

      tl.fromTo(
        ".hero-text-element",
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, stagger: 0.1, ease: "power3.out" }
      )
        .fromTo(
          imageRef.current,
          { scale: 0.9, opacity: 0, x: 50 },
          { scale: 1, opacity: 1, x: 0, duration: 1.2, ease: "power3.out" },
          "-=0.8"
        );

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative bg-[#FAFCF8] min-h-[90vh] overflow-hidden flex items-center pt-20 md:pt-0">

      {/* BACKGROUND SHAPES - Custom SVG Pattern & Abstract Shapes */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        {/* Subtle Grid Pattern */}
        <div className="absolute inset-0 opacity-[0.05]" style={{ backgroundImage: "radial-gradient(#76BA1B 1px, transparent 1px)", backgroundSize: "40px 40px" }}></div>

        {/* Abstract Green Shapes using the brand color #76BA1B - Very subtle on white */}
        <div className="bg-shape absolute -top-[10%] -left-[5%] w-[50vw] h-[50vw] rounded-full bg-gradient-to-br from-[#E2F5D5] to-transparent opacity-60 blur-3xl"></div>
        <div className="bg-shape absolute top-[30%] right-[-10%] w-[40vw] h-[40vw] bg-[#76BA1B] rounded-full opacity-10 blur-[120px]"></div>
        <div className="bg-shape absolute bottom-[-10%] left-[30%] w-[35vw] h-[35vw] bg-[#F1F8E9] rounded-full opacity-70 blur-3xl"></div>
      </div>

      <div className="relative z-20 max-w-7xl mx-auto px-6 md:px-12 grid lg:grid-cols-2 gap-12 items-center w-full h-full">

        {/* LEFT COLUMN: TEXT */}
        <div ref={textRef} className="space-y-8 relative z-10">

          <div className="hero-text-element relative">
            <span className="inline-block px-4 py-2 rounded-full bg-[#E2F5D5] text-[#4F8A10] font-bold text-sm tracking-wide mb-4">
              #1 SUPPLIER TONER TERPERCAYA
            </span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black leading-[1.05] text-gray-900 tracking-tight">
              Cetak Lebih <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#76BA1B] to-[#4F8A10]">Sempurna.</span>
            </h1>
          </div>

          <p className="hero-text-element text-gray-600 text-lg md:text-xl max-w-lg leading-relaxed font-medium">
            Solusi refill toner dan cartridge premium untuk hasil cetak tajam, hemat biaya, dan bergaransi resmi.
          </p>

          <div className="hero-text-element flex flex-wrap gap-4 pt-2">
            <button
              className="group relative px-8 py-4 bg-[#76BA1B] text-white rounded-full font-bold text-lg shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-2">
                Pesan Sekarang <span className="text-xl transition-transform group-hover:translate-x-1">→</span>
              </span>
              <div className="absolute inset-0 bg-[#5d9b10] transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300 ease-out"></div>
            </button>

            <button
              className="group px-8 py-4 border-2 border-slate-200 text-gray-700 bg-white rounded-full font-bold text-lg hover:border-[#76BA1B] hover:text-[#76BA1B] transition-all flex items-center gap-2 shadow-sm"
            >
              Lihat Katalog
            </button>
          </div>

          <div className="hero-text-element pt-8 flex items-center gap-6 opacity-80">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-gray-200 flex items-center justify-center overflow-hidden">
                  <div className={`w-full h-full bg-slate-300`}></div>
                </div>
              ))}
            </div>
            <div className="text-sm font-semibold text-gray-500">
              <span className="text-[#76BA1B] font-bold">1,000+</span> Pelanggan Puas
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: IMAGE */}
        <div ref={imageRef} className="relative h-[500px] md:h-[700px] w-full flex items-center justify-center md:justify-end">
          <div className="relative w-full h-full max-w-[600px] max-h-[600px]">
            {/* Decorative circle behind image */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] h-[90%] bg-[#E2F5D5] rounded-full opacity-50 blur-xl animate-pulse delay-1000"></div>

            <Image
              src="/toner.png"
              alt="Printer Toner Cartridge"
              fill
              priority
              className="object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-700 ease-in-out"
            />

            {/* Floating Badge */}
            <div className="absolute bottom-[10%] -left-[5%] bg-white p-4 rounded-2xl shadow-xl animate-bounce duration-[3000ms]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#E2F5D5] rounded-full flex items-center justify-center text-[#76BA1B]">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs text-gray-500 font-semibold">Kualitas Terjamin</p>
                  <p className="text-gray-900 font-bold">Garansi 100%</p>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>

    </section>
  );
}
