/* eslint-disable @next/next/no-html-link-for-pages */
"use client";

import React from "react";
import Image from "next/image";
import { motion } from "motion/react";
import {
    MapPin,
    Phone,
    Mail,
    Home,
    Users,
    Calendar,
    ImageIcon,
    ArrowUpRight,
} from "lucide-react";
import {
    FORGE_EASE,
    ForgeStagger,
    ForgeStaggerItem,
    Magnet,
} from "@/components/forge-motion";

export default function Footer() {
    return (
        <footer className="relative overflow-hidden border-t border-amber-900/15 dark:border-amber-500/20 bg-forge-ivory text-slate-700 dark:bg-[#06080D] dark:text-slate-300">
            <ForgeStagger className="max-w-7xl mx-auto px-6 md:px-10 py-14 grid grid-cols-1 md:grid-cols-4 gap-10 border-b border-amber-900/10 dark:border-slate-800/80">
                {/* LOGO */}
                <ForgeStaggerItem className="flex flex-col items-center md:items-start gap-3">
                    <motion.div
                        whileHover={{ scale: 1.04, rotate: -1.5 }}
                        transition={{ duration: 0.3, ease: FORGE_EASE }}
                        className="rounded-2xl overflow-hidden ring-2 ring-amber-600/30 dark:ring-amber-400/40 shadow-xl"
                    >
                        <Image
                            src="/bclogo-full.jpg"
                            alt="Boat Club Logo"
                            width={150}
                            height={150}
                            className="rounded-2xl"
                            unoptimized
                        />
                    </motion.div>
                    <p className="text-xs uppercase tracking-[0.24em] text-amber-700 dark:text-amber-400 font-semibold">
                        Forge In Legacy • Since 1928
                    </p>
                </ForgeStaggerItem>

                {/* ADDRESS */}
                <ForgeStaggerItem>
                    <h3 className="text-slate-900 dark:text-white font-serif font-bold text-xl mb-4">
                        Address
                    </h3>

                    <div className="flex gap-2.5 text-sm md:text-base leading-relaxed">
                        <MapPin className="w-5 h-5 mt-0.5 text-amber-600 dark:text-amber-400 flex-shrink-0" />
                        <p>
                            COEP Boat Club,
                            <br />
                            College of Engineering Pune,
                            <br />
                            Shivajinagar, Pune 411005
                        </p>
                    </div>

                    <Magnet className="mt-4">
                        <a
                            href="https://maps.app.goo.gl/abgHVMYrfxhn4qEK7"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-4 py-2 bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 font-semibold rounded-full text-sm shadow-md shadow-amber-500/20 hover:brightness-110 transition"
                        >
                            <span>View on Google Maps</span>
                            <ArrowUpRight className="w-4 h-4" />
                        </a>
                    </Magnet>
                </ForgeStaggerItem>

                {/* CONTACT */}
                <ForgeStaggerItem>
                    <h3 className="text-slate-900 dark:text-white font-serif font-bold text-xl mb-4">
                        Contact
                    </h3>

                    <div className="flex items-center gap-2.5 text-sm md:text-base mb-3">
                        <Phone className="w-4 h-4 text-amber-600 dark:text-amber-400 flex-shrink-0" />
                        <span>+91 20-25507179</span>
                    </div>

                    <div className="flex items-center gap-2.5 text-sm md:text-base">
                        <Mail className="w-4 h-4 text-amber-600 dark:text-amber-400 flex-shrink-0" />
                        <a
                            href="mailto:boatclub@coeptech.ac.in"
                            className="underline underline-offset-4 hover:text-amber-600 dark:hover:text-amber-300 transition-colors"
                        >
                            boatclub@coeptech.ac.in
                        </a>
                    </div>
                </ForgeStaggerItem>

                {/* LINKS */}
                <ForgeStaggerItem>
                    <h3 className="text-slate-900 dark:text-white font-serif font-bold text-xl mb-4">
                        Explore
                    </h3>

                    <div className="grid grid-cols-2 gap-y-3 gap-x-2 text-sm">
                        <a
                            href="/"
                            className="flex items-center gap-2 hover:text-amber-700 dark:hover:text-amber-300 hover:translate-x-1 transition-all"
                        >
                            <Home className="w-4 h-4 text-amber-600 dark:text-amber-400 flex-shrink-0" />
                            <span>Home</span>
                        </a>
                        <a
                            href="/events"
                            className="flex items-center gap-2 hover:text-amber-700 dark:hover:text-amber-300 hover:translate-x-1 transition-all"
                        >
                            <Calendar className="w-4 h-4 text-amber-600 dark:text-amber-400 flex-shrink-0" />
                            <span>Events</span>
                        </a>
                        <a
                            href="/gallery"
                            className="flex items-center gap-2 hover:text-amber-700 dark:hover:text-amber-300 hover:translate-x-1 transition-all"
                        >
                            <ImageIcon className="w-4 h-4 text-amber-600 dark:text-amber-400 flex-shrink-0" />
                            <span>Gallery</span>
                        </a>
                        <a
                            href="/committee"
                            className="flex items-center gap-2 hover:text-amber-700 dark:hover:text-amber-300 hover:translate-x-1 transition-all"
                        >
                            <Users className="w-4 h-4 text-amber-600 dark:text-amber-400 flex-shrink-0" />
                            <span>Committee</span>
                        </a>
                        <a
                            href="/jalmaitri-camp"
                            className="flex items-center gap-2 hover:text-amber-700 dark:hover:text-amber-300 hover:translate-x-1 transition-all"
                        >
                            <Users className="w-4 h-4 text-amber-600 dark:text-amber-400 flex-shrink-0" />
                            <span>Jalmaitri</span>
                        </a>
                        <a
                            href="/contact-us"
                            className="flex items-center gap-2 hover:text-amber-700 dark:hover:text-amber-300 hover:translate-x-1 transition-all"
                        >
                            <Phone className="w-4 h-4 text-amber-600 dark:text-amber-400 flex-shrink-0" />
                            <span>Contact</span>
                        </a>
                        <a
                            href="/sports"
                            className="flex items-center gap-2 hover:text-amber-700 dark:hover:text-amber-300 hover:translate-x-1 transition-all col-span-2"
                        >
                            <Users className="w-4 h-4 text-amber-600 dark:text-amber-400 flex-shrink-0" />
                            <span>Sports &amp; Competitions</span>
                        </a>
                    </div>
                </ForgeStaggerItem>
            </ForgeStagger>

            <div className="py-4 text-center text-xs md:text-sm text-slate-500 dark:text-slate-400 bg-amber-950/5 dark:bg-black/60">
                Developed by{" "}
                <a
                    href="https://github.com/kartikeydhale18"
                    className="text-amber-700 dark:text-amber-400 underline hover:opacity-80 transition"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    Kartikey Dhale (Web Head)
                </a>{" "}
                • © 2026 COEP Tech Boat Club • Forge In Legacy
            </div>
        </footer>
    );
}
