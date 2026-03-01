import Image from "next/image";

export default function BrandMarquee() {
  return (
    <section className="bg-[#76BA1B] py-4 overflow-hidden">
      <div className="relative w-full">
        {/* Wrapper for seamless loop */}
        <div className="flex w-max animate-marquee items-center gap-5">

          {/* REPEAT CONTENT MULTIPLE TIMES FOR SMOOTH LOOP */}
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="flex gap-5 shrink-0">
              <Image
                src="/brand2.png"
                alt="Brand Marquee"
                width={700}
                height={120}
                className="object-contain h-12 w-auto brightness-0 invert opacity-80"
              />
              <Image
                src="/brand2.png"
                alt="Brand Marquee"
                width={700}
                height={120}
                className="object-contain h-12 w-auto brightness-0 invert opacity-80"
              />
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}
