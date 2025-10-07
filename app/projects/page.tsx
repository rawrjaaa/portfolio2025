"use client";

import React, { useState, useMemo } from "react";
import uniqid from "uniqid";
import { projects } from "../../portfolio";
import ProjectContainer from "../../components/ProjectContainer";
import CustomSection from "../../components/ui/CustomSection";

const CATEGORIES: { id: string; label: string }[] = [
 { id: "all", label: "All" },
 { id: "design-grafis", label: "Design Grafis" },
 { id: "ui-ux", label: "UI / UX" },
 { id: "ilustrasi", label: "Ilustrasi" },
 { id: "competition", label: "Competition" },
];

const ProjectsPage = () => {
 const [active, setActive] = useState("all");

 const filtered = useMemo(() => {
  if (active === "all") return projects;
  return projects.filter((p) => p.category === active);
 }, [active]);

 return (
  <CustomSection title="All Projects" id="projects-all" className="py-8">
   <div className="max-w-7xl mx-auto mb-6">
    <div className="flex gap-3 flex-wrap">
     {CATEGORIES.map((c) => (
      <button
       key={c.id}
       onClick={() => setActive(c.id)}
       className={`px-4 py-2 rounded-full font-display text-sm ${
        active === c.id ? "bg-yellow-400 text-black" : "bg-transparent text-white border border-white/20"
       }`}
      >
       {c.label}
      </button>
     ))}
    </div>
   </div>

   <div className="max-w-7xl mx-auto grid grid-cols-1 gap-8 sm:grid-cols-auto-fit md:grid-cols-2 lg:grid-cols-3">
    {filtered.map((project) => (
     <ProjectContainer key={uniqid()} project={project} />
    ))}
   </div>
  </CustomSection>
 );
};

export default ProjectsPage;
