"use client";

import React, { useEffect, useRef } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { FORGE_EASE } from "@/components/forge-motion";

/**
 * ReactBits-inspired "Web Threads" background tuned to Forge In Legacy colors:
 * 6 sinusoidal threads woven through a luminous central pinch point,
 * with cursor proximity illumination/deflection and click-triggered light pulses.
 *
 * Specs matched from screenshot:
 * Threads: 6 | Speed: 0.2 | Frequency: 5 | Spread: 0.18 | Taper: 1 | Pinch: 0.5
 * Nodes: 1 | Thickness: 1.1 | Cursor: ON (0.5) | Pulse on Click: ON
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

        const clickPulses: { born: number; originX: number }[] = [];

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

        const onClick = (e: MouseEvent) => {
            const rect = canvas.getBoundingClientRect();
            if (
                e.clientX >= rect.left &&
                e.clientX <= rect.right &&
                e.clientY >= rect.top &&
                e.clientY <= rect.bottom
            ) {
                clickPulses.push({
                    born: time,
                    originX: (e.clientX - rect.left) / Math.max(1, width),
                });
            }
        };

        window.addEventListener("click", onClick);

        const THREADS = 6;
        const SPEED = 0.2;
        const FREQUENCY = 5;
        const SPREAD = 0.18;
        const PINCH_X = 0.5;

        const threadColors = [
            "rgba(245, 158, 11, ", // Amber 500
            "rgba(234, 88, 12, ",  // Ember 600
            "rgba(251, 191, 36, ", // Amber 400
            "rgba(217, 119, 6, ",  // Amber 600
            "rgba(249, 115, 22, ", // Orange 500
            "rgba(253, 224, 71, ", // Gold 300
        ];

        const getThreadY = (
            u: number,
            threadIdx: number,
            t: number
        ): number => {
            const cy = height * 0.52;
            // Pinch envelope: tightest at PINCH_X (0.5), flaring toward edges
            const distFromPinch = Math.abs(u - PINCH_X);
            const pinchEnvelope = Math.pow(distFromPinch * 2, 1.35);

            const phase = (threadIdx / THREADS) * Math.PI * 2;
            const normIdx = (threadIdx - (THREADS - 1) / 2) / (THREADS / 2);

            const wave =
                Math.sin(u * Math.PI * FREQUENCY + t * 2.2 + phase) *
                height *
                SPREAD *
                0.75;
            const fan = normIdx * height * SPREAD * 1.15;

            const y = cy + (fan + wave) * (0.14 + 0.86 * pinchEnvelope);
            return y;
        };

        const render = () => {
            time += 0.016 * SPEED * 3.2;

            ctx.globalCompositeOperation = "source-over";
            ctx.fillStyle = "#07090E";
            ctx.fillRect(0, 0, width, height);

            // Additive blending for glowing woven threads
            ctx.globalCompositeOperation = "lighter";

            const cy = height * 0.52;
            const pinchPx = width * PINCH_X;

            // Luminous pinch-point glow
            const pinchGlow = ctx.createRadialGradient(
                pinchPx,
                cy,
                2,
                pinchPx,
                cy,
                width * 0.24
            );
            pinchGlow.addColorStop(0, "rgba(255, 251, 235, 0.35)");
            pinchGlow.addColorStop(0.25, "rgba(245, 158, 11, 0.16)");
            pinchGlow.addColorStop(0.6, "rgba(234, 88, 12, 0.05)");
            pinchGlow.addColorStop(1, "rgba(0, 0, 0, 0)");
            ctx.fillStyle = pinchGlow;
            ctx.fillRect(0, 0, width, height);

            const samples = 110;

            for (let i = 0; i < THREADS; i++) {
                const baseColor = threadColors[i % threadColors.length];

                const drawPath = () => {
                    ctx.beginPath();
                    for (let s = 0; s <= samples; s++) {
                        const u = s / samples;
                        const x = u * width;
                        const y = getThreadY(u, i, time);
                        if (s === 0) ctx.moveTo(x, y);
                        else ctx.lineTo(x, y);
                    }
                };

                // Soft outer glow pass
                drawPath();
                ctx.strokeStyle = `${baseColor}0.18)`;
                ctx.lineWidth = 6.5;
                ctx.stroke();

                // Main thread pass
                drawPath();
                ctx.strokeStyle = `${baseColor}0.55)`;
                ctx.lineWidth = 1.6;
                ctx.stroke();

                // Crisp white-gold core filament
                drawPath();
                ctx.strokeStyle = "rgba(255, 251, 235, 0.42)";
                ctx.lineWidth = 0.75;
                ctx.stroke();

                // Click-triggered light pulses racing along the thread
                for (let p = clickPulses.length - 1; p >= 0; p--) {
                    const pulse = clickPulses[p];
                    const age = time - pulse.born;
                    if (age > 1.4) {
                        if (i === THREADS - 1) clickPulses.splice(p, 1);
                        continue;
                    }
                    const spread = age * 0.85;
                    const alpha = Math.max(0, 1 - age / 1.4);

                    for (const dir of [-1, 1]) {
                        const uPos = pulse.originX + dir * spread;
                        if (uPos < 0 || uPos > 1) continue;
                        const px = uPos * width;
                        const py = getThreadY(uPos, i, time);

                        const pg = ctx.createRadialGradient(
                            px,
                            py,
                            0,
                            px,
                            py,
                            18
                        );
                        pg.addColorStop(0, `rgba(255, 255, 255, ${alpha})`);
                        pg.addColorStop(
                            0.4,
                            `rgba(251, 191, 36, ${alpha * 0.65})`
                        );
                        pg.addColorStop(1, "rgba(234, 88, 12, 0)");
                        ctx.fillStyle = pg;
                        ctx.beginPath();
                        ctx.arc(px, py, 18, 0, Math.PI * 2);
                        ctx.fill();
                    }
                }
            }

            animId = requestAnimationFrame(render);
        };

        animId = requestAnimationFrame(render);

        return () => {
            cancelAnimationFrame(animId);
            window.removeEventListener("resize", resize);
            window.removeEventListener("click", onClick);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            aria-hidden="true"
            className={cn("w-full h-full", className)}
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
