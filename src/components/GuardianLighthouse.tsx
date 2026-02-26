"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, useAnimation } from "framer-motion";
import { Navigation } from "lucide-react"; // Using lighthouse-like icon

/**
 * GuardianLighthouse provides visual feedback during a 3-second long-press.
 * Includes safe area awareness and a pulsing glow.
 */
export default function GuardianLighthouse() {
    const [isPressing, setIsPressing] = useState(false);
    const pressTimer = useRef<NodeJS.Timeout | null>(null);
    const controls = useAnimation();

    const handleStart = () => {
        setIsPressing(true);
        controls.start({
            scale: [1, 1.4],
            filter: ["blur(0px)", "blur(8px)"],
            opacity: [0.3, 0.8],
            transition: { duration: 3, ease: "linear" }
        });

        pressTimer.current = setTimeout(() => {
            alert("보호자 확인 중...");
            handleEnd();
        }, 3000);
    };

    const handleEnd = () => {
        setIsPressing(false);
        if (pressTimer.current) {
            clearTimeout(pressTimer.current);
            pressTimer.current = null;
        }
        controls.stop();
        controls.set({ scale: 1, filter: "blur(0px)", opacity: 0.3 });
    };

    return (
        <div
            className="fixed top-6 right-6 z-[100] safe-area-padding"
            onPointerDown={handleStart}
            onPointerUp={handleEnd}
            onPointerLeave={handleEnd}
        >
            <div className="relative cursor-help">
                {/* Lighthouse Icon */}
                <motion.div
                    animate={controls}
                    className="absolute inset-0 bg-star-glow rounded-full z-0"
                    style={{ opacity: 0 }}
                />
                <Navigation
                    className="w-10 h-10 text-star-glow opacity-30 relative z-10 transform rotate-180"
                />

                {/* Progress ring or subtext could go here */}
                {isPressing && (
                    <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: "100%" }}
                        transition={{ duration: 3, ease: "linear" }}
                        className="absolute -bottom-2 left-0 h-0.5 bg-star-gold"
                    />
                )}
            </div>
        </div>
    );
}
