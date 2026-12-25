"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import {
    AnimatePresence,
    animate,
    motion,
    useMotionValue,
    useTransform,
    type MotionValue,
} from "motion/react";
import {
    ArrowUpRight,
    ChevronLeft,
    ChevronRight,
    Sparkles,
    X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
    FORGE_EASE,
    FORGE_SPRING,
    ForgeHeading,
} from "@/components/forge-motion";

interface GalleryAlbum {
    title: string;
    group: "Regatta" | "Events" | "Sports" | "Jalmaitri";
    images: string[];
}

const galleryData: GalleryAlbum[] = [
    {
        title: "98th Regatta",
        group: "Regatta",
        images: [
            "/assets/98_regatta/98th_25.JPG",
            "/assets/98_regatta/98th_20.JPG",
            "/assets/98_regatta/98th_5.JPG",
            "/assets/98_regatta/98th_1.JPG",
            "/assets/98_regatta/98th_14.JPG",
            "/assets/98_regatta/98th_18.JPG",
            "/assets/98_regatta/98th_28.JPG",
            "/assets/98_regatta/98th_26.JPG",
            "/assets/98_regatta/98th_16.JPG",
            "/assets/98_regatta/98th_15.JPG",
            "/assets/98_regatta/98th_7.JPG",
        ],
    },
    {
        title: "Visit to CME for 43rd Senior National Rowing Championship",
        group: "Events",
        images: [
            "/assets/CME_session/CME_0.jpeg",
            "/assets/CME_session/CME_1.jpeg",
            "/assets/CME_session/CME_2.jpeg",
        ],
    },
    {
        title: "Mini Regatta",
        group: "Regatta",
        images: [
            "/assets/mini_regatta/mini1.jpg",
            "/assets/mini_regatta/mini_regatta.jpg",
            "/assets/mini_regatta/mini2.jpg",
            "/assets/mini_regatta/mini4.jpg",
            "/assets/mini_regatta/mini3.jpg",
        ],
    },
    {
        title: "Ragatta Inauguration",
        group: "Regatta",
        images: [
            "/assets/regatta_inauguration/inaug3.jpg",
            "/assets/regatta_inauguration/inaug4.jpg",
            "/assets/regatta_inauguration/inaug2.jpg",
            "/assets/regatta_inauguration/inaug1.jpg",
        ],
    },
    {
        title: "Deepotsav",
        group: "Events",
        images: [
            "/assets/deepotsav/2025.jpg",
            "/assets/deepotsav/20257.jpeg",
            "/assets/deepotsav/20258.jpeg",
            "/assets/deepotsav/20259.jpeg",
            "/assets/deepotsav/20250.jpeg",
            "/assets/deepotsav/20253.jpeg",
            "/assets/deepotsav/20254.jpeg",
            "/assets/deepotsav/20255.jpeg",
            "/assets/deepotsav/20256.jpeg",
            "/assets/deepotsav/deepotsav_1.jpg",
            "/assets/deepotsav/deepotsav_2.jpg",
            "/assets/deepotsav/deepotsav_3.jpg",
            "/assets/deepotsav/deepotsav_4.jpg",
            "/assets/deepotsav/deepotsav_5.jpg",
        ],
    },
    {
        title: "Moonlight Punting",
        group: "Events",
        images: [
            "/assets/moonlight_punting/boat1.JPG",
            "/assets/moonlight_punting/moon.jpg",
            "/assets/moonlight_punting/punts.jpg",
            "/assets/moonlight_punting/moonlight.jpg",
            "/assets/moonlight_punting/moonlight_punting_1.jpg",
            "/assets/moonlight_punting/child.JPG",
            "/assets/moonlight_punting/moonlight_punting_2.jpg",
        ],
    },
    {
        title: "Rise Of The Fittest",
        group: "Events",
        images: [
            "/assets/rise_of_the_fittest/action.jpeg",
            "/assets/rise_of_the_fittest/rise.jpg",
            "/assets/rise_of_the_fittest/commitee.jpg",
        ],
    },
    {
        title: "Jalmaitri Camp 2023-24",
        group: "Jalmaitri",
        images: [
            "/assets/jalmaitri_camp/jalmaitri_camp_1.jpg",
            "/assets/jalmaitri_camp/jalmaitri_camp_2.jpg",
            "/assets/jalmaitri_camp/jalmaitri_camp_3.jpg",
            "/assets/jalmaitri_camp/jalmaitri_camp_4.jpg",
            "/assets/jalmaitri_camp/jalmaitri_camp_5.jpg",
            "/assets/jalmaitri_camp/jalmaitri_camp_6.jpg",
        ],
    },
    {
        title: "Kayaking",
        group: "Sports",
        images: [
            "/assets/sports/kayaking/kayaking_2.jpg",
            "/assets/sports/kayaking/kayaking_3.jpg",
            "/assets/sports/kayaking/kayaking_4.jpg",
            "/assets/sports/kayaking/kayaking_5.jpg",
            "/assets/sports/kayaking/kayaking_6.jpg",
            "/assets/sports/kayaking/kayaking_7.jpg",
            "/assets/sports/kayaking/kayaking_8.jpg",
            "/assets/sports/kayaking/kayaking_9.jpg",
        ],
    },
    {
        title: "Rowing",
        group: "Sports",
        images: [
            "/assets/sports/rowing/rowing_1.jpg",
            "/assets/sports/rowing/rowing_2.jpg",
            "/assets/sports/rowing/rowing_3.jpg",
            "/assets/sports/rowing/rowing_4.jpg",
            "/assets/sports/rowing/rowing_5.jpg",
            "/assets/sports/rowing/rowing_6.jpg",
        ],
    },
    {
        title: "Indoor Rowing",
        group: "Sports",
        images: [
            "/assets/sports/indoor_rowing/indoor_rowing_1.jpg",
            "/assets/sports/indoor_rowing/indoor_rowing_2.jpg",
        ],
    },
    {
        title: "Canoeing",
        group: "Sports",
        images: ["/assets/sports/canoeing/canoeing_1.jpg"],
    },
];

