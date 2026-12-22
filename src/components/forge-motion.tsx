"use client";

import React, { useEffect, useRef, useState } from "react";
import {
    motion,
    MotionConfig,
    useInView,
    useMotionValue,
    useScroll,
    useSpring,
    useTransform,
    type HTMLMotionProps,
    type Variants,
} from "motion/react";
import { cn } from "@/lib/utils";

export const FORGE_EASE = [0.22, 1, 0.36, 1] as const;

export const FORGE_SPRING = {
    type: "spring" as const,
    stiffness: 260,
    damping: 24,
    mass: 0.85,
};

export function MotionProvider({ children }: { children: React.ReactNode }) {
    return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

/**
 * Top scroll-progress bar styled as molten bronze-to-amber.
 */
export function OarScrollProgress() {
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 180,
        damping: 28,
        restDelta: 0.001,
    });

    return (
        <motion.div
            aria-hidden="true"
            style={{ scaleX }}
            className="fixed top-0 left-0 right-0 z-[70] h-[3px] origin-left bg-gradient-to-r from-amber-600 via-amber-400 to-orange-500 shadow-[0_0_12px_rgba(245,158,11,0.65)] pointer-events-none"
        />
    );
}

/**
 * ReactBits-inspired SplitText: animates text word-by-word or char-by-char.
 */
export function SplitText({
    text,
    className,
    delay = 0,
    stagger = 0.045,
    by = "words",
    once = true,
}: {
    text: string;
    className?: string;
    delay?: number;
    stagger?: number;
    by?: "words" | "chars";
    once?: boolean;
}) {
    const parts = by === "chars" ? text.split("") : text.split(" ");

    return (
        <span className={cn("inline-flex flex-wrap", className)}>
            {parts.map((part, idx) => (
                <span
                    key={`${part}-${idx}`}
                    className="inline-block overflow-hidden"
                >
                    <motion.span
                        initial={{ y: "105%", opacity: 0 }}
                        whileInView={{ y: "0%", opacity: 1 }}
                        viewport={{ once, amount: 0.3 }}
                        transition={{
                            duration: 0.65,
                            delay: delay + idx * stagger,
                            ease: FORGE_EASE,
                        }}
                        className="inline-block"
                    >
                        {part}
                        {by === "words" && idx < parts.length - 1 ? "\u00A0" : ""}
                    </motion.span>
                </span>
            ))}
        </span>
    );
}

/**
 * ReactBits-inspired BlurText: blurs in word-by-word for poetic subtitles.
 */
export function BlurText({
    text,
    className,
    delay = 0,
    stagger = 0.04,
}: {
    text: string;
    className?: string;
    delay?: number;
    stagger?: number;
}) {
    const words = text.split(" ");
    return (
        <span className={cn("inline-flex flex-wrap", className)}>
            {words.map((word, idx) => (
                <motion.span
                    key={`${word}-${idx}`}
                    initial={{ opacity: 0, filter: "blur(10px)", y: 10 }}
                    whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{
                        duration: 0.55,
                        delay: delay + idx * stagger,
                        ease: FORGE_EASE,
                    }}
                    className="inline-block mr-[0.28em]"
                >
                    {word}
                </motion.span>
            ))}
        </span>
    );
}

/**
 * ReactBits-inspired SpotlightCard: tracks cursor for a molten-gold radial glow.
 */
export function SpotlightCard({
    children,
    className,
    spotlightColor = "rgba(245, 158, 11, 0.16)",
}: {
    children: React.ReactNode;
    className?: string;
    spotlightColor?: string;
}) {
    const cardRef = useRef<HTMLDivElement>(null);
    const [pos, setPos] = useState({ x: 0, y: 0 });
    const [opacity, setOpacity] = useState(0);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!cardRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    };

    return (
        <div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setOpacity(1)}
            onMouseLeave={() => setOpacity(0)}
            className={cn(
                "relative overflow-hidden rounded-2xl border transition-colors duration-300",
                "bg-white/90 border-amber-900/15 shadow-sm hover:border-amber-600/40",
                "dark:bg-[#0E131D]/90 dark:border-amber-500/15 dark:shadow-xl dark:shadow-black/40 dark:hover:border-amber-400/40",
                className
            )}
        >
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-px transition-opacity duration-300"
                style={{
                    opacity,
                    background: `radial-gradient(420px circle at ${pos.x}px ${pos.y}px, ${spotlightColor}, transparent 65%)`,
                }}
            />
            <div className="relative z-10">{children}</div>
        </div>
    );
}

