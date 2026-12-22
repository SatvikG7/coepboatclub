/* eslint-disable @next/next/no-img-element */
"use client";
import { motion } from "motion/react";
import { FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";
import { IoMail } from "react-icons/io5";
import {
    ForgeHeading,
    ForgeStagger,
    ForgeStaggerItem,
    Magnet,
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
        name: "Dr. V. K. Haribhakta",
        post: "Vice-President",
        img_path: "vice_president.png",
        mail: "vkh.mech@coeptech.ac.in",
    },
    {
        name: "Dr. M. P. Khond",
        post: "Director, BOSD",
        img_path: "director_bosd.jpg",
        mail: "mpk.mech@coeptech.ac.in",
    },
    {
        name: "Dr. M. R. Shindikar",
        post: "Assistant Director, BOSD",
        img_path: "assistant_director.jpeg",
        mail: "hod.appsci@coeptech.ac.in",
    },

    {
        name: "Dr. S. S. Kumbhar",
        post: "Regatta Incharge",
        img_path: "regatta_incharge.png",
        mail: "ssk.comp@coeptech.ac.in",
    },
    {
        name: "Dr. B. U. Sonawane",
        post: "Faculty Advisor",
        img_path: "faculty_advisor_4.png",
        mail: "bus.prod@coeptech.ac.in",
    },
    {
        name: "Dr. Avinash Khandizod",
        post: "Faculty Advisor",
        img_path: "faculty_advisor_1.jpg",
        mail: "ank.appsci@coeptech.ac.in",
    },
    {
        name: "Dr. M. U. Khobragade",
        post: "Faculty Advisor",
        img_path: "faculty_advisor_2.png",
        mail: "muk.mech@coeptech.ac.in",
    },
    {
        name: "Mr. M. B. Bhore",
        post: "Faculty Advisor",
        img_path: "faculty_advisor_3.png",
        mail: "mbb.mech@coeptech.ac.in",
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
        name: "Snehal Yengandul ",
        post: "General Secretary",
        mail: "yengandulsv23.mech@coeptech.ac.in",
        img_path: "GS.jpg",
        linkedin: "https://www.linkedin.com/in/darshan-bhagwat-70a18525b?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
        instagram: "https://www.instagram.com/_snehal.04_?cplk=NHd6eTk0dDZqOTRz",
    },
    {
        name: "Sanket Khedkar ",
        post: "Regatta Secretary",
        mail: "sanketkhedkar9767@gmail.com",
        img_path: "regatta_secretary.jpg",
        linkedin:"https://www.linkedin.com/in/sanket-khedkar-55b156325?utm_source=share_via&utm_content=profile&utm_medium=member_android",
        instagram:"https://www.instagram.com/_khedkarsanket_?rpxt=MWNlZ2RlazQ0NG9tZA=="
    },

    {
        name: "Krushna Bankar",
        post: "Auditor",
        mail: "bankarkl23.comp@coeptech.ac.in",
        img_path: "auditor.jpg",
        linkedin: "https://www.linkedin.com/in/krushna-bankar-893a57281?utm_source=share_via&utm_content=profile&utm_medium=member_android",
        
    },

    {
        name: "Prem Dupargude",
        post: "kayaking and Canoeing Secretary",
        mail: "dupargudepb23.meta@coeptech.ac.in",
        img_path: "ks.jpeg",
        linkedin: "https://www.linkedin.com/in/prem-dupargude-691223339?utm_source=share_via&utm_content=profile&utm_medium=member_android",
        instagram: "https://www.instagram.com/prem_b_l_14?exln=a212cjV5MTJwaTdw",
    },
    {
        name: "Kaustubh Athanikar",
        post: "Punting Secretary",
        mail: "athanikarks23.rai@coeptech.ac.in",
        img_path: "punting_secretary.jpg",
        
    },
    {
        name: "Tejas Pawar ",
        post: "Rowing Secretary",
        mail: "tejasvp23.meta@coeptech.ac.in",
        img_path: "rowing_secretary.jpg",
    },
    // {
    //     name: "Sarthak Vikhe",
    //     post: "Jalmaitri Secretary ",
    //     mail: "vikhesd22.mech@coeptech.ac.in",
    //     img_path: "Jalmaitri_sec.jpeg",
    //     linkedin: "https://www.linkedin.com/in/sarthak-vikhe-5b006b26b?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
    //     instagram: "https://www.instagram.com/sarthak_vikhe_patil?igsh=aWJ2eDJyaGFtY3Uz",
    // },
    {
        name: "Adarsh Choudhury",
        post: "Telematches Secretary",
        mail: "adarshc24.plan@coeptech.ac.in",
        img_path: "telematches_sec.png",
        linkedin: "https://www.linkedin.com/in/adarsh-choudhury7?utm_source=share_via&utm_content=profile&utm_medium=member_android",
        instagram: "https://www.instagram.com/adarssshhhh._?cplk=MTc3Zmd2eHpsZ3V5dA==",
    },
    {
        name: "Mrunal More ",
        post: "Mashal Dance Secretary",
        mail: "morems24.meta@coeptech.ac.in",
        img_path: "md_sec.jpg",
        instagram: "https://www.instagram.com/mrunal_more17",
    },
    {
        name: "Kedar Todewale",
        post: "T.Y kayaking Representative",
        mail: "Devdatttk24.meta@coeptech.ac.in",
        img_path: "ty_kr.jpg",
        linkedin: "https://www.linkedin.com/in/kedar-todewale-1539ba314?utm_source=share_via&utm_content=profile&utm_medium=member_android",
        instagram: "https://www.instagram.com/kedar_todewale?dlrf=MTVjdzltbnE4bWNrdw==",
    },
    {
        name: "Neha Bhagwat",
        post: "T.Y. Rowing Representative",
        mail: "bhagwatns24.elec@coeptech.ac.in",
        img_path: "ty_rr.jpg",
        linkedin: "https://www.linkedin.com/in/neha-bhagwat-46b176375?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app",
        instagram: "https://www.instagram.com/_nehabhagwat?igsh=MWgwY3NhMnlndDNzNg%3D%3D&utm_source=qr",
    },
    {
        name: "Kartikey Dhale",
        post: "Web Development Head",
        mail: "dhaleka25.comp@coeptech.ac.in",
        img_path: "web.png",
        linkedin: "https://www.linkedin.com/in/kartikey-dhale18",
        instagram: "https://www.instagram.com/Kartikey_dhale",
        github: "https://github.com/kartikeydhale18",
    },
    {
        name: "Aastha Bhagat",
        post: "Design and media Head",
        mail: "bhagataa24.extc@coeptech.ac.in",
        img_path: "design_head.jpg",
        linkedin: "https://www.linkedin.com/in/aastha-bhagat-887240344?utm_source=share_via&utm_content=profile&utm_medium=member_android",
        instagram: "https://www.instagram.com/ash_thetic5?psln=MXFyYTgwNnRta2JtZQ==",
    },
    {
        name: "Mitalee Surwase",
        post: "S.Y. Ladies Representative",
        mail: "surwasemd25.plan@coeptech.ac.in",
        img_path: "sy_lr.PNG",
        instagram: "https://www.instagram.com/mitalee_surwase?cplk=MTMxZ3R1bXg1Nmhucw==",
    },
    {
        name: "Harsh Kolhe",
        post: "S.Y. Rowing Representative",
        mail: "kolhehl25.plan@coeptech.ac.in",
        img_path: "sy_rr.jpg",
        instagram: "https://www.instagram.com/harshkolhef1?vrfl=MTFteXNubnpmcThudw==",
    },
    {
        name: "Mayur Pattanshetti ",
        post: "S.Y. Kayaking Representative",
        mail: "pattanshettims25.civil@coeptech.ac.in",
        img_path: "sy_kr.jpg",
        linkedin: "https://www.linkedin.com/in/mayur-pattanshetti-b81522436?utm_source=share_via&utm_content=profile&utm_medium=member_android",
        instagram: "https://www.instagram.com/mayur_15827?dlrf=djdzdHR6bWR2NXMx",
    },
];

export default function Committee() {
    return (
        <div className="min-h-screen py-14 px-4 sm:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col items-center justify-center py-4">
                    <ForgeHeading
                        title="Faculty Advisors for BMC"
                        subtitle="Guidance & Mentorship"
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
                                                    "/assets/committee/" +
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
                        title="Boat Club Managing Committee (BMC) 2026-27"
                        subtitle="Student Leadership"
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
                                                    "/assets/committee/" +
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
                                        <div className="flex flex-row gap-3 mt-1">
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

                <div className="flex justify-center pb-6">
                    <Magnet>
                        <a
                            href="/previous-committee"
                            className="inline-block px-7 py-3 font-semibold text-slate-950 bg-gradient-to-r from-amber-400 to-orange-500 rounded-full shadow-lg shadow-amber-500/20 hover:brightness-110 transition"
                        >
                            Previous Committee (2025-26)
                        </a>
                    </Magnet>
                </div>
            </div>
        </div>
    );
}
