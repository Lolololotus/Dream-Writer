"use client";

import { useEffect } from "react";

/**
 * UniversalProtection provides client-side protections (right-click, drag)
 * to maintain the immersive PWA experience.
 */
export default function UniversalProtection() {
    useEffect(() => {
        const handleContextMenu = (e: MouseEvent) => {
            e.preventDefault();
        };

        const handleDragStart = (e: DragEvent) => {
            e.preventDefault();
        };

        window.addEventListener("contextmenu", handleContextMenu);
        window.addEventListener("dragstart", handleDragStart);

        return () => {
            window.removeEventListener("contextmenu", handleContextMenu);
            window.removeEventListener("dragstart", handleDragStart);
        };
    }, []);

    return null;
}
