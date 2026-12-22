"use client";

import { IconArrowLeft, IconArrowRight } from "@tabler/icons-react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";

type Testimonial = {
    quote: string;
    name: string;
    designation: string;
    src: string;
};
export const AnimatedTestimonials = ({
    testimonials,
    autoplay = false,
}: {
    testimonials: Testimonial[];
    autoplay?: boolean;
}) => {
    const [active, setActive] = useState(0);

    const handleNext = () => {
        setActive((prev) => (prev + 1) % testimonials.length);
    };

    const handlePrev = () => {
        setActive(
            (prev) => (prev - 1 + testimonials.length) % testimonials.length
        );
    };

    const isActive = (index: number) => {
        return index === active;
    };

    useEffect(() => {
        if (autoplay) {
            const interval = setInterval(handleNext, 5000);
            return () => clearInterval(interval);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [autoplay]);

    function seededRandom(seed: number) {
        const a = 1664525;
        const c = 1013904223;
        const m = Math.pow(2, 32);
        seed = (a * seed + c) % m;
        return seed / m;
    }

    function getSeededRandomNumber(seed: number) {
        const random = seededRandom(seed);
        return Math.floor(random * 21) - 10; // Range: -1 to 19
    }

    const randomRotateY = () => {
        return getSeededRandomNumber(1);
    };
    return (
        <div className="z-40 max-w-sm px-4 py-10 mx-auto font-sans antialiased md:max-w-4xl md:px-8 lg:px-12">
            <div className="relative grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-20">
                <div>
                    <div className="relative w-full h-80">
                        <AnimatePresence>
                            {testimonials.map((testimonial, index) => (
                                <motion.div
                                    key={testimonial.src}
                                    initial={{
                                        opacity: 0,
                                        scale: 0.9,
                                        z: -100,
                                        rotate: randomRotateY(),
                                    }}
                                    animate={{
                                        opacity: isActive(index) ? 1 : 0.7,
                                        scale: isActive(index) ? 1 : 0.95,
                                        z: isActive(index) ? 0 : -100,
                                        rotate: isActive(index)
                                            ? 0
                                            : randomRotateY(),
                                        zIndex: isActive(index)
                                            ? 40
                                            : testimonials.length + 2 - index,
                                        y: isActive(index) ? [0, -80, 0] : 0,
                                    }}
                                    exit={{
                                        opacity: 0,
                                        scale: 0.9,
                                        z: 100,
                                        rotate: randomRotateY(),
                                    }}
                                    transition={{
                                        duration: 0.4,
                                        ease: "easeInOut",
                                    }}
                                    className="absolute inset-0 origin-bottom"
                                >
                                    <Image
                                        src={testimonial.src}
                                        alt={testimonial.name}
                                        width={500}
                                        height={500}
                                        draggable={false}
                                        loading="lazy"
                                        className="object-cover object-center w-full h-full rounded-3xl"
                                    />
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>
                </div>
                <div className="flex flex-col justify-between py-2 md:py-4">
                    <motion.div
                        key={active}
                        initial={{
                            y: 20,
                            opacity: 0,
                        }}
                        animate={{
                            y: 0,
                            opacity: 1,
                        }}
                        exit={{
                            y: -20,
                            opacity: 0,
                        }}
                        transition={{
                            duration: 0.2,
                            ease: "easeInOut",
                        }}
                    >
                        <h3 className="font-serif text-2xl md:text-3xl font-bold text-slate-900 dark:text-white">
                            {testimonials[active].name}
                        </h3>
                        <p className="text-sm font-semibold uppercase tracking-wider text-amber-700 dark:text-amber-400 mt-1">
                            {testimonials[active].designation}
                        </p>
                        <motion.p className="mt-4 text-lg text-slate-700 dark:text-slate-300 md:mt-8 leading-relaxed">
                            {testimonials[active].quote
                                .split(" ")
                                .map((word, index) => (
                                    <motion.span
                                        key={index}
                                        initial={{
                                            filter: "blur(10px)",
                                            opacity: 0,
                                            y: 5,
                                        }}
                                        animate={{
                                            filter: "blur(0px)",
                                            opacity: 1,
                                            y: 0,
                                        }}
                                        transition={{
                                            duration: 0.2,
                                            ease: "easeInOut",
                                            delay: 0.02 * index,
                                        }}
                                        className="inline-block"
                                    >
                                        {word}&nbsp;
                                    </motion.span>
                                ))}
                        </motion.p>
                    </motion.div>
                    <div className="flex gap-4 pt-6 md:pt-12">
                        <button
                            onClick={handlePrev}
                            aria-label="Previous testimonial"
                            className="flex items-center justify-center rounded-full h-9 w-9 border border-amber-900/15 bg-white text-slate-900 hover:bg-amber-400 hover:text-slate-950 dark:border-amber-500/30 dark:bg-slate-900 dark:text-amber-300 dark:hover:bg-amber-400 dark:hover:text-slate-950 transition-colors group/button shadow-sm"
                        >
                            <IconArrowLeft className="w-5 h-5 transition-transform duration-300 group-hover/button:-translate-x-0.5" />
                        </button>
                        <button
                            onClick={handleNext}
                            aria-label="Next testimonial"
                            className="flex items-center justify-center rounded-full h-9 w-9 border border-amber-900/15 bg-white text-slate-900 hover:bg-amber-400 hover:text-slate-950 dark:border-amber-500/30 dark:bg-slate-900 dark:text-amber-300 dark:hover:bg-amber-400 dark:hover:text-slate-950 transition-colors group/button shadow-sm"
                        >
                            <IconArrowRight className="w-5 h-5 transition-transform duration-300 group-hover/button:translate-x-0.5" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};
