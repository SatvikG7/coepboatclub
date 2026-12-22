"use client";

import React from "react";
import { motion } from "motion/react";
import {
    FORGE_EASE,
    ForgeReveal,
    ForgeStagger,
    ForgeStaggerItem,
    Magnet,
    SpotlightCard,
} from "@/components/forge-motion";

interface SportDetailLayoutProps {
    title: string;
    imageSrc: string;
    galleryHash: string;
    fleet?: string[];
    secretary?: string;
    children: React.ReactNode;
}

export function SportDetailLayout({
    title,
    imageSrc,
    galleryHash,
    fleet,
    secretary,
    children,
}: SportDetailLayoutProps) {
    return (
        <div className="min-h-screen pb-16">
            {/* Hero Banner */}
            <div className="relative h-64 md:h-80 overflow-hidden bg-forge-obsidian shadow-xl">
                <motion.img
                    initial={{ scale: 1.08, opacity: 0.7 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.8, ease: FORGE_EASE }}
                    src={imageSrc}
                    alt={title}
                    className="object-cover w-full h-full"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#07090E] via-[#07090E]/50 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 max-w-5xl mx-auto px-6 py-6 flex flex-row items-end justify-between gap-4">
                    <div>
                        <motion.p
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, ease: FORGE_EASE }}
                            className="text-xs uppercase tracking-[0.25em] text-amber-300 font-semibold mb-1"
                        >
                            COEP Boat Club • Discipline
                        </motion.p>
                        <motion.h1
                            initial={{ opacity: 0, y: 18 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                                duration: 0.6,
                                delay: 0.08,
                                ease: FORGE_EASE,
                            }}
                            className="font-serif text-3xl md:text-5xl font-bold text-white"
                        >
                            {title}
                        </motion.h1>
                    </div>
                    <Magnet>
                        <a
                            href={`/gallery#${galleryHash}`}
                            className="inline-block px-6 py-2.5 text-sm md:text-base font-semibold text-slate-950 bg-gradient-to-r from-amber-400 to-orange-500 rounded-full shadow-lg hover:brightness-110 transition"
                        >
                            Gallery
                        </a>
                    </Magnet>
                </div>
            </div>

            {/* Content */}
            <ForgeReveal className="max-w-4xl mx-auto mt-10 px-4">
                <SpotlightCard className="p-6 md:p-10 text-base md:text-lg text-slate-700 dark:text-slate-300 leading-relaxed space-y-6">
                    {children}

                    {fleet && fleet.length > 0 && (
                        <div className="pt-2">
                            <p className="font-serif text-xl font-bold text-slate-900 dark:text-white mb-3">
                                The club has:
                            </p>
                            <ForgeStagger className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                {fleet.map((item, idx) => (
                                    <ForgeStaggerItem key={idx}>
                                        <div className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-amber-950/5 dark:bg-slate-900/70 border border-amber-900/15 dark:border-amber-500/20 text-slate-800 dark:text-slate-200 text-sm md:text-base">
                                            <span className="w-6 h-6 rounded-full bg-amber-500/20 text-amber-700 dark:text-amber-300 font-bold text-xs flex items-center justify-center flex-shrink-0">
                                                {idx + 1}
                                            </span>
                                            <span>{item}</span>
                                        </div>
                                    </ForgeStaggerItem>
                                ))}
                            </ForgeStagger>
                        </div>
                    )}

                    {secretary && (
                        <p className="pt-4 font-serif text-lg font-semibold text-amber-700 dark:text-amber-400 border-t border-amber-900/15 dark:border-amber-500/20">
                            {secretary}
                        </p>
                    )}
                </SpotlightCard>
            </ForgeReveal>
        </div>
    );
}
