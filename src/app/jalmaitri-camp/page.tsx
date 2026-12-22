"use client";

import Image from "next/image";
import { motion } from "motion/react";
import {
    CountUp,
    FORGE_EASE,
    ForgeHeading,
    ForgeReveal,
    ForgeStagger,
    ForgeStaggerItem,
    SpotlightCard,
} from "@/components/forge-motion";

export default function JalmaitriCamp() {
    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 space-y-10">
            <ForgeHeading
                title="Jalmaitri Camp 26"
                subtitle="Panshet Dam • Adventure & Camaraderie"
            />

            {/* Animated Quick Stats */}
            <ForgeStagger className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                    { label: "Participants", value: 180, suffix: "+" },
                    { label: "Teams / Groups", value: 15, suffix: "" },
                    { label: "Members / Group", value: 12, suffix: "" },
                    { label: "Camp Duration", value: 2, suffix: " Days" },
                ].map((stat) => (
                    <ForgeStaggerItem key={stat.label}>
                        <SpotlightCard className="p-6 text-center">
                            <p className="font-serif text-3xl md:text-4xl font-bold text-amber-700 dark:text-amber-400">
                                <CountUp
                                    target={stat.value}
                                    suffix={stat.suffix}
                                />
                            </p>
                            <p className="mt-1.5 text-xs uppercase tracking-widest text-slate-600 dark:text-slate-400">
                                {stat.label}
                            </p>
                        </SpotlightCard>
                    </ForgeStaggerItem>
                ))}
            </ForgeStagger>

            {/* Introduction */}
            <ForgeReveal>
                <SpotlightCard className="p-6 md:p-10">
                    <h2 className="font-serif text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mb-5">
                        Introduction
                    </h2>
                    <div className="flex flex-col md:flex-row gap-8 items-center">
                        <p className="text-justify text-slate-700 dark:text-slate-300 leading-relaxed basis-2/3">
                            Jalmaitri 26, a two-day, one-night event held on the
                            5th and 6th, was organized by the COEP Boat Club at
                            the scenic Panshet Dam. The primary objective of the
                            camp was to offer participants a blend of adventure,
                            team-building activities, and a chance to immerse
                            themselves in nature. The event saw the enthusiastic
                            participation of 180 individuals, who were
                            systematically divided into 15 groups, each
                            consisting of 12 members. This grouping facilitated
                            better coordination and encouraged teamwork
                            throughout the camp. A variety of activities were
                            planned to keep the participants engaged and ensure
                            an unforgettable experience. Water-based adventures
                            like kayaking allowed them to test their endurance
                            and coordination, while fun games brought an element
                            of entertainment and camaraderie. The bonfire
                            session created a warm and lively atmosphere,
                            fostering bonding among participants. Additionally,
                            a visit to the nearby power plant provided an
                            educational aspect to the trip, offering insights
                            into energy generation. Traditional and
                            recreational sports such as cricket, badminton, and
                            football kept the spirit of competition alive. To
                            add to the excitement, kite flying was also
                            included, giving participants a nostalgic and joyful
                            experience. The combination of these activities
                            ensured that everyone, regardless of their
                            interests, found something enjoyable to participate
                            in, making the camp a well-rounded and memorable
                            adventure.
                        </p>
                        <motion.div
                            whileHover={{ scale: 1.03 }}
                            transition={{ duration: 0.4, ease: FORGE_EASE }}
                            className="basis-1/3 overflow-hidden rounded-2xl shadow-lg border border-amber-500/20"
                        >
                            <Image
                                loading="lazy"
                                className="rounded-2xl w-full h-auto object-cover"
                                width={500}
                                height={300}
                                src="/assets/jalmaitri_camp/jalmaitri_26_1.jpeg"
                                alt="jalmaitri_camp_7"
                            />
                        </motion.div>
                    </div>
                </SpotlightCard>
            </ForgeReveal>

            {/* Day 1 */}
            <ForgeReveal>
                <SpotlightCard className="p-6 md:p-10 space-y-6">
                    <h2 className="font-serif text-2xl md:text-3xl font-bold text-slate-900 dark:text-white">
                        Day 1 (21st of February)
                    </h2>
                    <div className="flex flex-col md:flex-row-reverse gap-8 items-center">
                        <p className="text-justify text-slate-700 dark:text-slate-300 leading-relaxed basis-2/3">
                            On 5th morning all groups left for the location in 4
                            buses which were provided for transportation. The
                            event was conducted in batches to ensure smooth
                            coordination Batch-1 having Groups 1-8 which was
                            departed at 6:30 AM and Batch 2 having Groups 9-15
                            which was departed at 9:00 AM.
                            <br />
                            <br />
                            Upon arrival at Panshet all halted at ADVENTURE
                            MAVAL a wonderful resort in panshet having beautiful
                            lake- view, had a delicious breakfast. Rooms were
                            allotted and all participants were divided into
                            smaller groups for kayaking sessions. Every group
                            were assigned with coordinators. The kayaking
                            schedule was well-structured, with Batch 1 groups
                            starting from 9:00 AM and concluding by 1:00 PM,
                            ensuring a smooth transition between activities.
                            Similarly, Batch 2 groups had their kayaking slots
                            from 12:30 PM to 4:00 PM, allowing all participants
                            to engage in this exciting experience without
                            delays. Lunch was scheduled from 12:00 to 2:00 PM.
                            Post-lunch the other groups were taking to the site
                            of kayaking session where each session lasted for 30
                            minutes, with six participants kayaking at a time
                            for 15 minutes in the K4 kayaks of Boat Club.
                        </p>
                        <motion.div
                            whileHover={{ scale: 1.03 }}
                            transition={{ duration: 0.4, ease: FORGE_EASE }}
                            className="basis-1/3 overflow-hidden rounded-2xl shadow-lg border border-amber-500/20"
                        >
                            <Image
                                loading="lazy"
                                className="rounded-2xl w-full h-auto object-cover"
                                width={500}
                                height={360}
                                src="/assets/jalmaitri_camp/jalmaitri_26_2.jpeg"
                                alt="jalmaitri_camp_8"
                            />
                        </motion.div>
                    </div>

                    <p className="text-justify text-slate-700 dark:text-slate-300 leading-relaxed">
                        The KB team and committee members worked hard and made
                        the event more adventurous and encouraged participants.
                        The structured schedule allowed everyone to experience
                        this thrilling water sport under expert supervision
                        provided with speed boats.
                    </p>

                    <div className="flex justify-center">
                        <motion.div
                            whileHover={{ scale: 1.02 }}
                            transition={{ duration: 0.4, ease: FORGE_EASE }}
                            className="overflow-hidden rounded-2xl shadow-lg border border-amber-500/20"
                        >
                            <Image
                                loading="lazy"
                                className="rounded-2xl"
                                width={600}
                                height={450}
                                src="/assets/jalmaitri_camp/jalmaitri_26_3.jpeg"
                                alt="jalmaitri_camp_9"
                            />
                        </motion.div>
                    </div>

                    <p className="text-justify text-slate-700 dark:text-slate-300 leading-relaxed">
                        Other teams were enjoying various sports activities like
                        flying Kites in the open sky to playing different spots
                        like cricket , badminton and football, also Musical
                        chair and Indoor rowing were part of activities. The
                        sessions ran from 2:30 PM to 8:00 PM, with groups
                        rotating every 45 minutes, allowing each group to
                        participate in all games. The games not only encouraged
                        friendly competition but also strengthened bonds among
                        the participants.
                    </p>

                    <div className="flex flex-col md:flex-row gap-6 justify-evenly items-center">
                        <motion.div
                            whileHover={{ scale: 1.02 }}
                            transition={{ duration: 0.4, ease: FORGE_EASE }}
                            className="overflow-hidden rounded-2xl shadow-lg border border-amber-500/20"
                        >
                            <Image
                                loading="lazy"
                                className="rounded-2xl"
                                width={600}
                                height={300}
                                src="/assets/jalmaitri_camp/jalmaitri_26_4.jpeg"
                                alt="jalmaitri_camp_10"
                            />
                        </motion.div>
                        <motion.div
                            whileHover={{ scale: 1.02 }}
                            transition={{ duration: 0.4, ease: FORGE_EASE }}
                            className="overflow-hidden rounded-2xl shadow-lg border border-amber-500/20"
                        >
                            <Image
                                loading="lazy"
                                className="rounded-2xl"
                                width={400}
                                height={300}
                                src="/assets/jalmaitri_camp/jalmaitri_26_5.jpeg"
                                alt="jalmaitri_camp_11"
                            />
                        </motion.div>
                    </div>

                    <p className="text-justify text-slate-700 dark:text-slate-300 leading-relaxed">
                        Dinner was served soon between 8:00 - 9:30 PM As the sun
                        set, the participants gathered for a lively campfire
                        session which was between 9:30 till 11:00 PM . The
                        evening featured music, dance, and storytelling,
                        creating an atmosphere of camaraderie and relaxation.
                        This session provided an excellent opportunity for
                        participants to unwind after an eventful day.
                    </p>

                    <div className="flex justify-center">
                        <motion.div
                            whileHover={{ scale: 1.02 }}
                            transition={{ duration: 0.4, ease: FORGE_EASE }}
                            className="overflow-hidden rounded-2xl shadow-lg border border-amber-500/20"
                        >
                            <Image
                                loading="lazy"
                                className="rounded-2xl"
                                width={600}
                                height={450}
                                src="/assets/jalmaitri_camp/bornfire.jpeg"
                                alt="jalmaitri_camp_12"
                            />
                        </motion.div>
                    </div>
                </SpotlightCard>
            </ForgeReveal>

            {/* Day 2 */}
            <ForgeReveal>
                <SpotlightCard className="p-6 md:p-10 space-y-4">
                    <h2 className="font-serif text-2xl md:text-3xl font-bold text-slate-900 dark:text-white">
                        Day 2 (22nd of February)
                    </h2>
                    <p className="text-justify text-slate-700 dark:text-slate-300 leading-relaxed">
                        The second day began with a beautiful view of Sunrise,
                        refreshing morning routine, allowing participants to
                        relax &amp; Freshen Up from 6:30 - 7:00 AM , followed by
                        Breakfast 7:00 - 7:30 AM and then a Committee Kayaking
                        session from 7:30 - 8:30 AM. The remaining groups had
                        their outings thereafter followed by lunch from 12:30 -
                        2:00 PM. After their lunch a small thanksgiving and
                        appreciation session was conducted for all faculties and
                        owner of the resort for proving such wonderful
                        facilities. Batch 2 Lunch was scheduled then from 2:30 -
                        3:30 PM. After lunch all Groups packed up and departed
                        at 4:30 PM.
                        <br />
                        <br />
                        The KB team and committee members worked hard and made
                        the event more adventurous and encouraged participants.
                        The structured schedule allowed everyone to experience
                        this thrilling water sport under expert supervision
                        provided with speed boats.
                    </p>
                </SpotlightCard>
            </ForgeReveal>

            {/* Conclusion */}
            <ForgeReveal>
                <SpotlightCard className="p-6 md:p-10 border-amber-500/35">
                    <h2 className="font-serif text-2xl md:text-3xl font-bold text-amber-700 dark:text-amber-400 mb-4">
                        Conclusion
                    </h2>
                    <p className="text-justify text-slate-700 dark:text-slate-300 leading-relaxed">
                        The Jalmaitri Camp was a well-structured and engaging
                        experience for all participants. The combination of
                        adventure, teamwork, and recreational activities
                        contributed to a memorable and enriching outing. The
                        event was executed smoothly, ensuring the enjoyment and
                        safety of all participants. The event not only fostered
                        physical endurance and mental agility but also
                        encouraged collaboration and bonding among the
                        participants. Overall, Jalmaitri 25 was a grand success,
                        leaving participants with lasting memories and valuable
                        experiences.
                    </p>
                    <p className="flex flex-row justify-end mt-6 text-right">
                        <span className="text-lg font-bold text-slate-900 dark:text-white md:text-xl">
                            - Yuvraj Fulsoundar,
                        </span>
                        &nbsp;
                        <span className="text-lg font-bold text-amber-700 dark:text-amber-400 md:text-xl">
                            Regatta Secretary
                        </span>
                    </p>
                </SpotlightCard>
            </ForgeReveal>
        </div>
    );
}
