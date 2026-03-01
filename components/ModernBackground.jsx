import React from 'react';

export default function ModernBackground() {
    return (
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
            {/* Top Left Blob */}
            <div
                className="absolute -left-[15%] -top-[10%] w-[50vw] h-[50vw] bg-[#E2F5D5] opacity-50 blur-[100px]"
                style={{ borderRadius: "60% 40% 30% 70% / 60% 30% 70% 40%" }}
            />

            {/* Middle Right Blob */}
            <div
                className="absolute -right-[10%] top-[20%] w-[45vw] h-[45vw] bg-[#F1F8E9] opacity-60 blur-[80px]"
                style={{ borderRadius: "30% 70% 70% 30% / 50% 60% 40% 50%" }}
            />

            {/* Bottom Right Blob */}
            <div
                className="absolute -right-[5%] -bottom-[5%] w-[35vw] h-[35vw] bg-[#E8F5E9] opacity-70 blur-[90px]"
                style={{ borderRadius: "50% 50% 20% 80% / 30% 40% 60% 70%" }}
            />

            {/* Center-ish subtle accent */}
            <div
                className="absolute left-[30%] top-[40%] w-[30vw] h-[30vw] bg-[#F9FBE7] opacity-30 blur-[120px]"
                style={{ borderRadius: "40% 60% 50% 50% / 40% 40% 60% 60%" }}
            />

            {/* Decorative Lines - matching the "folded" texture in the image */}
            <svg
                className="absolute inset-0 w-full h-full opacity-[0.1]"
                viewBox="0 0 1440 800"
                preserveAspectRatio="none"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
            >
                <path d="M-100 200 C 300 100, 600 400, 1000 100 C 1300 -100, 1600 200, 1600 200" stroke="#365E0D" strokeWidth="1" />
                <path d="M-100 400 C 400 300, 800 600, 1200 300 C 1500 100, 1600 400, 1600 400" stroke="#365E0D" strokeWidth="1" />
                <path d="M-100 600 C 200 500, 500 800, 900 500 C 1200 300, 1600 600, 1600 600" stroke="#365E0D" strokeWidth="1" />
            </svg>
        </div>
    );
}
