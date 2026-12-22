/* eslint-disable @next/next/no-img-element */
"use client";

import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Highlights } from "@/components/highlights";
import { AnimatedTestimonials } from "@/components/testimonials";
import { FiInstagram, FiYoutube } from "react-icons/fi";
import { FaXTwitter } from "react-icons/fa6";
import { ArrowRight, ChevronDown, Flame, Waves } from "lucide-react";
import Clarity from "@microsoft/clarity";
import { useRegattaTransition } from "@/components/regatta-transition";
import {
    BlurText,
    CountUp,
    FORGE_EASE,
    ForgeEmbers,
    ForgeHeading,
    ForgeMarquee,
    ForgeReveal,
    ForgeStagger,
    ForgeStaggerItem,
    Magnet,
    SplitText,
    SpotlightCard,
    TiltedCard,
} from "@/components/forge-motion";

const testimonials = [
    {
        quote: "The Regatta exemplifies our students' dedication and teamwork, making it a hallmark event of COEP.",
        name: "Dr. V. K. Haribhakta",
        designation: "Vice President, COEP Boat Club",
        src: "/assets/committee/vice_president.png",
    },
    {
        quote: "Organizing the Regatta is a testament to our students' relentless pursuit of excellence.",
        name: "Dr. S. G. Bhirud",
        designation: "Vice Chancellor, COEP Technological University",
        src: "/assets/committee/president.png",
    },
    {
        quote: "Witnessing the Regatta each year reaffirms the spirit and tradition that COEP upholds.",
        name: "Dr. S. S. Kumbhar",
        designation: "Regatta Incharge, COEP Boat Club",
        src: "/assets/committee/regatta_incharge.png",
    },
    {
        quote: "Everything is energy, Your thought begins it, Your emotions amplifies it and your action increases the momentum",
        name: "Dr. M. P. Khond",
        designation: "Director, Board of Students' Development",
        src: "/assets/committee/director_bosd.jpg",
    },
];

const boatClasses = [
    { name: "Kayaks", href: "/sports/kayaking" },
    { name: "Canoes", href: "/sports/canoeing" },
    { name: "Single sculls", href: "/sports/rowing" },
    { name: "Racing pairs", href: "/sports/rowing" },
    { name: "Punts", href: "/sports" },
];

