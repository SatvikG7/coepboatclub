"use client";

import React, { useEffect, useRef } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { FORGE_EASE } from "@/components/forge-motion";

const MILESTONE_DATES = [
    "31·01·2026",
    "05·12·2025",
    "24·10·2025",
    "06·10·2025",
    "01·10·2025",
    "EST·1928",
    "98TH·REGATTA",
    "MULA·RIVER",
];

function cubicAt(p0: number, p1: number, p2: number, p3: number, t: number) {
    const u = 1 - t;
    return (
        u * u * u * p0 +
        3 * u * u * t * p1 +
        3 * u * t * t * p2 +
        t * t * t * p3
    );
}

/**
 * Volumetric additive-blended energy stream canvas inspired by ReactBits Pro ASCII Stream,
 * tuned to Forge In Legacy molten-amber/orange beams with drifting event dates.
 */
export function YggdrasilStreamBanner({ className }: { className?: string }) {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        let animId = 0;
        let width = 0;
        let height = 0;
        let time = 0;

        const resize = () => {
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            const rect = canvas.getBoundingClientRect();
            width = rect.width;
            height = rect.height;
            canvas.width = width * dpr;
            canvas.height = height * dpr;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        };

        resize();
        window.addEventListener("resize", resize);

        const lanes = [-4, -3, -2, -1, 0, 1, 2, 3, 4];

        const pulses = Array.from({ length: 18 }, (_, i) => ({
            lane: lanes[i % lanes.length],
            t: Math.random(),
            speed: 0.0045 + Math.random() * 0.006,
            len: 0.08 + Math.random() * 0.08,
        }));

        const glyphs = Array.from({ length: 32 }, (_, i) => ({
            lane: lanes[i % lanes.length],
            t: Math.random(),
            speed: 0.0014 + Math.random() * 0.0016,
            label: MILESTONE_DATES[i % MILESTONE_DATES.length],
            alpha: 0.35 + Math.random() * 0.5,
        }));

        const render = () => {
            time += 0.016;
            ctx.globalCompositeOperation = "source-over";
            ctx.fillStyle = "#07090E";
            ctx.fillRect(0, 0, width, height);

            // Switch to additive blending for true volumetric light bloom
            ctx.globalCompositeOperation = "lighter";

            const cy = height * 0.52;
            const pinchX = width * 0.52;

            // Subtle dark vignette behind the center title so text stays crisp
            const coreGrad = ctx.createRadialGradient(
                pinchX,
                cy,
                4,
                pinchX,
                cy,
                width * 0.36
            );
            coreGrad.addColorStop(0, "rgba(180, 83, 9, 0.14)");
            coreGrad.addColorStop(0.45, "rgba(217, 119, 6, 0.06)");
            coreGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
            ctx.fillStyle = coreGrad;
            ctx.fillRect(0, 0, width, height);

            // Draw clean, slightly darker molten-bronze Bezier streams
            for (const lane of lanes) {
                const wave = Math.sin(time * 0.9 + lane) * 4;
                const spread = lane * (height * 0.13) + wave;
                const y0 = cy + spread * 1.55;
                const y1 = cy + spread * 0.18;
                const y2 = cy - spread * 0.18;
                const y3 = cy - spread * 1.55;

                const drawCurve = () => {
                    ctx.beginPath();
                    ctx.moveTo(0, y0);
                    ctx.bezierCurveTo(
                        width * 0.36,
                        y1,
                        width * 0.68,
                        y2,
                        width,
                        y3
                    );
                };

                // Pass 1: Soft bronze aura
                drawCurve();
                ctx.strokeStyle =
                    lane === 0
                        ? "rgba(217, 119, 6, 0.12)"
                        : "rgba(180, 83, 9, 0.07)";
                ctx.lineWidth = lane === 0 ? 10 : 6;
                ctx.stroke();

                // Pass 2: Clean amber-bronze line
                drawCurve();
                ctx.strokeStyle =
                    lane === 0
                        ? "rgba(245, 158, 11, 0.34)"
                        : "rgba(217, 119, 6, 0.2)";
                ctx.lineWidth = lane === 0 ? 2.2 : 1.25;
                ctx.stroke();
            }

            // High-speed traveling light flares along each stream
            for (const pulse of pulses) {
                pulse.t += pulse.speed;
                if (pulse.t > 1.1) pulse.t = -0.1;

                const spread = pulse.lane * (height * 0.13);
                const y0 = cy + spread * 1.55;
                const y1 = cy + spread * 0.18;
                const y2 = cy - spread * 0.18;
                const y3 = cy - spread * 1.55;

                const tEnd = Math.min(1, Math.max(0, pulse.t));
                const tStart = Math.min(1, Math.max(0, pulse.t - pulse.len));

                const xStart = tStart * width;
                const yStart = cubicAt(y0, y1, y2, y3, tStart);
                const xEnd = tEnd * width;
                const yEnd = cubicAt(y0, y1, y2, y3, tEnd);

                const flareGrad = ctx.createLinearGradient(
                    xStart,
                    yStart,
                    xEnd,
                    yEnd
                );
                flareGrad.addColorStop(0, "rgba(234, 88, 12, 0)");
                flareGrad.addColorStop(0.6, "rgba(251, 191, 36, 0.8)");
                flareGrad.addColorStop(1, "rgba(255, 255, 255, 0.95)");

                ctx.beginPath();
                ctx.moveTo(xStart, yStart);
                ctx.lineTo(xEnd, yEnd);
                ctx.strokeStyle = flareGrad;
                ctx.lineWidth = 3;
                ctx.stroke();
            }

            // Drifting real event dates riding the glowing streams
            ctx.font = "600 11px ui-monospace, SFMono-Regular, monospace";
            ctx.textAlign = "center";
            for (const g of glyphs) {
                g.t += g.speed;
                if (g.t > 1) g.t = 0;

                const spread = g.lane * (height * 0.13);
                const y0 = cy + spread * 1.55;
                const y1 = cy + spread * 0.18;
                const y2 = cy - spread * 0.18;
                const y3 = cy - spread * 1.55;

                const x = g.t * width;
                const y = cubicAt(y0, y1, y2, y3, g.t);
                const fade = Math.sin(g.t * Math.PI);

                ctx.fillStyle = `rgba(254, 240, 138, ${g.alpha * fade})`;
                ctx.fillText(g.label, x, y - 6);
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
        <canvas
            ref={canvasRef}
            aria-hidden="true"
            className={cn("w-full h-full pointer-events-none", className)}
        />
    );
}

/**
 * Glowing curved SVG branch connecting the Yggdrasil central trunk to an event node.
 */
export function GlowingBranch({ side }: { side: "left" | "right" }) {
    const isLeft = side === "left";
    return (
        <svg
            viewBox="0 0 120 44"
            preserveAspectRatio="none"
            fill="none"
            aria-hidden="true"
            className={cn(
                "hidden md:block w-14 lg:w-[72px] h-11 shrink-0 overflow-visible",
                isLeft ? "" : "-scale-x-100"
            )}
        >
            <defs>
                <filter
                    id={`branch-glow-${side}`}
                    x="-20%"
                    y="-40%"
                    width="140%"
                    height="180%"
                >
                    <feGaussianBlur stdDeviation="3" result="blur" />
                    <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                    </feMerge>
                </filter>
                <linearGradient
                    id={`yggdrasil-grad-${side}`}
                    x1="120"
                    y1="22"
                    x2="6"
                    y2="22"
                    gradientUnits="userSpaceOnUse"
                >
                    <stop offset="0%" stopColor="#F59E0B" />
                    <stop offset="55%" stopColor="#FBBF24" />
                    <stop offset="100%" stopColor="#EA580C" />
                </linearGradient>
            </defs>
            <motion.path
                d="M 120 22 C 80 22, 55 8, 6 22"
                stroke={`url(#yggdrasil-grad-${side})`}
                strokeWidth="2.5"
                strokeLinecap="round"
                filter={`url(#branch-glow-${side})`}
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.75, ease: FORGE_EASE }}
            />
            <motion.circle
                cx="6"
                cy="22"
                r="4.5"
                fill="#FBBF24"
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.4, delay: 0.45 }}
            />
        </svg>
    );
}
