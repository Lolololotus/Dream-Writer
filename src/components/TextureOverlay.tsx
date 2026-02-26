"use client";

import React from "react";

/**
 * TextureOverlay provides a performant, high-quality rough paper/print texture
 * using SVG feTurbulence filters.
 */
export default function TextureOverlay() {
    return (
        <div
            id="texture-overlay-container"
            className="fixed inset-0 pointer-events-none opacity-[0.12] mix-blend-multiply"
        >
            <svg className="w-full h-full opacity-0 invisible" aria-hidden="true">
                <filter id="noiseFilter">
                    <feTurbulence
                        type="fractalNoise"
                        baseFrequency="0.65"
                        numOctaves="3"
                        stitchTiles="stitch"
                    />
                    <feColorMatrix
                        type="matrix"
                        values="0 0 0 0 0
                    0 0 0 0 0
                    0 0 0 0 0
                    0 0 0 0.5 0.5"
                    />
                </filter>
            </svg>
            <div
                className="w-full h-full"
                style={{
                    filter: "url(#noiseFilter)",
                    // For legacy browser support or better contrast
                    backgroundImage: "url('https://www.transparenttextures.com/patterns/natural-paper.png')",
                }}
            />
        </div>
    );
}