export default function Home() {
    const { launchRegattaTransition } = useRegattaTransition();
    const heroRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: heroRef,
        offset: ["start start", "end start"],
    });

    const videoY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
    const videoScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
    const heroTextY = useTransform(scrollYProgress, [0, 1], ["0%", "34%"]);
    const heroOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);

    useEffect(() => {
        const video = document.querySelector("video");
        if (video) {
            video.playbackRate = 0.5;
        }
        Clarity.init("q99zezs010");
    }, []);

    return (
        <div className="overflow-x-hidden">
            {/* Hero Section */}
            <section
                ref={heroRef}
                className="relative h-[88vh] min-h-[540px] md:h-screen w-full overflow-hidden bg-forge-obsidian"
            >
                <motion.div
                    style={{ y: videoY, scale: videoScale }}
                    className="absolute inset-0 w-full h-full"
                >
                    <video
                        autoPlay
                        muted
                        loop
                        playsInline
                        className="w-full h-full object-cover"
                    >
                        <source src="/hero_vid.mp4" type="video/mp4" />
                        Your browser does not support HTML5 video.
                    </video>
                </motion.div>

                {/* Forge Atmospheric Gradient & Rising Embers */}
                <div className="absolute inset-0 bg-gradient-to-b from-[#07090E]/70 via-[#07090E]/45 to-[#07090E]/95" />
                <ForgeEmbers />

                <motion.div
                    style={{ y: heroTextY, opacity: heroOpacity }}
                    className="relative z-10 flex flex-col items-center justify-center h-full px-4 text-center max-w-5xl mx-auto"
                >
                    <motion.div
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, ease: FORGE_EASE }}
                        className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 rounded-full bg-black/50 border border-amber-400/40 backdrop-blur-md text-amber-300 text-xs md:text-sm font-semibold uppercase tracking-[0.26em]"
                    >
                        <Flame className="w-3.5 h-3.5 text-amber-400" />
                        <span>98th Regatta • Forge In Legacy</span>
                    </motion.div>

                    <h1 className="font-serif text-4xl sm:text-6xl md:text-8xl font-bold text-white tracking-tight leading-[1.05] drop-shadow-[0_6px_24px_rgba(0,0,0,0.8)]">
                        <SplitText
                            text="COEP TECH BOAT CLUB"
                            className="justify-center"
                            stagger={0.07}
                        />
                    </h1>

                    <p className="mt-4 font-serif text-xl sm:text-2xl md:text-4xl font-semibold text-amber-400 tracking-wide">
                        <BlurText
                            text="Forged in Grit. Crowned on the Mula Since 1928."
                            className="justify-center"
                            delay={0.3}
                        />
                    </p>

                    <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                        <Magnet>
                            <a
                                href="/sports"
                                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-amber-400 via-amber-500 to-orange-500 text-slate-950 font-bold text-sm md:text-base shadow-xl shadow-amber-500/25 hover:brightness-110 transition"
                            >
                                <span>Explore Disciplines</span>
                                <ArrowRight className="w-4 h-4" />
                            </a>
                        </Magnet>
                        <Magnet>
                            <a
                                href="https://regatta.coepboatclub.com"
                                onClick={(e) => {
                                    e.preventDefault();
                                    launchRegattaTransition(
                                        "https://regatta.coepboatclub.com"
                                    );
                                }}
                                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white/10 border border-white/25 backdrop-blur-md text-white font-semibold text-sm md:text-base hover:bg-white/20 transition"
                            >
                                <Waves className="w-4 h-4 text-amber-300" />
                                <span>98th Regatta Portal</span>
                            </a>
                        </Magnet>
                    </div>

                    <motion.a
                        href="#legacy-story"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.85, duration: 0.6 }}
                        className="absolute bottom-7 inline-flex flex-col items-center gap-1 text-slate-300 hover:text-amber-300 transition-colors"
                        aria-label="Scroll to legacy story"
                    >
                        <span className="text-[11px] uppercase tracking-[0.25em]">
                            Scroll to Discover
                        </span>
                        <motion.span
                            animate={{ y: [0, 7, 0] }}
                            transition={{
                                repeat: Infinity,
                                duration: 1.8,
                                ease: "easeInOut",
                            }}
                        >
                            <ChevronDown className="w-5 h-5 text-amber-400" />
                        </motion.span>
                    </motion.a>
                </motion.div>
            </section>

            {/* Kinetic Marquee */}
            <ForgeMarquee
                items={[
                    "Forge In Legacy",
                    "Since 1928",
                    "98th Regatta",
                    "Mula River",
                    "Rowing",
                    "Kayaking",
                    "Canoeing",
                    "Indoor Rowing",
                ]}
            />

            {/* Legacy & Bento Section */}
            <section
                id="legacy-story"
                className="max-w-7xl mx-auto px-4 sm:px-8 py-16 md:py-24"
            >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                    {/* Left: Tilted Crest & Stat Spotlight Grid */}
                    <ForgeReveal
                        direction="right"
                        className="lg:col-span-5 flex flex-col items-center gap-6"
                    >
                        <TiltedCard className="p-2">
                            <div className="relative rounded-full p-2 bg-gradient-to-br from-amber-400 via-amber-600 to-orange-700 shadow-2xl shadow-amber-500/20">
                                <img
                                    loading="lazy"
                                    src="/bclogo-full.jpg"
                                    alt="Boat Club Logo"
                                    className="w-60 sm:w-72 rounded-full border-4 border-forge-obsidian"
                                />
                            </div>
                        </TiltedCard>

                        <div className="grid grid-cols-2 gap-4 w-full max-w-sm">
                            <SpotlightCard className="p-4 text-center">
                                <p className="font-serif text-3xl font-bold text-amber-700 dark:text-amber-400">
                                    <CountUp target={1928} />
                                </p>
                                <p className="mt-1 text-xs uppercase tracking-widest text-slate-600 dark:text-slate-400">
                                    Est. on Mula
                                </p>
                            </SpotlightCard>
                            <SpotlightCard className="p-4 text-center">
                                <p className="font-serif text-3xl font-bold text-amber-700 dark:text-amber-400">
                                    <CountUp target={98} suffix="th" />
                                </p>
                                <p className="mt-1 text-xs uppercase tracking-widest text-slate-600 dark:text-slate-400">
                                    Regatta Edition
                                </p>
                            </SpotlightCard>
                        </div>
                    </ForgeReveal>

                    {/* Right: Story & Fleet */}
                    <ForgeReveal
                        direction="left"
                        className="lg:col-span-7 space-y-5 text-base md:text-lg text-slate-700 dark:text-slate-300 leading-relaxed"
                    >
                        <ForgeHeading
                            title="A Legacy Forged on the Mula"
                            subtitle="Heritage • Discipline • Spirit"
                            align="left"
                            className="mb-4"
                        />

                        <p>
                            <b className="text-slate-900 dark:text-white">
                                COEP Technological University
                            </b>{" "}
                            proudly presents a true gem: the Boat Club. Nestled
                            on the scenic banks of the Mula River, this
                            exceptional club has been a cornerstone of{" "}
                            <b className="text-slate-900 dark:text-white">
                                COEP&apos;s legacy since 1928
                            </b>
                            . It stands as a symbol of tradition, excellence,
                            and vibrant community spirit.
                        </p>

                        <div>
                            <p className="font-semibold text-slate-900 dark:text-white mb-3">
                                The Boat Club boasts an impressive array of
                                boats:
                            </p>
                            <ForgeStagger className="flex flex-wrap gap-2.5">
                                {boatClasses.map((boat, idx) => (
                                    <ForgeStaggerItem key={boat.name}>
                                        <a href={boat.href}>
                                            <SpotlightCard className="px-4 py-2 rounded-full inline-flex items-center gap-2 hover:scale-[1.03] transition-transform">
                                                <span className="w-5 h-5 rounded-full bg-amber-500/20 text-amber-700 dark:text-amber-300 text-xs font-bold flex items-center justify-center">
                                                    {idx + 1}
                                                </span>
                                                <span className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                                                    {boat.name}
                                                </span>
                                            </SpotlightCard>
                                        </a>
                                    </ForgeStaggerItem>
                                ))}
                            </ForgeStagger>
                        </div>

                        <p>
                            Beyond the water, the club offers a well-equipped
                            <b className="text-slate-900 dark:text-white">
                                {" "}
                                gymnasium
                            </b>{" "}
                            and a sprawling indoor hall featuring
                            <b className="text-slate-900 dark:text-white">
                                {" "}
                                4 badminton courts{" "}
                            </b>
                            and
                            <b className="text-slate-900 dark:text-white">
                                {" "}
                                2 table-tennis courts
                            </b>
                            , catering to the diverse athletic pursuits of
                            COEP&apos;s students.
                        </p>

                        <p>
                            A visit to the Boat Club is more than just sports;
                            it&apos;s an experience. The riverside ambiance
                            provides a majestic backdrop, offering breathtaking
                            views of the Mula River. As we sail into a new era
                            with COEP Technological University, membership is an
                            invitation to be part of a legacy that transcends
                            time and tides.
                        </p>
                    </ForgeReveal>
                </div>
            </section>

            {/* Highlights Carousel */}
            <section className="w-full px-4 sm:px-6 py-16 border-y border-amber-900/10 dark:border-amber-500/15 bg-forge-ivory/60 dark:bg-[#0B0F18]">
                <Highlights />
            </section>

            {/* Testimonials */}
            <section className="w-full py-14">
                <ForgeReveal>
                    <ForgeHeading
                        title="Voices of the Club"
                        subtitle="Leadership & Mentors"
                        className="mb-2"
                    />
                    <AnimatedTestimonials
                        testimonials={testimonials}
                        autoplay={true}
                    />
                </ForgeReveal>
            </section>

            {/* Watch & Socials Spotlight Showcase */}
            <section className="px-4 sm:px-8 py-16">
                <ForgeReveal className="max-w-5xl mx-auto">
                    <SpotlightCard className="p-6 md:p-12 border-amber-900/15 dark:border-amber-500/25">
                        <ForgeHeading
                            title="Witness the Spirit"
                            subtitle="Watch & Connect"
                            className="mb-8"
                        />

                        <TiltedCard maxTilt={3} className="max-w-3xl mx-auto">
                            <div className="rounded-2xl overflow-hidden ring-2 ring-amber-500/50 shadow-2xl">
                                <iframe
                                    className="w-full aspect-video"
                                    src="https://www.youtube.com/embed/j_3ZNN7cJEs?si=QsAQNms83vC6PtJ-"
                                    title="YouTube video player"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                    referrerPolicy="strict-origin-when-cross-origin"
                                    allowFullScreen
                                ></iframe>
                            </div>
                        </TiltedCard>

                        <div className="mt-8 flex flex-col items-center justify-center gap-4 md:flex-row">
                            <span className="font-serif text-xl font-bold text-amber-700 dark:text-amber-400">
                                Connect with us:
                            </span>
                            <div className="flex flex-wrap justify-center gap-3">
                                <Magnet>
                                    <a
                                        href="https://www.instagram.com/coepboatclub"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-slate-900 text-white dark:bg-amber-400 dark:text-slate-950 font-semibold text-sm hover:opacity-90 transition shadow-md"
                                    >
                                        <FiInstagram />{" "}
                                        <span>/coepboatclub</span>
                                    </a>
                                </Magnet>
                                <Magnet>
                                    <a
                                        href="https://www.youtube.com/@coepregatta4240"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-slate-900 text-white dark:bg-amber-400 dark:text-slate-950 font-semibold text-sm hover:opacity-90 transition shadow-md"
                                    >
                                        <FiYoutube />{" "}
                                        <span>/coepregatta4240</span>
                                    </a>
                                </Magnet>
                                <Magnet>
                                    <a
                                        href="https://x.com/coepboatclub"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-slate-900 text-white dark:bg-amber-400 dark:text-slate-950 font-semibold text-sm hover:opacity-90 transition shadow-md"
                                    >
                                        <FaXTwitter />{" "}
                                        <span>/coepboatclub</span>
                                    </a>
                                </Magnet>
                            </div>
                        </div>
                    </SpotlightCard>
                </ForgeReveal>
            </section>
        </div>
    );
}
