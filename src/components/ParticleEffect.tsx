"use client";

import React, { useEffect, useRef } from "react";

interface Particle {
    x: number;
    y: number;
    size: number;
    speedX: number;
    speedY: number;
    opacity: number;
    life: number;
}

/**
 * ParticleEffect implements an HTML5 Canvas-based star dust system for 60fps performance.
 * It tracks mouse/touch movement and spawns golden particles with SFX structure.
 */
export default function ParticleEffect() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const particles = useRef<Particle[]>([]);
    const audioContext = useRef<AudioContext | null>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        resize();
        window.addEventListener("resize", resize);

        const createParticle = (x: number, y: number) => {
            particles.current.push({
                x,
                y,
                size: Math.random() * 3 + 1,
                speedX: (Math.random() - 0.5) * 2,
                speedY: (Math.random() - 0.5) * 2,
                opacity: 1,
                life: 1,
            });

            // SFX trigger logic
            if (audioContext.current?.state === "suspended") {
                audioContext.current.resume();
            }
            // Future SFX implementation point
        };

        const handleMouseMove = (e: MouseEvent) => {
            createParticle(e.clientX, e.clientY);
        };

        const handleTouchMove = (e: TouchEvent) => {
            if (e.touches[0]) {
                createParticle(e.touches[0].clientX, e.touches[0].clientY);
            }
        };

        const handleClick = () => {
            if (!audioContext.current) {
                audioContext.current = new (window.AudioContext || (window as any).webkitAudioContext)();
            }
        };

        window.addEventListener("mousemove", handleMouseMove);
        window.addEventListener("touchmove", handleTouchMove);
        window.addEventListener("mousedown", handleClick);

        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            for (let i = 0; i < particles.current.length; i++) {
                const p = particles.current[i];
                p.x += p.speedX;
                p.y += p.speedY;
                p.life -= 0.015;
                p.opacity = p.life > 0 ? p.life : 0;
                p.size *= 0.98;

                ctx.fillStyle = `rgba(255, 215, 0, ${p.opacity})`;
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fill();

                if (p.life <= 0) {
                    particles.current.splice(i, 1);
                    i--;
                }
            }

            requestAnimationFrame(animate);
        };
        animate();

        return () => {
            window.removeEventListener("resize", resize);
            window.removeEventListener("mousemove", handleMouseMove);
            window.removeEventListener("touchmove", handleTouchMove);
            window.removeEventListener("mousedown", handleClick);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            id="particle-canvas"
            className="fixed inset-0 pointer-events-none"
        />
    );
}
