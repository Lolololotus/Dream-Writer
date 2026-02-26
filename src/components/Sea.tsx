"use client";

import React from "react";
import { motion } from "framer-motion";

/**
 * Sea component occupies the bottom 40% of the screen.
 * It features a rippling sea animation and a small wooden boat.
 */
export default function Sea() {
    const handleBoatClick = (e: React.MouseEvent) => {
        e.stopPropagation();
        console.log("Coming Soon: Writer's Note");
    };

    return (
        <section className="sea-region w-full h-[40vh] bg-indigo-night/80 relative overflow-hidden">
            {/* Ocean Ripples Overlay */}
            <div className="absolute inset-0">
                {[...Array(3)].map((_, i) => (
                    <motion.div
                        key={i}
                        animate={{
                            x: [-20, 20, -20],
                            opacity: [0.1, 0.2, 0.1],
                        }}
                        transition={{
                            duration: 5 + i * 2,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                        className="absolute inset-0 bg-gradient-to-t from-transparent via-star-glow/5 to-transparent border-t border-star-glow/10"
                        style={{ top: `${20 * (i + 1)}%` }}
                    />
                ))}
            </div>

            {/* Wooden Boat */}
            <motion.div
                onClick={handleBoatClick}
                animate={{
                    y: [0, -8, 0],
                    rotate: [-2, 2, -2],
                }}
                transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="absolute bottom-1/4 left-1/2 -translate-x-1/2 cursor-pointer group"
            >
                {/* Boat Simple SVG */}
                <svg
                    viewBox="0 0 100 40"
                    className="w-24 md:w-32 fill-amber-900/80 stroke-amber-700/50 transition-transform group-hover:scale-110"
                >
                    <path d="M10 20 Q50 30 90 20 L80 40 L20 40 Z" />
                    <line x1="50" y1="5" x2="50" y2="25" strokeWidth="2" />
                    <path d="M50 5 L70 15 L50 25 Z" fill="rgba(255,255,255,0.4)" stroke="none" />
                </svg>
            </motion.div>
        </section>
    );
}