/**
 * ReactBits-inspired TiltedCard: 3D spring perspective tilt on hover.
 */
export function TiltedCard({
    children,
    className,
    maxTilt = 8,
}: {
    children: React.ReactNode;
    className?: string;
    maxTilt?: number;
}) {
    const ref = useRef<HTMLDivElement>(null);
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [maxTilt, -maxTilt]), {
        stiffness: 220,
        damping: 22,
    });
    const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-maxTilt, maxTilt]), {
        stiffness: 220,
        damping: 22,
    });

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        x.set((e.clientX - rect.left) / rect.width - 0.5);
        y.set((e.clientY - rect.top) / rect.height - 0.5);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <div style={{ perspective: 1000 }}>
            <motion.div
                ref={ref}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
                whileHover={{ scale: 1.02 }}
                transition={FORGE_SPRING}
                className={className}
            >
                {children}
            </motion.div>
        </div>
    );
}

/**
 * ReactBits-inspired Magnet: subtle magnetic pull toward cursor.
 */
export function Magnet({
    children,
    className,
    strength = 0.25,
}: {
    children: React.ReactNode;
    className?: string;
    strength?: number;
}) {
    const ref = useRef<HTMLDivElement>(null);
    const x = useSpring(0, { stiffness: 260, damping: 18 });
    const y = useSpring(0, { stiffness: 260, damping: 18 });

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        x.set((e.clientX - cx) * strength);
        y.set((e.clientY - cy) * strength);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.div
            ref={ref}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ x, y }}
            className={cn("inline-block", className)}
        >
            {children}
        </motion.div>
    );
}

/**
 * Kinetic Marquee Banner for "FORGED IN LEGACY • SINCE 1928".
 */
export function ForgeMarquee({
    items,
    reverse = false,
    className,
}: {
    items: string[];
    reverse?: boolean;
    className?: string;
}) {
    const track = [...items, ...items, ...items];
    return (
        <div
            className={cn(
                "relative flex overflow-hidden select-none border-y",
                "border-amber-900/15 bg-forge-ivory/80 text-amber-900",
                "dark:border-amber-500/20 dark:bg-[#0B0F18] dark:text-amber-300",
                className
            )}
        >
            <motion.div
                animate={{ x: reverse ? ["-33.333%", "0%"] : ["0%", "-33.333%"] }}
                transition={{
                    repeat: Infinity,
                    ease: "linear",
                    duration: 24,
                }}
                className="flex shrink-0 items-center gap-8 py-3.5 pr-8 whitespace-nowrap font-serif text-sm md:text-base font-semibold tracking-[0.22em] uppercase"
            >
                {track.map((item, i) => (
                    <span key={i} className="inline-flex items-center gap-8">
                        <span>{item}</span>
                        <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                    </span>
                ))}
            </motion.div>
        </div>
    );
}

/**
 * Ambient rising forge embers / golden sparkles.
 */
const EMBER_SEEDS = [
    { left: "8%", delay: 0, duration: 7, size: 4 },
    { left: "18%", delay: 1.5, duration: 9, size: 3 },
    { left: "29%", delay: 0.7, duration: 8, size: 5 },
    { left: "42%", delay: 2.2, duration: 6.5, size: 3 },
    { left: "56%", delay: 1.1, duration: 8.5, size: 4 },
    { left: "68%", delay: 2.8, duration: 7.5, size: 3 },
    { left: "79%", delay: 0.4, duration: 9.2, size: 5 },
    { left: "91%", delay: 1.9, duration: 7.8, size: 4 },
];

export function ForgeEmbers({ className }: { className?: string }) {
    return (
        <div
            aria-hidden="true"
            className={cn(
                "pointer-events-none absolute inset-0 overflow-hidden",
                className
            )}
        >
            {EMBER_SEEDS.map((ember, idx) => (
                <motion.span
                    key={idx}
                    style={{
                        left: ember.left,
                        width: ember.size,
                        height: ember.size,
                    }}
                    initial={{ y: "100%", opacity: 0 }}
                    animate={{
                        y: ["100%", "-15%"],
                        opacity: [0, 0.85, 0],
                        x: [0, idx % 2 === 0 ? 18 : -18, 0],
                    }}
                    transition={{
                        repeat: Infinity,
                        duration: ember.duration,
                        delay: ember.delay,
                        ease: "easeOut",
                    }}
                    className="absolute bottom-0 rounded-full bg-amber-400 shadow-[0_0_10px_rgba(245,158,11,0.9)]"
                />
            ))}
        </div>
    );
}

