import uniqid from "uniqid";
import { skills } from "../portfolio";
import CustomSection from "./ui/CustomSection";
import Image from "next/image";

// Skill string format supported:
// - "Name" (simple)
// - "Name|80%|/logos/logo.png" (with percentage and logo path)

const parseSkill = (s: string) => {
 const parts = s.split("|");
 return {
  name: parts[0]?.trim() ?? s,
  percent: parts[1]?.trim() ?? "",
  logo: parts[2]?.trim() ?? "",
 };
};

const Skills = () => {
 if (!skills.length) return null;

 // duplicate list for seamless loop
 const items = skills.map(parseSkill);
 const track = [...items, ...items];

 return (
  <CustomSection title="Skills" id="skills" className="py-6">
   <div className="marquee">
    <div
     className="marquee-track marquee-animate"
     style={{ animationDuration: `${Math.max(20, items.length * 4)}s` }}
    >
     {track.map((skill) => (
      <div
       key={uniqid()}
       className="flex items-center gap-3 dark:bg-white/5 border border-[#ffde59] rounded-2xl px-10 py-10 min-w-[220px]"
      >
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
