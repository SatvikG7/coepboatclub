"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
    ForgeHeading,
    ForgeStagger,
    ForgeStaggerItem,
    SpotlightCard,
    TiltedCard,
} from "@/components/forge-motion";

// 🏅 Type Definitions
interface Competition {
  name: string;
  participants: number;
  achievements: string;
  media: string[];
}

interface YearwiseCompetitions {
  [year: string]: Competition[];
}

interface SelectedCompetition {
  year: string | null;
  comp: string | null;
}

// ✅ Sports / Games Section Data
const games = [
  { name: "Rowing", image: "/assets/sports/rowing/rowing_1.jpg" },
  { name: "Kayaking", image: "/assets/sports/kayaking/kayaking_1.jpg" },
  { name: "Canoeing", image: "/assets/sports/canoeing/canoeing_1.jpg" },
  { name: "Indoor Rowing", image: "/assets/sports/indoor_rowing/indoor_rowing_1.jpg" },
];

// ✅ Year-wise Competitions Data
const yearwiseCompetitions: YearwiseCompetitions = {
  "2025-26": [
    {
      name: "MIT INDOOR ROWING CHAMPIONSHIP",
      participants: 15,
      achievements: "Women's Four Silver medal",
      media: [
        "/assets/competitions/MIT_0.jpeg",
        "/assets/competitions/MIT_00.jpeg",
        "/assets/competitions/MIT_1.jpeg",
        "/assets/competitions/MIT_2.jpeg",
        "/assets/competitions/MIT_5.jpeg",
        "/assets/competitions/MIT_video0.mp4",
        "/assets/competitions/MIT_3.jpeg",
        "/assets/competitions/MIT_6.jpeg",
        "/assets/competitions/MIT_7.jpeg"
      ],
    },{
      name: "Zest Indoor Rowing",
      participants: 10,
      achievements: "1 gold and 3 silver",
      media: [
        "/assets/competitions/zest_000.jpeg",
        "/assets/competitions/zest_00.jpeg",
        "/assets/competitions/zest_0.jpeg",
        "/assets/competitions/zest_1.jpeg",
        "/assets/competitions/zest_2.jpeg",
        "/assets/competitions/zest_4.jpeg"
      ],
    },
    {
      name: "ARAE, Kolkata",
      participants: 8,
      achievements: "Represented COEP Technological University",
      media: [
        "/assets/competitions/ARAE_26_0.jpeg",
        "/assets/competitions/ARAE_26_00.jpeg",
        "/assets/competitions/ARAE_26_000.jpeg",
        "/assets/competitions/ARAE_26_1.jpeg",
        "/assets/competitions/ARAE_26_2.jpeg",
        "/assets/competitions/ARAE_26_3.jpeg",
        "/assets/competitions/ARAE_26_4.jpeg",
        "/assets/competitions/ARAE_26_5.jpeg",
        "/assets/competitions/ARAE_26_6.jpeg",
        "/assets/competitions/ARAE_26_7.jpeg"
      ],
    },
  ],
  "2024–25": [
    {
      name: "All India University Rowing, Chandigarh Punjab",
      participants: 20,
      achievements:
        "Women's double scull and men's pair selected for Khelo India. Participated in Men's - single scull , double scull, pair and four & Women's - Double scull",
      media: [
        "/assets/competitions/AIU_rowing.jpg",
        "/assets/competitions/AIU_rowing2.jpg",
        "/assets/competitions/AIU_rowing3.jpg",
      ],
    },
    {
      name: "All India University Kayaking and Canoeing, Chandigarh Punjab",
      participants: 20,
      achievements: "Participated in k2 and k4 for 200m and 1000m events",
      media: [
        "/assets/competitions/AIU_kayaking1.jpg",
        "/assets/competitions/AIU_kayaking2.jpg",
        "/assets/competitions/AIU_kayaking3.jpg",
      ],
    },
    {
      name: "National Indoor Rowing Championship at Moga, Punjab",
      participants: 5,
      achievements:
        "6 players from COEP represented Maharashtra Team in Nationals",
      media: [],
    },
    
    {
      
      name: "Canoe Polo National Championship – Indore",
      participants: 15,
      achievements: "COEP team represented Maharashtra Team in Nationals",
      media: ["/assets/competitions/polo.jpg", "/assets/competitions/polo1.jpg"],
    },
    {
      name: "ARAE, Chennai",
      participants: 65,
      achievements: "Represented COEP Technological University",
      media: [],
    },
    {
      name: "MRA State Rowing Championships",
      participants: 20,
      achievements:
        "Gold in Quadruple Scull (M4X), Silver in Double Scull (M2X) and Bronze in Single Scull (M1X)",
      media: [
        "/assets/competitions/MRA_state1.jpg",
        "/assets/competitions/MRA_state2.jpg",
        "/assets/competitions/MRA_state.mp4",
      ],
    },
    {
      name: "MRA Indoor Rowing State Championships",
      participants: 10,
      achievements: "1 Silver and 1 Bronze Medal",
      media: ["/assets/competitions/MRA_indoor_video.mp4"],
    },
    {
      name: "MIT ADT Vishwanathan Sports Meet - Indoor Rowing Competitions",
      participants: 5,
      achievements: "6 Silver medals",
      media: [
        "/assets/competitions/MIT_ADT.jpg",
        "/assets/competitions/MIT_ADT1.jpg",
      ],
    },
  ],
  "2023–24": [
    {
      name: "National Kayaking and Canoeing Championship",
      participants: 15,
      achievements: "K2 selected to represent Maharashtra",
      media: [],
    },
    {
      name: "National Dragon Boat Championship",
      participants: 15,
      achievements: "2 Silver and 4 Bronze medals",
      media: [
        "/assets/competitions/Dragon.jpg",
        "/assets/competitions/dragon1.jpg",
        "/assets/competitions/dragonvideo.mp4",
      ],
    },
  ],
};

