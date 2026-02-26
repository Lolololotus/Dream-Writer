"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInspirationStore } from "@/store/useInspirationStore";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Dialogue from "./Dialogue";

/**
 * Gallery component provides an immersive Monet art slider.
 * Includes AudioContext for Debussy's Arabesque No.1 with fade-in logic.
 */
export default function Gallery() {
    const { images, currentImageIndex, setCurrentImageIndex, setViewMode } = useInspirationStore();
    const [isPlaying, setIsPlaying] = useState(false);
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const audioContext = useRef<AudioContext | null>(null);
    const gainNode = useRef<GainNode | null>(null);

    useEffect(() => {
        // Initialize Audio
        const audio = new Audio("https://www.chosic.com/wp-content/uploads/2020/07/Debussy-Arabesque-No.-1.mp3");
        audio.loop = true;
        audioRef.current = audio;

        return () => {
            if (audioRef.current) {
                audioRef.current.pause();
                audioRef.current = null;
            }
        };
    }, []);

    const startAudio = () => {
        if (!audioRef.current || isPlaying) return;

        if (!audioContext.current) {
            audioContext.current = new (window.AudioContext || (window as any).webkitAudioContext)();
            gainNode.current = audioContext.current.createGain();
            const source = audioContext.current.createMediaElementSource(audioRef.current);
            source.connect(gainNode.current);
            gainNode.current.connect(audioContext.current.destination);
        }

        gainNode.current!.gain.setValueAtTime(0, audioContext.current.currentTime);
        audioRef.current.play();
        gainNode.current!.gain.linearRampToValueAtTime(0.3, audioContext.current.currentTime + 3);
        setIsPlaying(true);
    };

    const handleNext = () => {
        setCurrentImageIndex((currentImageIndex + 1) % images.length);
    };

    const handlePrev = () => {
        setCurrentImageIndex((currentImageIndex - 1 + images.length) % images.length);
    };

    useEffect(() => {
        // Attempt Fullscreen
        if (document.documentElement.requestFullscreen) {
            document.documentElement.requestFullscreen().catch(() => {
                console.log("Fullscreen request denied or blocked by user interaction");
            });
        }

        return () => {
            if (document.fullscreenElement && document.exitFullscreen) {
                document.exitFullscreen();
            }
        };
    }, []);

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-indigo-night flex flex-col"
            onClick={startAudio}
        >
            {/* Top Bar / Close */}
            <div className="absolute top-6 left-6 z-[210]">
                <button
                    onClick={() => setViewMode("home")}
                    className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors text-star-glow"
                >
                    <X className="w-8 h-8" />
                </button>
            </div>

            {/* Main Slider Area */}
            <div className="flex-1 relative flex items-center justify-center p-8 md:p-16">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={currentImageIndex}
                        initial={{ x: 50, opacity: 0, scale: 0.95 }}
                        animate={{ x: 0, opacity: 1, scale: 1 }}
                        exit={{ x: -50, opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="relative w-full h-full max-w-5xl rounded-2xl overflow-hidden shadow-2xl border border-white/10"
                    >
                        <img
                            src={images[currentImageIndex].url}
                            alt={images[currentImageIndex].title}
                            className="w-full h-full object-cover"
                        />

                        {/* Image Info Overlay */}
                        <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/80 to-transparent">
                            <h2 className="text-3xl font-bold text-star-glow mb-2">{images[currentImageIndex].title}</h2>
                            <p className="text-white/70 text-lg italic">{images[currentImageIndex].year} · {images[currentImageIndex].description}</p>
                        </div>
                    </motion.div>
                </AnimatePresence>

                {/* Navigation Arrows */}
                <button
                    onClick={(e) => { e.stopPropagation(); handlePrev(); }}
                    className="absolute left-4 md:left-12 p-3 bg-white/5 rounded-full hover:bg-white/15 text-white/50 hover:text-white"
                >
                    <ChevronLeft className="w-10 h-10" />
                </button>
                <button
                    onClick={(e) => { e.stopPropagation(); handleNext(); }}
                    className="absolute right-4 md:right-12 p-3 bg-white/5 rounded-full hover:bg-white/15 text-white/50 hover:text-white"
                >
                    <ChevronRight className="w-10 h-10" />
                </button>
            </div>

            {/* Dialogue System Area */}
            <div className="h-[35%] flex-none p-6 md:p-10">
                <Dialogue />
            </div>

            {!isPlaying && (
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center pointer-events-none">
                    <motion.p
                        animate={{ opacity: [0.4, 1, 0.4] }}
                        transition={{ repeat: Infinity, duration: 2 }}
                        className="text-star-glow text-xl font-medium"
                    >
                        화면을 터치하여 영감을 깨워주세요...
                    </motion.p>
                </div>
            )}
        </motion.div>
    );
}
