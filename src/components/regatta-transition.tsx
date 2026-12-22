"use client";

import React, {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useRef,
    useState,
} from "react";
import { AnimatePresence, motion } from "motion/react";
import { FORGE_EASE } from "@/components/forge-motion";

interface RegattaTransitionContextValue {
    launchRegattaTransition: (url: string) => void;
}

const RegattaTransitionContext = createContext<RegattaTransitionContextValue>({
    launchRegattaTransition: (url: string) => {
        window.location.href = url;
    },
});

export function useRegattaTransition() {
    return useContext(RegattaTransitionContext);
}

export function RegattaTransitionProvider({
    children,
}: {
    children: React.ReactNode;
}) {
    const [targetUrl, setTargetUrl] = useState<string | null>(null);
    const timerRef = useRef<number | null>(null);

    const launchRegattaTransition = useCallback((url: string) => {
        setTargetUrl(url);
        if (timerRef.current) window.clearTimeout(timerRef.current);
        timerRef.current = window.setTimeout(() => {
            window.location.href = url;
        }, 1250);
    }, []);

    // Reset overlay if user navigates back with browser Back button
    useEffect(() => {
        const onPageShow = () => setTargetUrl(null);
        window.addEventListener("pageshow", onPageShow);
        return () => {
            window.removeEventListener("pageshow", onPageShow);
            if (timerRef.current) window.clearTimeout(timerRef.current);
        };
    }, []);

    return (
        <RegattaTransitionContext.Provider value={{ launchRegattaTransition }}>
            {children}
            <AnimatePresence>
                {targetUrl && <LightTunnelOverlay />}
            </AnimatePresence>
        </RegattaTransitionContext.Provider>
    );
}

/**
 * Swirling fibre-optic Light Tunnel transition (ReactBits Light Tunnel style)
 * tuned to Forge In Legacy molten-gold & white-amber comets racing into depth.
 */
function LightTunnelOverlay() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        let animId = 0;
        let width = 0;
        let height = 0;
        let elapsed = 0;

        const resize = () => {
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            width = window.innerWidth;
            height = window.innerHeight;
            canvas.width = width * dpr;
            canvas.height = height * dpr;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        };

        resize();
        window.addEventListener("resize", resize);

        const STRANDS = 64;
        const comets = Array.from({ length: 88 }, (_, i) => ({
            strand: i % STRANDS,
            z: Math.random(),
            speed: 0.012 + Math.random() * 0.018,
            len: 0.12 + Math.random() * 0.14,
            amber: i % 3 !== 0,
        }));

        const render = () => {
            elapsed += 0.016;
            const warp = 1 + elapsed * 2.4;

            ctx.globalCompositeOperation = "source-over";
            ctx.fillStyle = "#05070B";
            ctx.fillRect(0, 0, width, height);

            ctx.globalCompositeOperation = "lighter";

            const cx = width * 0.5;
            const cy = height * 0.5;
            const innerRadius = Math.min(width, height) * 0.16;
            const maxR = Math.hypot(cx, cy) * 1.15;

            // Subtle dark core depth vignette
            const centerGlow = ctx.createRadialGradient(
                cx,
                cy,
                innerRadius * 0.5,
                cx,
                cy,
                maxR * 0.5
            );
            centerGlow.addColorStop(0, "rgba(0, 0, 0, 0)");
            centerGlow.addColorStop(0.28, "rgba(255, 255, 255, 0.14)");
            centerGlow.addColorStop(0.55, "rgba(226, 232, 240, 0.05)");
            centerGlow.addColorStop(1, "rgba(0, 0, 0, 0)");
            ctx.fillStyle = centerGlow;
            ctx.fillRect(0, 0, width, height);

            // Swirling fibre-optic guide curves
            for (let s = 0; s < STRANDS; s++) {
                const baseAngle = (s / STRANDS) * Math.PI * 2 + elapsed * 0.35;
                ctx.beginPath();
                for (let step = 0; step <= 18; step++) {
                    const t = step / 18;
                    const r = innerRadius + Math.pow(t, 1.55) * maxR;
                    const swirl = baseAngle + t * 0.85;
                    const px = cx + Math.cos(swirl) * r;
                    const py = cy + Math.sin(swirl) * r;
                    if (step === 0) ctx.moveTo(px, py);
                    else ctx.lineTo(px, py);
                }
                ctx.strokeStyle = "rgba(255, 255, 255, 0.12)";
                ctx.lineWidth = 1;
                ctx.stroke();
            }

            // Bright comets of light racing into depth / outward
            for (const c of comets) {
                c.z += c.speed * warp;
                if (c.z > 1.25) c.z = 0.02;

                const baseAngle =
                    (c.strand / STRANDS) * Math.PI * 2 + elapsed * 0.35;
                const tEnd = Math.min(1, c.z);
                const tStart = Math.max(0, tEnd - c.len * Math.min(2, warp));

                const r0 = innerRadius + Math.pow(tStart, 1.55) * maxR;
                const a0 = baseAngle + tStart * 0.85;
                const x0 = cx + Math.cos(a0) * r0;
                const y0 = cy + Math.sin(a0) * r0;

                const r1 = innerRadius + Math.pow(tEnd, 1.55) * maxR;
                const a1 = baseAngle + tEnd * 0.85;
                const x1 = cx + Math.cos(a1) * r1;
                const y1 = cy + Math.sin(a1) * r1;

                const grad = ctx.createLinearGradient(x0, y0, x1, y1);
                grad.addColorStop(0, "rgba(255, 255, 255, 0)");
                grad.addColorStop(
                    0.6,
                    c.amber
                        ? "rgba(252, 252, 252, 0.64)"
                        : "rgba(255, 255, 255, 0.9)"
                );
                grad.addColorStop(1, "rgba(255, 255, 255, 1)");

                ctx.beginPath();
                ctx.moveTo(x0, y0);
                ctx.lineTo(x1, y1);
                ctx.strokeStyle = grad;
                ctx.lineWidth = 1.8 + tEnd * 2.2;
                ctx.lineCap = "round";
                ctx.stroke();
            }

            animId = requestAnimationFrame(render);
        };

        animId = requestAnimationFrame(render);

        return () => {
            cancelAnimationFrame(animId);
            window.removeEventListener("resize", resize);
        };
    }, []);

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: FORGE_EASE }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#05070B]"
        >
            <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.45, ease: FORGE_EASE }}
                className="relative z-10 text-center px-6 py-4 rounded-full bg-black/60 backdrop-blur-md border border-white/30 shadow-[0_0_40px_rgba(255,255,255,0.22)]"
            >
                <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-slate-300">
                    Forge In Legacy • Entering Portal
                </p>
                <p className="font-serif text-xl md:text-2xl font-bold text-white mt-0.5">
                    98th COEP Regatta
                </p>
            </motion.div>
        </motion.div>
    );
}
