"use client";

import uniqid from "uniqid";
import { useEffect, useRef, useState } from "react";
import { skills } from "../portfolio";
import CustomSection from "./ui/CustomSection";
import Image from "next/image";

const parseSkill = (s: string) => {
  const parts = s.split("|");
  return {
    name: parts[0]?.trim() ?? s,
    percent: parts[1]?.trim() ?? "",
    logo: parts[2]?.trim() ?? "",
  };
};

const Skills = () => {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [duration, setDuration] = useState<number | null>(null);

  if (!skills.length) return null; // ← dipindah ke sini, setelah hooks

  const items = skills.map(parseSkill);
  const trackItems = [...items, ...items];

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    const totalWidth = el.scrollWidth; // duplicated width
    const singleWidth = totalWidth / 2;

    const pxPerSec = 80; // speed
    const seconds = Math.max(8, singleWidth / pxPerSec);
    setDuration(seconds);
  }, [skills.length]);

  return (
    <CustomSection title="Skills" id="skills" className="py-6">
      <div className="marquee">
        <div
          ref={trackRef}
          className="marquee-track marquee-animate"
          style={duration ? { animationDuration: `${duration}s` } : {}}
        >
          {trackItems.map((skill, idx) => (
            <div
              key={`${skill.name}-${idx}`}
              className="flex items-center gap-3 dark:bg-white/5 border border-[#ffde59] rounded-2xl px-10 py-10 min-w-[220px]">
              {skill.logo ? (
                <div className="w-10 h-10 relative flex-shrink-0">
                  <Image src={skill.logo} alt={skill.name} fill className="object-contain" />
                </div>
              ) : (
                <div className="w-10 h-10 bg-yellow-400 rounded-md flex-shrink-0" />
              )}

              <div className="flex-1 text-left">
                <div className="font-display font-semibold text-sm">{skill.name}</div>
                {skill.percent && <div className="text-xs opacity-80">{skill.percent}</div>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </CustomSection>
  );
};

export default Skills;