// 🎯 Reusable component for showing full competition details
const CompetitionDetails: React.FC<{ comp: Competition }> = ({ comp }) => (
  <motion.div
    initial={{ opacity: 0, y: -10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    className="mt-6 p-6 bg-amber-500/5 dark:bg-slate-900/70 border border-amber-900/15 dark:border-amber-500/20 rounded-2xl shadow-inner w-full"
  >
    <p className="text-slate-700 dark:text-slate-300 mb-2">
      <span className="font-semibold text-amber-700 dark:text-amber-400">Participants:</span>{" "}
      {comp.participants}
    </p>
    <p className="text-slate-700 dark:text-slate-300 mb-4">
      <span className="font-semibold text-amber-700 dark:text-amber-400">Achievements:</span>{" "}
      {comp.achievements}
    </p>
    <div className="flex flex-wrap justify-center">
      {comp.media.length > 0 ? (
        comp.media.map((file, i) =>
          file.endsWith(".mp4") ? (
            <video
              key={i}
              src={file}
              controls
              className="m-2 rounded-xl w-[400px] h-[250px] hover:scale-105 transition-transform"
            />
          ) : (
            <img
              key={i}
              src={file}
              alt={`${comp.name}-${i}`}
              className="m-2 rounded-xl object-cover w-[400px] h-[250px] hover:scale-105 transition-transform"
            />
          )
        )
      ) : (
        <p className="text-gray-500 italic"></p>
      )}
    </div>
  </motion.div>
);

// 🏆 Main Sports Component
export default function Sports() {
  const [selected, setSelected] = useState<SelectedCompetition>({
    year: null,
    comp: null,
  });

  const toggleCompetition = (year: string, compName: string) => {
    if (selected.year === year && selected.comp === compName) {
      setSelected({ year: null, comp: null });
    } else {
      setSelected({ year, comp: compName });
    }
  };

  return (
    <div className="w-full min-h-screen py-14 px-4">
      <div className="max-w-7xl mx-auto">
        <ForgeHeading
          title="COEP Boat Club Sports & Competitions"
          subtitle="Disciplines & Championships"
        />

        {/* SPORTS SECTION */}
        <ForgeStagger className="flex flex-row flex-wrap items-center justify-center gap-6 mb-20 mt-4">
          {games.map((game, index) => (
            <ForgeStaggerItem key={index}>
              <TiltedCard maxTilt={7}>
                <a href={`sports/${game.name.toLowerCase().replace(/\s+/g, "-")}`}>
                  <SpotlightCard className="p-2.5 group">
                    <div className="relative overflow-hidden rounded-xl">
                      <img
                        src={game.image}
                        alt={game.name}
                        className="object-cover w-72 sm:w-80 h-60 transition-transform duration-500 group-hover:scale-110 rounded-xl"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                      <div className="absolute bottom-0 left-0 right-0 p-4 font-serif text-xl font-bold text-white flex items-center justify-between">
                        <span>{game.name}</span>
                        <span className="text-xs uppercase tracking-widest text-amber-300">
                          Explore →
                        </span>
                      </div>
                    </div>
                  </SpotlightCard>
                </a>
              </TiltedCard>
            </ForgeStaggerItem>
          ))}
        </ForgeStagger>

        {/* DIVIDER */}
        <div className="h-[2px] mx-auto my-12 rounded-full w-2/3 bg-gradient-to-r from-transparent via-amber-500/60 to-transparent" />

        {/* YEAR-WISE COMPETITIONS SECTION */}
        <section className="w-full px-2 md:px-6">
          <ForgeHeading
            title="Year-wise Competitions & Achievements"
            subtitle="Legacy of Victory"
          />

          <div className="relative w-full max-w-6xl mx-auto">
            {/* Timeline Line */}
            <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-[2px] bg-gradient-to-b from-amber-500 via-amber-400/50 to-transparent h-full rounded-full" />

            {Object.entries(yearwiseCompetitions).map(([year, comps], yIndex) => (
              <div key={year} className="relative mb-16">
                {/* YEAR LABEL */}
                <div className="flex items-center justify-center mb-8">
                  <div className="bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 px-7 py-2 rounded-full text-xl font-serif font-bold shadow-lg shadow-amber-500/20 z-10">
                    {year}
                  </div>
                </div>

                {/* COMPETITIONS CARDS */}
                <div
                  className={`flex flex-col ${
                    yIndex % 2 === 0 ? "md:items-start" : "md:items-end"
                  } gap-6`}
                >
                  {comps.map((comp, i) => {
                    const isOpen =
                      selected.year === year && selected.comp === comp.name;
                    return (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 24 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.15 }}
                        transition={{ duration: 0.45 }}
                        className={isOpen ? "w-full" : "w-full md:w-2/3"}
                      >
                        <SpotlightCard className="p-6 cursor-pointer">
                          <div onClick={() => toggleCompetition(year, comp.name)}>
                            <h3 className="font-serif text-xl font-bold text-slate-900 dark:text-white text-center">
                              {comp.name}
                            </h3>

                            <p className="text-amber-700 dark:text-amber-400 text-sm font-medium text-center mt-1.5">
                              {comp.achievements}
                            </p>

                            <AnimatePresence>
                              {isOpen && <CompetitionDetails comp={comp} />}
                            </AnimatePresence>
                          </div>
                        </SpotlightCard>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
