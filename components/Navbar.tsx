"use client";

import { useState } from "react";
import Brightness2Icon from "@mui/icons-material/Brightness2";
import WbSunnyRoundedIcon from "@mui/icons-material/WbSunnyRounded";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import { projects, skills, contact, experience } from "../portfolio";
import CustomLink from "./ui/CustomLink";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";

const Navbar = () => {
 const { theme, setTheme } = useTheme();
 const pathname = usePathname();
 const [showNavList, setShowNavList] = useState(false);

 const toggleNavList = () => setShowNavList(!showNavList);

 return (
  <nav className="fixed left-1/2 top-6 transform -translate-x-1/2 z-50 w-full max-w-4xl px-4">
  <div className="bg-black/70 dark:bg-black/70 backdrop-blur-md rounded-full px-6 py-2 flex items-center justify-between shadow-2xl">
   {/* Left: logo + nav links (links are left-aligned) */}
   <div className="flex items-center space-x-6">
    {/* logo placeholder - keep for alignment */}
    <div className="w-6 h-6" />

    <ul className="hidden md:flex items-center space-x-8 text-white">
     {pathname !== "/" ? (
      <li>
       <CustomLink href="/">Home</CustomLink>
      </li>
     ) : (
      <>
       {projects.length > 0 && (
        <li>
         <CustomLink href="#projects">Projects</CustomLink>
        </li>
       )}
       {skills.length > 0 && (
        <li>
         <CustomLink href="#skills">Skills</CustomLink>
        </li>
       )}
       {experience.length > 0 && (
        <li>
         <CustomLink href="#experience">Experience</CustomLink>
        </li>
       )}
       {contact.email && (
        <li>
         <CustomLink href="#contact">Contact</CustomLink>
        </li>
       )}
      </>
     )}
    </ul>
   </div>

  {/* Right: controls */}
  <div className="flex items-center space-x-3">
   <button
    type="button"
    onClick={() => {
     const newTheme = theme === "dark" ? "light" : "dark";
     setTheme(newTheme);
     localStorage.setItem("theme", newTheme);
    }}
    className="text-white bg-transparent p-2 rounded-full"
    aria-label="toggle theme">
    {theme === "dark" ? <WbSunnyRoundedIcon /> : <Brightness2Icon />}
   </button>

   {/* Hamburger icon moved to the right next to theme toggle */}
   <button
    type="button"
    onClick={toggleNavList}
    className="md:hidden text-white p-2 rounded-full bg-transparent"
    aria-label="toggle navigation"
   >
    {showNavList ? <CloseIcon /> : <MenuIcon />}
   </button>
  </div>
   </div>

    {/* Mobile full-screen menu (when opened) */}
    {showNavList && (
     <div className="fixed inset-0 z-40 bg-black/60 flex flex-col items-center justify-center md:hidden">
      <ul className="text-2xl space-y-6 text-white text-center">
        {pathname !== "/" ? (
         <li>
          <CustomLink href="/" onClick={toggleNavList}>
            Home
          </CustomLink>
         </li>
        ) : (
         <>
          {projects.length > 0 && (
           <li>
            <CustomLink href="#projects" onClick={toggleNavList}>
              Projects
            </CustomLink>
           </li>
          )}
          {skills.length > 0 && (
           <li>
            <CustomLink href="#skills" onClick={toggleNavList}>
              Skills
            </CustomLink>
           </li>
          )}
          {experience.length > 0 && (
           <li>
            <CustomLink href="#experience" onClick={toggleNavList}>
              Experience
            </CustomLink>
           </li>
          )}
          {contact.email && (
           <li>
            <CustomLink href="#contact" onClick={toggleNavList}>
              Contact
            </CustomLink>
           </li>
          )}
         </>
        )}
      </ul>
     </div>
    )}
  </nav>
 );
};

export default Navbar;