const FILTERS = ["All", "Regatta", "Events", "Sports", "Jalmaitri"] as const;

function getOptimizedGallerySrc(
    src: string,
    variant: "thumb" | "full"
): string {
    if (!src.startsWith("/assets/") || src.startsWith("/assets/gallery-opt/")) {
        return src;
    }
    const rel = src.slice("/assets/".length).replace(/\.[^/.]+$/, ".webp");
    return `/assets/gallery-opt/${variant}/${rel}`;
}

interface LightboxState {
    albumTitle: string;
    images: string[];
    index: number;
}

export default function Gallery() {
    const [activeFilter, setActiveFilter] =
        useState<(typeof FILTERS)[number]>("All");
    const [stageIdx, setStageIdx] = useState(0);
    const [lightbox, setLightbox] = useState<LightboxState | null>(null);
    const dragOffset = useMotionValue(0);
    const didDragRef = useRef(false);
    const pointerRef = useRef<{
        active: boolean;
        startX: number;
        startTime: number;
    }>({ active: false, startX: 0, startTime: 0 });

    const featuredAlbums = useMemo(() => galleryData.slice(0, 9), []);

    const visibleAlbums = useMemo(() => {
        if (activeFilter === "All") return galleryData;
        return galleryData.filter((a) => a.group === activeFilter);
    }, [activeFilter]);

    const stepStage = useCallback(
        (steps: number) => {
            if (steps === 0) return;
            const current = dragOffset.get();
            setStageIdx(
                (prev) =>
                    (((prev + steps) % featuredAlbums.length) +
                        featuredAlbums.length) %
                    featuredAlbums.length
            );
            dragOffset.jump(current + steps * 270);
            animate(dragOffset, 0, {
                type: "spring",
                stiffness: 180,
                damping: 25,
                mass: 0.85,
            });
        },
        [dragOffset, featuredAlbums.length]
    );

    const handleStagePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
        if (e.button !== 0 && e.pointerType === "mouse") return;
        dragOffset.stop();
        didDragRef.current = false;
        pointerRef.current = {
            active: true,
            startX: e.clientX,
            startTime: Date.now(),
        };
    };

    useEffect(() => {
        const onPointerMove = (e: PointerEvent) => {
            if (!pointerRef.current.active) return;
            const dx = e.clientX - pointerRef.current.startX;
            if (Math.abs(dx) > 6) {
                didDragRef.current = true;
            }
            dragOffset.set(dx);
        };

        const onPointerUp = (e: PointerEvent) => {
            if (!pointerRef.current.active) return;
            pointerRef.current.active = false;
            const dx = e.clientX - pointerRef.current.startX;
            const dt = Math.max(16, Date.now() - pointerRef.current.startTime);
            const vx = (dx / dt) * 1000;

            if (dx < -45 || vx < -250) {
                const steps = Math.max(1, Math.round(Math.abs(dx) / 270));
                stepStage(steps);
            } else if (dx > 45 || vx > 250) {
                const steps = Math.max(1, Math.round(Math.abs(dx) / 270));
                stepStage(-steps);
            } else {
                animate(dragOffset, 0, {
                    type: "spring",
                    stiffness: 240,
                    damping: 26,
                });
            }

            setTimeout(() => {
                didDragRef.current = false;
            }, 80);
        };

        window.addEventListener("pointermove", onPointerMove);
        window.addEventListener("pointerup", onPointerUp);
        window.addEventListener("pointercancel", onPointerUp);
        return () => {
            window.removeEventListener("pointermove", onPointerMove);
            window.removeEventListener("pointerup", onPointerUp);
            window.removeEventListener("pointercancel", onPointerUp);
        };
    }, [dragOffset, stepStage]);

    const stepLightbox = useCallback((dir: 1 | -1) => {
        setLightbox((prev) => {
            if (!prev) return null;
            const nextIndex =
                (prev.index + dir + prev.images.length) % prev.images.length;
            return { ...prev, index: nextIndex };
        });
    }, []);

    useEffect(() => {
        if (!lightbox) return;
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") setLightbox(null);
            if (e.key === "ArrowRight") stepLightbox(1);
            if (e.key === "ArrowLeft") stepLightbox(-1);
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [lightbox, stepLightbox]);

    // Preload adjacent lightbox images so next/prev feels instant
    useEffect(() => {
        if (!lightbox || lightbox.images.length <= 1) return;
        const total = lightbox.images.length;
        const preloadIndices = [
            (lightbox.index + 1) % total,
            (lightbox.index - 1 + total) % total,
        ];
        preloadIndices.forEach((i) => {
            const img = new window.Image();
            img.decoding = "async";
            img.src = getOptimizedGallerySrc(lightbox.images[i], "full");
        });
    }, [lightbox]);

    return (
        <div className="min-h-screen py-14 overflow-x-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-8">
                <ForgeHeading
                    title="Gallery of Legacy"
                    subtitle="Signature Moments • Bento Archive"
                    className="mb-6"
                />
            </div>

            {/* 1. Fanned 3D Curated Showcase Stage (ReactBits gallery-5 style) */}
            <section className="relative w-full py-6 md:py-10 overflow-hidden">
                <div
                    onPointerDown={handleStagePointerDown}
                    className="relative h-[370px] sm:h-[430px] md:h-[470px] flex items-center justify-center cursor-grab active:cursor-grabbing touch-pan-y select-none"
                >
                    {featuredAlbums.map((album, idx) => {
                        const total = featuredAlbums.length;
                        let offset = idx - stageIdx;
                        if (offset > total / 2) offset -= total;
                        if (offset < -total / 2) offset += total;

                        if (Math.abs(offset) > 3) return null;

                        return (
                            <FannedStageCard
                                key={album.title}
                                album={album}
                                offset={offset}
                                dragOffset={dragOffset}
                                onSelect={() => {
                                    if (didDragRef.current) return;
                                    if (offset === 0) {
                                        setLightbox({
                                            albumTitle: album.title,
                                            images: album.images,
                                            index: 0,
                                        });
                                    } else {
                                        stepStage(offset);
                                    }
                                }}
                            />
                        );
                    })}
                </div>

                {/* Stage Controls */}
                <div className="mt-6 flex items-center justify-center gap-6 px-4">
                    <motion.button
                        type="button"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => stepStage(-1)}
                        aria-label="Previous featured album"
                        className="flex h-11 w-11 items-center justify-center rounded-full border border-amber-900/20 dark:border-amber-500/30 bg-white/80 dark:bg-slate-900/80 text-slate-900 dark:text-amber-300 hover:bg-amber-400 hover:text-slate-950 transition-colors shadow-md"
                    >
                        <ChevronLeft className="w-5 h-5" />
                    </motion.button>

                    <span className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-600 dark:text-slate-400">
                        {stageIdx + 1} / {featuredAlbums.length} • Highlights
                    </span>

                    <motion.button
                        type="button"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => stepStage(1)}
                        aria-label="Next featured album"
                        className="flex h-11 w-11 items-center justify-center rounded-full border border-amber-900/20 dark:border-amber-500/30 bg-white/80 dark:bg-slate-900/80 text-slate-900 dark:text-amber-300 hover:bg-amber-400 hover:text-slate-950 transition-colors shadow-md"
                    >
                        <ChevronRight className="w-5 h-5" />
                    </motion.button>
                </div>
            </section>

            {/* 2. Sticky Category Filter + Animated Bento Archive */}
            <div className="max-w-7xl mx-auto px-4 sm:px-8 mt-10 space-y-12">
                <div className="sticky top-20 z-30 flex flex-wrap items-center justify-center gap-1.5 p-2.5 rounded-2xl border border-amber-900/15 dark:border-amber-500/20 bg-white/85 dark:bg-[#0B0F18]/85 backdrop-blur-xl shadow-md">
                    {FILTERS.map((filter) => {
                        const active = activeFilter === filter;
                        return (
                            <button
                                key={filter}
                                type="button"
                                onClick={() => setActiveFilter(filter)}
                                className={cn(
                                    "relative px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors",
                                    active
                                        ? "text-slate-950"
                                        : "text-slate-700 hover:text-amber-700 dark:text-slate-300 dark:hover:text-amber-300"
                                )}
                            >
                                {active && (
                                    <motion.span
                                        layoutId="gallery-bento-filter"
                                        transition={FORGE_SPRING}
                                        className="absolute inset-0 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 shadow-sm"
                                    />
                                )}
                                <span className="relative z-10">{filter}</span>
                            </button>
                        );
                    })}
                </div>

                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeFilter}
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -14 }}
                        transition={{ duration: 0.3, ease: FORGE_EASE }}
                        className="space-y-14"
                    >
                        {visibleAlbums.map((album) => {
                            const anchorId = album.title
                                .toLowerCase()
                                .replace(" ", "-");
                            return (
                                <section
                                    key={album.title}
                                    id={anchorId}
                                    className="scroll-mt-36 space-y-5"
                                >
                                    <motion.div
                                        initial={{ opacity: 0, x: -16 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true, amount: 0.3 }}
                                        transition={{
                                            duration: 0.5,
                                            ease: FORGE_EASE,
                                        }}
                                        className="flex items-end justify-between gap-4 border-b border-amber-900/15 dark:border-amber-500/20 pb-3"
                                    >
                                        <div>
                                            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-amber-700 dark:text-amber-400">
                                                {album.group} •{" "}
                                                {album.images.length} Photos
                                            </p>
                                            <h2 className="font-serif text-2xl md:text-3xl font-bold text-slate-900 dark:text-white">
                                                {album.title}
                                            </h2>
                                        </div>
                                    </motion.div>

                                    <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[170px] sm:auto-rows-[210px] gap-4">
                                        {album.images.map((image, idx) => {
                                            const isHero =
                                                idx === 0 &&
                                                album.images.length >= 3;
                                            return (
                                                <motion.div
                                                    key={image}
                                                    initial={{
                                                        opacity: 0,
                                                        y: 20,
                                                        scale: 0.96,
                                                    }}
                                                    whileInView={{
                                                        opacity: 1,
                                                        y: 0,
                                                        scale: 1,
                                                    }}
                                                    viewport={{
                                                        once: true,
                                                        amount: 0.1,
                                                    }}
                                                    transition={{
                                                        duration: 0.45,
                                                        delay: Math.min(
                                                            idx * 0.035,
                                                            0.25
                                                        ),
                                                        ease: FORGE_EASE,
                                                    }}
                                                    whileHover={{
                                                        y: -5,
                                                        scale: 1.015,
                                                    }}
                                                    onClick={() =>
                                                        setLightbox({
                                                            albumTitle:
                                                                album.title,
                                                            images: album.images,
                                                            index: idx,
                                                        })
                                                    }
                                                    className={cn(
                                                        "group relative overflow-hidden rounded-2xl border border-amber-900/15 dark:border-amber-500/20 hover:border-amber-400 shadow-md hover:shadow-xl cursor-zoom-in bg-white dark:bg-[#0E131D] transition-shadow",
                                                        isHero
                                                            ? "col-span-2 row-span-2"
                                                            : ""
                                                    )}
                                                >
                                                    <GalleryImage
                                                        src={getOptimizedGallerySrc(
                                                            image,
                                                            "thumb"
                                                        )}
                                                        alt={`${album.title} - ${idx + 1}`}
                                                        sizes={
                                                            isHero
                                                                ? "(max-width: 768px) 100vw, 50vw"
                                                                : "(max-width: 768px) 50vw, 25vw"
                                                        }
                                                        loading="lazy"
                                                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                                                    />
                                                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                                                </motion.div>
                                            );
                                        })}
                                    </div>
                                </section>
                            );
                        })}
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* 3. Interactive Prev/Next Lightbox Modal */}
            <AnimatePresence>
                {lightbox && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setLightbox(null)}
                        className="fixed inset-0 z-[80] flex items-center justify-center bg-black/90 backdrop-blur-md p-4"
                    >
                        <button
                            type="button"
                            onClick={() => setLightbox(null)}
                            className="absolute top-5 right-5 p-2.5 rounded-full bg-slate-900 text-amber-300 border border-amber-400/40 hover:bg-amber-400 hover:text-slate-950 transition-colors"
                            aria-label="Close lightbox"
                        >
                            <X className="w-6 h-6" />
                        </button>

                        {lightbox.images.length > 1 && (
                            <>
                                <button
                                    type="button"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        stepLightbox(-1);
                                    }}
                                    className="absolute left-4 md:left-8 p-3 rounded-full bg-slate-900/80 text-amber-300 border border-amber-400/40 hover:bg-amber-400 hover:text-slate-950 transition-colors"
                                    aria-label="Previous image"
                                >
                                    <ChevronLeft className="w-6 h-6" />
                                </button>
                                <button
                                    type="button"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        stepLightbox(1);
                                    }}
                                    className="absolute right-4 md:right-8 p-3 rounded-full bg-slate-900/80 text-amber-300 border border-amber-400/40 hover:bg-amber-400 hover:text-slate-950 transition-colors"
                                    aria-label="Next image"
                                >
                                    <ChevronRight className="w-6 h-6" />
                                </button>
                            </>
                        )}

                        <div
                            onClick={(e) => e.stopPropagation()}
                            className="flex flex-col items-center gap-3 max-w-[90vw]"
                        >
                            <LightboxImage
                                key={lightbox.images[lightbox.index]}
                                src={getOptimizedGallerySrc(
                                    lightbox.images[lightbox.index],
                                    "full"
                                )}
                                alt={`${lightbox.albumTitle} - ${lightbox.index + 1}`}
                            />
                            <p className="text-sm font-serif text-amber-300">
                                {lightbox.albumTitle} • {lightbox.index + 1} /{" "}
                                {lightbox.images.length}
                            </p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