interface ForgeRevealProps extends HTMLMotionProps<"div"> {
    direction?: "up" | "down" | "left" | "right" | "none";
    delay?: number;
    duration?: number;
    distance?: number;
}

export function ForgeReveal({
    children,
    className,
    direction = "up",
    delay = 0,
    duration = 0.65,
    distance = 28,
    ...props
}: ForgeRevealProps) {
    const offset =
        direction === "up"
            ? { y: distance, x: 0 }
            : direction === "down"
              ? { y: -distance, x: 0 }
              : direction === "left"
                ? { x: distance, y: 0 }
                : direction === "right"
                  ? { x: -distance, y: 0 }
                  : { x: 0, y: 0 };

    return (
        <motion.div
            initial={{ opacity: 0, ...offset }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{
                duration,
                delay,
                ease: FORGE_EASE,
            }}
            className={className}
            {...props}
        >
            {children}
        </motion.div>
    );
}

const staggerContainerVariants: Variants = {
    hidden: {},
    visible: (staggerDelay: number = 0.08) => ({
        transition: {
            staggerChildren: staggerDelay,
            delayChildren: 0.04,
        },
    }),
};

const staggerItemVariants: Variants = {
    hidden: { opacity: 0, y: 22, scale: 0.98 },
    visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: {
            duration: 0.55,
            ease: FORGE_EASE,
        },
    },
};

export function ForgeStagger({
    children,
    className,
    staggerDelay = 0.07,
}: {
    children: React.ReactNode;
    className?: string;
    staggerDelay?: number;
}) {
    return (
        <motion.div
            variants={staggerContainerVariants}
            custom={staggerDelay}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.08 }}
            className={className}
        >
            {children}
        </motion.div>
    );
}

export function ForgeStaggerItem({
    children,
    className,
}: {
    children: React.ReactNode;
    className?: string;
}) {
    return (
        <motion.div variants={staggerItemVariants} className={className}>
            {children}
        </motion.div>
    );
}

export function ForgeHeading({
    title,
    subtitle,
    align = "center",
    className,
}: {
    title: string;
    subtitle?: string;
    align?: "left" | "center";
    className?: string;
}) {
    return (
        <div
            className={cn(
                "mb-10",
                align === "center" ? "text-center" : "text-left",
                className
            )}
        >
            {subtitle && (
                <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.5, ease: FORGE_EASE }}
                    className="text-xs md:text-sm font-semibold uppercase tracking-[0.28em] mb-2 text-amber-700 dark:text-amber-400"
                >
                    {subtitle}
                </motion.p>
            )}
            <h1 className="font-serif text-3xl md:text-5xl font-bold tracking-tight text-slate-900 dark:text-white">
                <SplitText
                    text={title}
                    className={align === "center" ? "justify-center" : ""}
                />
            </h1>
            <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.7, delay: 0.15, ease: FORGE_EASE }}
                className={cn(
                    "h-[3px] w-24 mt-3.5 rounded-full bg-gradient-to-r from-amber-600 via-amber-400 to-orange-500",
                    align === "center" ? "mx-auto origin-center" : "origin-left"
                )}
            />
        </div>
    );
}

export function CountUp({
    target,
    suffix = "",
    prefix = "",
    duration = 1.4,
}: {
    target: number;
    suffix?: string;
    prefix?: string;
    duration?: number;
}) {
    const ref = useRef<HTMLSpanElement>(null);
    const isInView = useInView(ref, { once: true, amount: 0.5 });
    const [count, setCount] = useState(0);

    useEffect(() => {
        if (!isInView) return;
        let startTime: number | null = null;
        let frameId: number;

        const step = (timestamp: number) => {
            if (!startTime) startTime = timestamp;
            const progress = Math.min(
                (timestamp - startTime) / (duration * 1000),
                1
            );
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.round(eased * target));
            if (progress < 1) {
                frameId = requestAnimationFrame(step);
            }
        };

        frameId = requestAnimationFrame(step);
        return () => cancelAnimationFrame(frameId);
    }, [isInView, target, duration]);

    return (
        <span ref={ref}>
            {prefix}
            {count}
            {suffix}
        </span>
    );
}
