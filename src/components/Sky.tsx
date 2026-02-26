"use client";

import React from "react";
import { motion } from "framer-motion";
import { useInspirationStore } from "@/store/useInspirationStore";

/**
 * Sky component occupies the top 60% of the screen.
 * It features a Monet-style background and the pulsing 'Dream Star' (Jimini).
 */
export default function Sky() {
    const setViewMode = useInspirationStore((state) => state.setViewMode);

    const handleClick = () => {
        setViewMode("gallery");
        console.log("Coming Soon: Inspiration Flow");
    };

    return (
        <section
            onClick={handleClick}
            className="sky-region w-full h-[60vh] flex items-center justify-center overflow-hidden cursor-pointer"
            style={{
                backgroundImage: "url('/assets/monet_sky_background.png')",
                backgroundSize: "cover",
                backgroundPosition: "center",
            }}
        >
            {/* Monet Background Overlay for extra depth */}
            <div className="absolute inset-0 bg-indigo-night/40 mix-blend-overlay" />

            {/* Dream Star (Jimini) */}
            <motion.div
                animate={{
                    scale: [1, 1.15, 1],
                    opacity: [0.8, 1, 0.8],
                    filter: ["blur(4px)", "blur(0px)", "blur(4px)"],
                }}
                transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="relative z-10 w-24 h-24 md:w-32 md:h-32"
            >
                {/* Glow effect */}
                <div className="absolute inset-0 bg-star-glow rounded-full blur-2xl opacity-40 scale-150" />

                {/* Star Body */}
                <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_0_15px_rgba(255,215,0,0.8)] text-star-gold fill-current">
                    <path d="M50 0 L63 35 L100 35 L70 58 L82 95 L50 72 L18 95 L30 58 L0 35 L37 35 Z" />
                </svg>
            </motion.div>
        </section>
    );
}