function FannedStageCard({
    album,
    offset,
    dragOffset,
    onSelect,
}: {
    album: GalleryAlbum;
    offset: number;
    dragOffset: MotionValue<number>;
    onSelect: () => void;
}) {
    const x = useTransform(dragOffset, (d) => offset * 270 + d);
    const y = useTransform(x, [-540, -270, 0, 270, 540], [64, 22, 0, 22, 64]);
    const rotate = useTransform(x, [-540, 0, 540], [-14, 0, 14]);
    const scale = useTransform(
        x,
        [-540, -270, 0, 270, 540],
        [0.72, 0.86, 1, 0.86, 0.72]
    );
    const opacity = useTransform(
        x,
        [-700, -540, -270, 0, 270, 540, 700],
        [0, 0.42, 0.88, 1, 0.88, 0.42, 0]
    );
    const isCenter = offset === 0;
    const zIndex = 30 - Math.abs(offset) * 10;

    return (
        <motion.div
            style={{ x, y, rotate, scale, opacity, zIndex }}
            onClick={onSelect}
            className="absolute w-64 sm:w-72 md:w-80 h-80 sm:h-96 md:h-[420px] select-none"
        >
            <motion.div
                whileHover={{ y: -10, scale: 1.03 }}
                transition={FORGE_SPRING}
                className={cn(
                    "group relative w-full h-full rounded-3xl overflow-hidden shadow-2xl border transition-shadow",
                    isCenter
                        ? "border-amber-400/70 shadow-[0_25px_60px_-15px_rgba(245,158,11,0.35)]"
                        : "border-white/15 shadow-black/50"
                )}
            >
                <GalleryImage
                    src={getOptimizedGallerySrc(album.images[0], "thumb")}
                    alt={album.title}
                    sizes="(max-width: 640px) 256px, (max-width: 768px) 288px, 320px"
                    priority={isCenter}
                    loading={Math.abs(offset) <= 1 ? "eager" : "lazy"}
                    draggable={false}
                    className="object-cover pointer-events-none transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent" />
                {isCenter && (
                    <span className="absolute top-4 right-4 inline-flex items-center gap-1 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-amber-400/40 text-amber-300 text-[11px] font-semibold uppercase tracking-widest">
                        <Sparkles className="w-3 h-3" />
                        {album.images.length} Photos
                    </span>
                )}
                <div className="absolute bottom-0 left-0 right-0 p-5 text-left">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-amber-300">
                        {album.group}
                    </p>
                    <h2 className="font-serif text-lg sm:text-xl font-bold text-white leading-snug line-clamp-2 mt-0.5">
                        {album.title}
                    </h2>
                    {isCenter && (
                        <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-amber-300">
                            <span>Open album</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                        </span>
                    )}
                </div>
            </motion.div>
        </motion.div>
    );
}

