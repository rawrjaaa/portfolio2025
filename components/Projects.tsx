"use client";

import { useEffect, useState } from "react";
import uniqid from "uniqid";
import { projects } from "../portfolio";
import ProjectContainer from "./ProjectContainer";
import CustomSection from "./ui/CustomSection";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CustomLink from "./ui/CustomLink";

const Projects = () => {
 const [mounted, setMounted] = useState(false);

 useEffect(() => {
  setMounted(true); // Wait until client is mounted to avoid SSR Hydration Issue with next-themes
 }, []);

 if (!mounted) return null;

 if (!projects.length) return null;

 // show only first 3 projects and a "More" card that links to /projects
 const preview = projects.slice(0, 3);

 return (
  <CustomSection title="Projects" id="projects" className="py-5">
   <div className="max-w-7xl mx-auto grid grid-cols-1 gap-8 sm:grid-cols-auto-fit md:grid-cols-2 lg:grid-cols-3">
    {preview.map((project) => (
     <ProjectContainer key={uniqid()} project={project} />
    ))}

    {/* More card - centered across the grid */}
        <div className="col-span-full flex justify-center">
            <div className="w-full md:w-1/2 lg:w-1/3 mx-auto flex justify-center">
            <CustomLink
                href="/projects"
                aria-label="more-projects"
                className="inline-block bg-[#ffde59] text-black font-medium rounded-full px-6 py-3 shadow-md transition-colors duration-200 text-center w-full hover:bg-transparent hover:bg-black/40 hover:backdrop-blur-md hover:text-white"
            >
                More Projects...
            </CustomLink>
            </div>
        </div>
   </div>
  </CustomSection>
 );
};

export default Projects;
