"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
    AnimatePresence,
    motion,
    useMotionValueEvent,
    useScroll,
} from "motion/react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";
import { useTheme } from "@/components/theme-provider";
import { useRegattaTransition } from "@/components/regatta-transition";
import { FORGE_EASE, FORGE_SPRING } from "@/components/forge-motion";

interface NavigationItem {
    name: string;
    href: string;
    matchPrefix?: string;
}

const navigation: NavigationItem[] = [
    { name: "Home", href: "/", matchPrefix: "/" },
    { name: "Sports", href: "/sports", matchPrefix: "/sports" },
    { name: "Events", href: "/events", matchPrefix: "/events" },
    { name: "Jalmaitri", href: "/jalmaitri-camp", matchPrefix: "/jalmaitri-camp" },
    { name: "Regatta", href: "https://regatta.coepboatclub.com" },
    { name: "Committee", href: "/committee", matchPrefix: "/committee" },
    { name: "Gallery", href: "/gallery", matchPrefix: "/gallery" },
    { name: "Contact", href: "/contact-us", matchPrefix: "/contact-us" },
];

export default function Navbar() {
    const pathname = usePathname() || "/";
    const [mobileOpen, setMobileOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const { scrollY } = useScroll();
    const { theme, toggleTheme, mounted } = useTheme();
    const { launchRegattaTransition } = useRegattaTransition();

    useMotionValueEvent(scrollY, "change", (latest) => {
        setScrolled(latest > 24);
    });

    const isHome = pathname === "/";

    const isItemActive = (item: NavigationItem) => {
        if (!item.matchPrefix) return false;
        if (item.matchPrefix === "/") return pathname === "/";
        return pathname.startsWith(item.matchPrefix);
    };

    return (
        <motion.header
            initial={{ y: -24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.55, ease: FORGE_EASE }}
            className={cn(
                "top-0 z-50 w-full transition-colors duration-300",
                isHome ? "fixed left-0 right-0" : "sticky"
            )}
        >
            <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8 py-2.5">
                <div
                    className={cn(
                        "flex items-center justify-between px-3 md:px-5 py-2 rounded-full border backdrop-blur-xl transition-all duration-300",
                        scrolled || !isHome
                            ? "bg-white/90 border-amber-900/15 shadow-lg shadow-amber-950/5 dark:bg-[#0B0F18]/90 dark:border-amber-500/25 dark:shadow-black/50"
                            : "bg-slate-950/60 border-white/15 text-white shadow-md"
                    )}
                >
                    {/* Brand */}
                    <Link
                        href="/"
                        className="flex items-center gap-2.5 pl-1 pr-2 group"
                    >
                        <motion.span
                            whileHover={{ rotate: 8, scale: 1.08 }}
                            transition={FORGE_SPRING}
                            className="flex h-9 w-9 items-center justify-center rounded-full overflow-hidden ring-2 ring-amber-400/70 shadow-md shadow-amber-500/25"
                        >
                            <Image
                                src="/bclogo-full.jpg"
                                alt="COEP Boat Club Logo"
                                width={36}
                                height={36}
                                className="h-full w-full object-cover"
                                unoptimized
                            />
                        </motion.span>
                        <div className="leading-none">
                            <p
                                className={cn(
                                    "font-serif text-sm font-bold tracking-wider uppercase",
                                    scrolled || !isHome
                                        ? "text-slate-900 dark:text-white"
                                        : "text-white"
                                )}
                            >
                                COEP Boat Club
                            </p>
                            <p className="text-[10px] font-semibold tracking-[0.22em] uppercase text-amber-600 dark:text-amber-400">
                                Forge In Legacy
                            </p>
                        </div>
                    </Link>

                    {/* Desktop Links */}
                    <nav className="hidden lg:flex items-center gap-1">
                        {navigation.map((item) => {
                            const active = isItemActive(item);
                            return (
                                <a
                                    key={item.name}
                                    href={item.href}
                                    onClick={(e) => {
                                        if (
                                            item.href.startsWith("https://regatta")
                                        ) {
                                            e.preventDefault();
                                            launchRegattaTransition(item.href);
                                        }
                                    }}
                                    className={cn(
                                        "relative rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors whitespace-nowrap",
                                        active
                                            ? "text-slate-950"
                                            : scrolled || !isHome
                                              ? "text-slate-700 hover:text-amber-700 dark:text-slate-300 dark:hover:text-amber-300"
                                              : "text-slate-200 hover:text-amber-300"
                                    )}
                                >
                                    {active && (
                                        <motion.span
                                            layoutId="forge-nav-pill"
                                            transition={FORGE_SPRING}
                                            className="absolute inset-0 rounded-full bg-gradient-to-r from-amber-400 via-amber-300 to-amber-400 shadow-sm shadow-amber-500/30"
                                        />
                                    )}
                                    <span className="relative z-10">
                                        {item.name}
                                    </span>
                                </a>
                            );
                        })}
                    </nav>

                    {/* Right Controls: Theme Toggle + Mobile Burger */}
                    <div className="flex items-center gap-2">
                        <motion.button
                            type="button"
                            onClick={toggleTheme}
                            whileHover={{ scale: 1.08 }}
                            whileTap={{ scale: 0.9 }}
                            aria-label="Toggle light and dark mode"
                            className={cn(
                                "flex h-9 w-9 items-center justify-center rounded-full border transition-colors",
                                scrolled || !isHome
                                    ? "border-amber-900/15 bg-amber-50/70 text-amber-800 hover:bg-amber-100 dark:border-amber-500/25 dark:bg-slate-900 dark:text-amber-300 dark:hover:bg-slate-800"
                                    : "border-white/20 bg-white/10 text-amber-300 hover:bg-white/20"
                            )}
                        >
                            {mounted && theme === "light" ? (
                                <Moon className="w-4 h-4" />
                            ) : (
                                <Sun className="w-4 h-4" />
                            )}
                        </motion.button>

                        <motion.button
                            type="button"
                            whileTap={{ scale: 0.92 }}
                            onClick={() => setMobileOpen((prev) => !prev)}
                            className={cn(
                                "lg:hidden inline-flex items-center justify-center p-2 rounded-full border transition-colors",
                                scrolled || !isHome
                                    ? "border-amber-900/15 text-slate-800 dark:border-amber-500/25 dark:text-amber-300"
                                    : "border-white/20 text-white"
                            )}
                            aria-expanded={mobileOpen}
                            aria-label="Toggle navigation menu"
                        >
                            {mobileOpen ? (
                                <XMarkIcon className="size-5" aria-hidden="true" />
                            ) : (
                                <Bars3Icon className="size-5" aria-hidden="true" />
                            )}
                        </motion.button>
                    </div>
                </div>
            </div>

            {/* Mobile Drawer */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -12 }}
                        transition={{ duration: 0.25, ease: FORGE_EASE }}
                        className="lg:hidden mx-3 rounded-2xl border border-amber-900/15 dark:border-amber-500/25 bg-white/95 dark:bg-[#0B0F18]/95 backdrop-blur-xl shadow-2xl overflow-hidden"
                    >
                        <div className="p-3 grid grid-cols-2 gap-1.5">
                            {navigation.map((item, idx) => {
                                const active = isItemActive(item);
                                return (
                                    <motion.a
                                        key={item.name}
                                        href={item.href}
                                        onClick={(e) => {
                                            setMobileOpen(false);
                                            if (
                                                item.href.startsWith(
                                                    "https://regatta"
                                                )
                                            ) {
                                                e.preventDefault();
                                                launchRegattaTransition(
                                                    item.href
                                                );
                                            }
                                        }}
                                        initial={{ opacity: 0, y: 8 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{
                                            delay: idx * 0.03,
                                            duration: 0.22,
                                        }}
                                        className={cn(
                                            "rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors",
                                            active
                                                ? "bg-gradient-to-r from-amber-400 to-amber-300 text-slate-950 font-semibold"
                                                : "text-slate-700 hover:bg-amber-50 dark:text-slate-200 dark:hover:bg-slate-800"
                                        )}
                                    >
                                        {item.name}
                                    </motion.a>
                                );
                            })}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.header>
    );
}