function GalleryImage({
    src,
    alt,
    sizes,
    priority = false,
    loading = "lazy",
    draggable = false,
    className,
}: {
    src: string;
    alt: string;
    sizes: string;
    priority?: boolean;
    loading?: "eager" | "lazy";
    draggable?: boolean;
    className?: string;
}) {
    const [loaded, setLoaded] = useState(false);

    return (
        <>
            {!loaded && (
                <div
                    aria-hidden="true"
                    className="absolute inset-0 animate-pulse bg-gradient-to-br from-slate-200 via-slate-100 to-slate-200 dark:from-slate-800/80 dark:via-slate-900/80 dark:to-slate-800/80"
                />
            )}
            <Image
                src={src}
                alt={alt}
                fill
                unoptimized
                sizes={sizes}
                priority={priority}
                {...(!priority ? { loading } : {})}
                decoding="async"
                draggable={draggable}
                onLoad={() => setLoaded(true)}
                className={cn(
                    className,
                    "transition-opacity duration-300",
                    loaded ? "opacity-100" : "opacity-0"
                )}
            />
        </>
    );
}

function LightboxImage({ src, alt }: { src: string; alt: string }) {
    const [loaded, setLoaded] = useState(false);

    return (
        <motion.div
            initial={{ scale: 0.94, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.94, opacity: 0 }}
            transition={{ duration: 0.25, ease: FORGE_EASE }}
            className="relative flex items-center justify-center min-h-[200px] min-w-[200px]"
        >
            {!loaded && (
                <div
                    aria-hidden="true"
                    className="absolute inset-0 rounded-2xl animate-pulse bg-slate-800/70"
                />
            )}
            <Image
                src={src}
                alt={alt}
                width={1920}
                height={1280}
                unoptimized
                priority
                decoding="async"
                sizes="90vw"
                onLoad={() => setLoaded(true)}
                className={cn(
                    "w-auto h-auto max-h-[82vh] max-w-[88vw] rounded-2xl shadow-2xl border border-amber-400/30 object-contain transition-opacity duration-200",
                    loaded ? "opacity-100" : "opacity-0"
                )}
            />
        </motion.div>
    );
}
