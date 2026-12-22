/* eslint-disable @next/next/no-img-element */
"use client";

import React, { useMemo, useState } from "react";
import { motion } from "motion/react";
import { ArrowRight, Calendar, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import {
    FORGE_EASE,
    FORGE_SPRING,
    ForgeReveal,
    Magnet,
    SpotlightCard,
} from "@/components/forge-motion";
import {
    GlowingBranch,
    YggdrasilStreamBanner,
} from "@/components/yggdrasil-events";

interface ClubEvent {
    title: string;
    date: string;
    year: string;
    description: React.ReactNode;
    image: string;
}

const eventsData: ClubEvent[] = [
    {
        title: "Visit to CME for 43rd Senior National Rowing Championship",
        date: "31/01/2026",
        year: "2026",
        description: (
            <p>
                Team COEP ROWING arranged a CME session for beginners and new
                participants for attending the 43rd senior National Rowing
                Championship Final Matches.
            </p>
        ),
        image: "/assets/CME_session/CME_0.jpeg",
    },
    {
        title: "Mini Regatta",
        date: "05/12/2025",
        year: "2025",
        description: (
            <p>
                The Mini Regatta serves as an introductory experience for
                students, offering them a glimpse into the spirit, scale, and
                excitement of the main Regatta. Designed especially for new
                participants, it familiarises students with water sports, team
                coordination, and the regatta culture. By showcasing races and
                activities, the Mini Regatta builds enthusiasm and encourages
                students to actively participate in the upcoming Regatta season.
            </p>
        ),
        image: "/assets/mini_regatta/mini1.jpg",
    },
    {
        title: "Regatta Inauguration",
        date: "05/12/2025",
        year: "2025",
        description: (
            <p className="text-justify">
                The Regatta Inauguration officially marks the commencement of
                the Regatta season at COEP. The event brings together students,
                faculty, and dignitaries to celebrate the beginning of this
                iconic tradition. A Mini Regatta is conducted to energise the
                audience and set the pace for the season ahead. The highlight of
                the inauguration is the grand reveal of the 98th Regatta theme,
                igniting excitement, pride, and anticipation among participants
                and spectators alike.
            </p>
        ),
        image: "/assets/regatta_inauguration/inaug3.jpg",
    },
    {
        title: "Deepotsav",
        date: "24/10/2025",
        year: "2025",
        description: (
            <p>
                On this occasion, the Boat Club is decorated with
                &quot;Diyas&quot; to have a glimpse of the festival of Diwali.
                Every corner is lit with diyas and there isn&apos;t a single
                spot of darkness. Everybody enjoys this sight with laughter and
                joy as they realise how amazing our boat club really is.
            </p>
        ),
        image: "/assets/deepotsav/20254.jpeg",
    },
    {
        title: "Moonlight Punting",
        date: "06/10/2025",
        year: "2025",
        description: (
            <p>
                Moonlight Punting is held on the occasion of &apos;Kojagiri
                Purnima&apos; (Full Moon). Everyone is given a chance to ride a
                punt in the dimly lit waters of the Mula river. Under the
                beautiful Full Moon and with the company of friends, this event
                is enjoyed by many students of COEP. It is concluded by providing
                everyone with the traditional Masala Doodh - enjoyed as a
                refreshment on Kojagiri.
            </p>
        ),
        image: "/assets/moonlight_punting/boat1.JPG",
    },
    {
        title: "Rise Of The Fittest",
        date: "01/10/2025",
        year: "2025",
        description: (
            <p>
                COEP celebrated Khande Navami Pooja with an energetic Gym
                Competition - Rise of the Fittest at the Boat Club, where BTech
                and MTech students competed in teams through challenges like
                rowing, push-ups, pull-ups, squats, and skipping. The event
                showcased incredible fitness, teamwork, and festive spirit, with
                exciting prizes and refreshments for the winners.
            </p>
        ),
        image: "/assets/rise_of_the_fittest/rise.jpg",
    },
    {
        title: "Alumni Races",
        date: "Annual Tradition",
        year: "Traditions",
        description: (
            <p>
                Alumni form a solid foundation for Regatta upon which we have
                built its long history. Presenting before you, the Alumni races
                of COEP Regatta. Be there to witness the thrill.
            </p>
        ),
        image: "/assets/alumni_races/alumni_racing.jpg",
    },
    {
        title: "Treasure Hunt",
        date: "Annual Tradition",
        year: "Traditions",
        description: (
            <p>
                “Treasure hunt” one of the most awaited event was organized for
                first-year students second-year students. The main aim of the
                event was to drift the students away from their academic routine.
            </p>
        ),
        image: "/assets/survival_of_the_fittest/survival_of_the_fittest_1.jpg",
    },
];

const YEAR_FILTERS = ["All", "2026", "2025", "Traditions"] as const;

export default function Events() {
    const [selectedYear, setSelectedYear] =
        useState<(typeof YEAR_FILTERS)[number]>("All");

    const groupedByYear = useMemo(() => {
        const filtered =
            selectedYear === "All"
                ? eventsData
                : eventsData.filter((e) => e.year === selectedYear);

        const groups: { year: string; events: ClubEvent[] }[] = [];
        for (const ev of filtered) {
            const existing = groups.find((g) => g.year === ev.year);
            if (existing) {
                existing.events.push(ev);
            } else {
                groups.push({ year: ev.year, events: [ev] });
            }
        }
        return groups;
    }, [selectedYear]);

    return (
        <div className="min-h-screen pb-20">
            {/* Glowing Energy Stream Hero Header */}
            <div className="relative h-64 md:h-80 overflow-hidden border-b border-amber-500/30 bg-[#07090E]">
                <YggdrasilStreamBanner />
                <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-[#07090E]/80 flex flex-col items-center justify-center px-4 text-center">
                    <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, ease: FORGE_EASE }}
                        className="text-xs md:text-sm font-semibold uppercase tracking-[0.28em] mb-2 text-amber-300"
                    >
                        Chronicle of Legacy • Year by Year
                    </motion.p>
                    <motion.h1
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                            duration: 0.65,
                            delay: 0.08,
                            ease: FORGE_EASE,
                        }}
                        className="font-serif text-4xl md:text-6xl font-bold tracking-tight text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.9)]"
                    >
                        Timeline of the Event
                    </motion.h1>
                    <motion.div
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{
                            duration: 0.7,
                            delay: 0.18,
                            ease: FORGE_EASE,
                        }}
                        className="h-[3px] w-28 mt-4 rounded-full bg-gradient-to-r from-amber-500 via-amber-300 to-orange-500 shadow-[0_0_12px_rgba(245,158,11,0.8)]"
                    />
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-10">
                {/* Year Filter Bar */}
                <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
                    {YEAR_FILTERS.map((year) => {
                        const active = selectedYear === year;
                        return (
                            <button
                                key={year}
                                type="button"
                                onClick={() => setSelectedYear(year)}
                                className={cn(
                                    "relative px-5 py-2 rounded-full text-sm font-semibold transition-colors",
                                    active
                                        ? "text-slate-950"
                                        : "text-slate-700 hover:text-amber-700 dark:text-slate-300 dark:hover:text-amber-300 bg-white/70 dark:bg-slate-900/70 border border-amber-900/15 dark:border-amber-500/20"
                                )}
                            >
                                {active && (
                                    <motion.span
                                        layoutId="yggdrasil-year-filter"
                                        transition={FORGE_SPRING}
                                        className="absolute inset-0 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 shadow-md shadow-amber-500/25"
                                    />
                                )}
                                <span className="relative z-10">
                                    {year === "All" ? "All Realms" : year}
                                </span>
                            </button>
                        );
                    })}
                </div>

                {/* Yggdrasil Glowing Tree */}
                <div className="relative">
                    {/* Central Luminous Trunk (Desktop center, Mobile left) */}
                    <div
                        aria-hidden="true"
                        className="absolute left-4 md:left-1/2 top-0 bottom-0 -translate-x-1/2 w-[3px] bg-gradient-to-b from-amber-400 via-amber-500/80 to-orange-600/30 shadow-[0_0_18px_rgba(245,158,11,0.75)] rounded-full overflow-hidden"
                    >
                        <motion.div
                            animate={{ y: ["-20%", "120%"] }}
                            transition={{
                                repeat: Infinity,
                                duration: 3.4,
                                ease: "linear",
                            }}
                            className="w-full h-28 bg-gradient-to-b from-transparent via-white to-transparent opacity-90"
                        />
                    </div>

                    <div className="space-y-16">
                        {groupedByYear.map((group) => {
                            const leftEvents = group.events.filter(
                                (_, i) => i % 2 === 0
                            );
                            const rightEvents = group.events.filter(
                                (_, i) => i % 2 === 1
                            );

                            return (
                                <div key={group.year} className="relative">
                                    {/* Year Realm Node on Trunk */}
                                    <ForgeReveal
                                        direction="none"
                                        className="relative z-10 flex items-center md:justify-center pl-10 md:pl-0 mb-10"
                                    >
                                        <div className="absolute left-4 md:hidden -translate-x-1/2 w-4 h-4 rounded-full bg-amber-400 ring-4 ring-amber-400/30 shadow-[0_0_14px_rgba(245,158,11,0.9)]" />
                                        <div className="inline-flex items-center gap-2 px-7 py-2.5 rounded-full bg-gradient-to-r from-amber-400 via-amber-500 to-orange-500 text-slate-950 font-serif text-lg md:text-xl font-bold shadow-lg shadow-amber-500/30 ring-4 ring-amber-400/20">
                                            <Sparkles className="w-4 h-4" />
                                            <span>{group.year}</span>
                                        </div>
                                    </ForgeReveal>

                                    {/* Mobile Single-Spine Layout */}
                                    <div className="md:hidden space-y-8 pl-10">
                                        {group.events.map((ev) => (
                                            <div
                                                key={ev.title}
                                                className="relative"
                                            >
                                                <div
                                                    aria-hidden="true"
                                                    className="absolute -left-6 top-8 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-amber-400 shadow-[0_0_12px_rgba(245,158,11,0.9)]"
                                                />
                                                <EventTreeCard ev={ev} />
                                            </div>
                                        ))}
                                    </div>

                                    {/* Desktop Staggered Overlapping 2-Column Tree */}
                                    <div className="hidden md:grid md:grid-cols-2 gap-x-28 lg:gap-x-36 items-start">
                                        {/* Left Branch Column */}
                                        <div className="space-y-10">
                                            {leftEvents.map((ev) => (
                                                <div
                                                    key={ev.title}
                                                    className="relative flex items-center"
                                                >
                                                    <ForgeReveal
                                                        direction="right"
                                                        className="w-full"
                                                    >
                                                        <EventTreeCard
                                                            ev={ev}
                                                        />
                                                    </ForgeReveal>
                                                    <div className="absolute -right-14 lg:-right-[72px] top-12 pointer-events-none">
                                                        <GlowingBranch side="left" />
                                                    </div>
                                                </div>
                                            ))}
                                        </div>

                                        {/* Right Branch Column (offset down so it overlaps/syncs shortly after left starts) */}
                                        <div className="space-y-10 md:mt-24">
                                            {rightEvents.map((ev) => (
                                                <div
                                                    key={ev.title}
                                                    className="relative flex items-center"
                                                >
                                                    <div className="absolute -left-14 lg:-left-[72px] top-12 pointer-events-none">
                                                        <GlowingBranch side="right" />
                                                    </div>
                                                    <ForgeReveal
                                                        direction="left"
                                                        className="w-full"
                                                    >
                                                        <EventTreeCard
                                                            ev={ev}
                                                        />
                                                    </ForgeReveal>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {/* Yggdrasil Roots Base Node */}
                    <ForgeReveal
                        direction="up"
                        className="relative z-10 flex md:justify-center pl-10 md:pl-0 mt-16"
                    >
                        <div className="px-6 py-2.5 rounded-full border border-amber-500/40 bg-white/90 dark:bg-[#0E131D] text-amber-700 dark:text-amber-300 font-serif text-sm font-bold uppercase tracking-[0.22em] shadow-[0_0_24px_rgba(245,158,11,0.25)]">
                            Roots • Forged Since 1928
                        </div>
                    </ForgeReveal>
                </div>
            </div>
        </div>
    );
}

function EventTreeCard({ ev }: { ev: ClubEvent }) {
    return (
        <SpotlightCard className="overflow-hidden group">
            <div className="relative h-56 sm:h-64 overflow-hidden">
                <motion.img
                    src={ev.image}
                    alt={ev.title}
                    loading="lazy"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.5, ease: FORGE_EASE }}
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                <span className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/65 backdrop-blur-md border border-amber-400/40 text-amber-300 text-xs font-semibold tracking-wider uppercase">
                    <Calendar className="w-3.5 h-3.5" />
                    {ev.date}
                </span>
            </div>

            <div className="p-6 space-y-4">
                <h3 className="font-serif text-xl md:text-2xl font-bold text-slate-900 dark:text-white leading-snug">
                    {ev.title}
                </h3>

                <div className="text-sm md:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                    {ev.description}
                </div>

                <div className="pt-1">
                    <Magnet>
                        <a
                            href={
                                "gallery#" +
                                ev.title.toLowerCase().replace(" ", "-")
                            }
                            className="inline-flex items-center gap-2 px-5 py-2.5 text-xs md:text-sm font-semibold text-slate-950 bg-gradient-to-r from-amber-400 to-orange-500 rounded-full shadow-md shadow-amber-500/20 hover:brightness-110 transition"
                        >
                            <span>View in Gallery</span>
                            <ArrowRight className="w-4 h-4" />
                        </a>
                    </Magnet>
                </div>
            </div>
        </SpotlightCard>
    );
}
