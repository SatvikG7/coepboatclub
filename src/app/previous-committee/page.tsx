/* eslint-disable @next/next/no-img-element */
"use client";
import { motion } from "motion/react";
import { FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";
import { IoMail } from "react-icons/io5";
import {
    ForgeHeading,
    ForgeStagger,
    ForgeStaggerItem,
    SpotlightCard,
    TiltedCard,
} from "@/components/forge-motion";

const Faculty = [
    {
        name: "Dr. Sunil Bhirud",
        post: "President",
        img_path: "bhirud_sir.jpg",
        mail: "vc.coeptech@coeptech.ac.in",
    },
    {
        name: "Dr. M. P. Khond",
        post: "Director, BOSD",
        img_path: "director_bosd.jpg",
        mail: "mpk.mech@coeptech.ac.in",
    },
    {
        name: "Dr. V. K. Haribhakta",
        post: "Vice-President",
        img_path: "vice_president.png",
        mail: "vkh.mech@coeptech.ac.in",
    },

    {
        name: "Dr. S. M. Nawghare",
        post: "Regatta Incharge",
        img_path: "regatta_incharge.png",
        mail: "smn.civil@coeptech.ac.in",
    },
    {
        name: "Dr. S. S. Kumbhar",
        post: "Faculty Advisor",
        img_path: "faculty_advisor_1.png",
        mail: "ssk.comp@coeptech.ac.in",
    },
    {
        name: "Dr. J. Dadge",
        post: "Faculty Advisor",
        img_path: "dadge_sir.jpeg",
        mail: "jwt.physics@coeptech.ac.in",
    },
    {
        name: "Dr. P. S. Shinde",
        post: "Faculty Advisor",
        img_path: "faculty_advisor_3.png",
        mail: "pss.mech@coeptech.ac.in",
    },
    {
        name: "Dr. B. U. Sonawane",
        post: "Faculty Advisor",
        img_path: "faculty_advisor_4.png",
        mail: "bus.prod@coeptech.ac.in",
    },
    {
        name: "Dr. A. N. Deshpande",
        post: "Faculty Advisor",
        img_path: "faculty_advisor_5.png",
        mail: "and.gymkhana@coeptech.ac.in",
    },
];

const BMC = [
    {
        name: "Darshan Bhagwat",
        post: "General Secretary and Auditor",
        mail: "bhagwatdm22.mech@coeptech.ac.in",
        img_path: "auditor.png",
        linkedin: "https://www.linkedin.com/in/darshan-bhagwat-70a18525b?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
        instagram: "https://www.instagram.com/bhagwat.darshan.11?igsh=MXYxaTFrenpmcHJocA==",
    },
    {
        name: "Yuvraj Fulsoundar",
        post: "Regatta Secretary",
        mail: "fulsoundaryp23.elec@coeptech.ac.in",
        img_path: "regatta_secretary.jpg",
    },

    {
        name: "Shreyas Patil",
        post: "kayaking and Canoeing Secretary",
        mail: "patilss22.civil@coeptech.ac.in",
        img_path: "ty_kr copy.jpg",
        linkedin: "https://www.linkedin.com/in/shreyas-patil-37a18425b?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
        instagram: "https://www.instagram.com/shreyaspatil1277?igsh=YjhwZzJ1amxjdm8=",
    },
    {
        name: "Smruti Pachpute",
        post: "Punt Formation Secretary",
        mail: "pachputesj22.comp@coeptech.ac.in",
        img_path: "punt_formation_secretary.jpg",
        linkedin: "https://www.linkedin.com/in/smruti-pachpute-45006b258/?originalSubdomain=in",
    },
    {
        name: "Rajnandan Patil",
        post: "Rowing Secretary",
        mail: "patilrs22.civil@coeptech.ac.in",
        img_path: "rowing_sec.jpg",
        linkedin: "https://www.linkedin.com/in/rajnandan-patil-4a48a1277?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
        instagram: "https://www.instagram.com/patilrajnandan_2133?igsh=MWFkdXM2ZGNvajB3ZA==",
    },
    {
        name: "Sarthak Vikhe",
        post: "Jalmaitri Secretary ",
        mail: "vikhesd22.mech@coeptech.ac.in",
        img_path: "Jalmaitri_sec.jpeg",
        linkedin: "https://www.linkedin.com/in/sarthak-vikhe-5b006b26b?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
        instagram: "https://www.instagram.com/sarthak_vikhe_patil?igsh=aWJ2eDJyaGFtY3Uz",
    },
    {
        name: "Prathmesh Lasankar",
        post: "Telematches Secretary",
        mail: "prathmeshpl23.rai@coeptech.ac.in",
        img_path: "telematches_sec.png",
        linkedin: "https://www.linkedin.com/in/prathmesh-lasankar-035056376",
        instagram: "https://www.instagram.com/crankymystic11854",
    },
    {
        name: "Prem Dupargude",
        post: "T.Y kayaking Representative",
        mail: "dupargudepb23.meta@coeptech.ac.in",
        img_path: "ty_kr.jpg",
        linkedin: "https://www.linkedin.com/in/prem-dupargude-691223339?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
        instagram: "https://www.instagram.com/prem_b_l_14?igsh=a212cjV5MTJwaTdw",
    },
    {
        name: "Snehal Yengandul",
        post: "T.Y Rowing Representative",
        mail: "yengandulsv23.mech@coeptech.ac.in ",
        img_path: "sy_rr.jpg",
        linkedin: "https://www.linkedin.com/in/snehal-yengandul-83ba1b283?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
        instagram: "https://www.instagram.com/_snehal.04_",
    },
    {
        name: "Payal Kotkar",
        post: "Web Development Head",
        mail: "kotkarpr23.comp@coeptech.ac.in",
        img_path: "web_dev.jpeg",
        linkedin: "https://www.linkedin.com/in/payalkotkar",
        instagram: "https://www.instagram.com/_payalk28_/",
        github: "https://github.com/Payalcoep",
    },
    {
        name: "Darshan Laddha",
        post: "Design and media Head",
        mail: "laddhads23.mfg@coeptech.ac.in",
        img_path: "design_head.jpeg",
        linkedin: "https://www.linkedin.com/in/darshan-laddha-071a10319?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
        instagram: "https://www.instagram.com/darshanladdha745?igsh=MXV3cnEwZmh0dDE4bw==",
    },
    {
        name: "Mansi Gavande",
        post: "S.Y. Ladies Representative",
        mail: "sandipgm24.rai@coeptech.ac.in",
        img_path: "sy_lr.jpeg",
        linkedin: "https://www.linkedin.com/in/mansi-gavande-641585324",
        instagram: "https://www.instagram.com/mansi_gavande_369",
    },
    {
        name: "Neha Bhagwat",
        post: "S.Y. Rowing Representative",
        mail: "bhagwatns24.elec@coeptech.ac.in",
        img_path: "sy_rr2.jpg",
        linkedin: "https://www.linkedin.com/in/neha-bhagwat-46b176375?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app",
        instagram: "https://www.instagram.com/_nehabhagwat?igsh=MWgwY3NhMnlndDNzNg%3D%3D&utm_source=qr",
    },
    {
        name: "Abhiram Pise ",
        post: "S.Y. KB Representative",
        mail: "piseas24.plan@coeptech.ac.in",
        img_path: "sy_kb_repre.jpg",
        linkedin: "https://www.linkedin.com/in/abhiram-pise-0449b7274?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
        instagram: "https://www.instagram.com/abhiram_.1705?igsh=MzFyanMyNzlkYTA=",
    },
];

export default function Committee() {
    return (
        <div className="min-h-screen py-14 px-4 sm:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col items-center justify-center py-4">
                    <ForgeHeading
                        title="Faculty Advisors for BMC"
                        subtitle="2025-26 Archive"
                    />
                    <ForgeStagger className="flex flex-row flex-wrap gap-6 justify-center">
                        {Faculty.map((F, i) => (
                            <ForgeStaggerItem key={i}>
                                <TiltedCard maxTilt={6}>
                                    <SpotlightCard className="group flex flex-col items-center gap-2 pb-5 w-72">
                                        <div className="w-72 h-72 overflow-hidden">
                                            <img
                                                loading="lazy"
                                                className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
                                                src={
                                                    "/assets/previous-committee/" +
                                                    F.img_path
                                                }
                                                alt={F.name}
                                            />
                                        </div>
                                        <p className="font-serif text-xl font-bold text-slate-900 dark:text-white mt-2 text-center px-3">
                                            {F.name}
                                        </p>
                                        <p className="text-xs font-semibold uppercase tracking-widest text-amber-700 dark:text-amber-400 text-center px-3">
                                            {F.post}
                                        </p>
                                        <p className="text-slate-600 dark:text-slate-400 text-xs text-center px-3 break-all">
                                            {F.mail}
                                        </p>
                                    </SpotlightCard>
                                </TiltedCard>
                            </ForgeStaggerItem>
                        ))}
                    </ForgeStagger>
                </div>

                <div className="flex flex-col items-center justify-center py-14">
                    <ForgeHeading
                        title="Boat Club Managing Committee (BMC) 2025-26"
                        subtitle="Past Leadership"
                    />
                    <ForgeStagger className="flex flex-row flex-wrap gap-6 justify-center">
                        {BMC.map((F, i) => (
                            <ForgeStaggerItem key={i}>
                                <TiltedCard maxTilt={6}>
                                    <SpotlightCard className="group flex flex-col items-center gap-2 pb-5 w-72">
                                        <div className="w-72 h-72 overflow-hidden">
                                            <img
                                                loading="lazy"
                                                className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
                                                src={
                                                    "/assets/previous-committee/" +
                                                    F.img_path
                                                }
                                                alt={F.name}
                                            />
                                        </div>
                                        <p className="font-serif text-xl font-bold text-slate-900 dark:text-white mt-2 text-center px-3">
                                            {F.name}
                                        </p>
                                        <p className="text-xs font-semibold uppercase tracking-widest text-amber-700 dark:text-amber-400 text-center px-3">
                                            {F.post}
                                        </p>
                                        <div className="flex flex-row justify-center gap-3 mt-1">
                                            {F.linkedin && (
                                                <motion.a
                                                    whileHover={{ scale: 1.2, y: -2 }}
                                                    href={F.linkedin}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                >
                                                    <FaLinkedin className="text-xl text-blue-600 dark:text-blue-400" />
                                                </motion.a>
                                            )}
                                            {F.instagram && (
                                                <motion.a
                                                    whileHover={{ scale: 1.2, y: -2 }}
                                                    href={F.instagram}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                >
                                                    <FaInstagram className="text-xl text-rose-600 dark:text-rose-400" />
                                                </motion.a>
                                            )}
                                            {F.mail && (
                                                <motion.a
                                                    whileHover={{ scale: 1.2, y: -2 }}
                                                    href={"mailto:" + F.mail}
                                                >
                                                    <IoMail className="text-xl text-amber-700 dark:text-amber-400" />
                                                </motion.a>
                                            )}
                                            {F.github && (
                                                <motion.a
                                                    whileHover={{ scale: 1.2, y: -2 }}
                                                    href={F.github}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                >
                                                    <FaGithub className="text-xl text-slate-900 dark:text-white" />
                                                </motion.a>
                                            )}
                                        </div>
                                    </SpotlightCard>
                                </TiltedCard>
                            </ForgeStaggerItem>
                        ))}
                    </ForgeStagger>
                </div>
            </div>
        </div>
    );
}
