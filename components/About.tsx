"use client";

import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import { about } from "@/portfolio";
import CustomLink from "./ui/CustomLink";
import ScrollFadeInWrapper from "./ui/ScrollFadeInWrapper";
import ResumeButton from "./ui/ResumeButton";
import Image from "next/image";
import { motion } from "framer-motion";
import { useState } from "react";

const About = () => {
  const { name, role, description, resume, social } = about;
  const [imgError, setImgError] = useState(false);

  return (
    // Wrap columns in a centered container; use flex-row on md+ so they sit side-by-side
    <ScrollFadeInWrapper className="md:pt-10 pb-5">
      <div className="w-full max-w-6xl mx-auto flex flex-col md:flex-row items-start md:items-center gap-8">
        {/* Left column - existing content */}
        <div className="flex-1 flex flex-col justify-center items-start text-left px-4">
          {name && (
            <h1 className="text-6xl sm:text-7xl md:text-8xl font-display">
              Hi, I am <span className="opacity-75">{name}.</span>
            </h1>
          )}

          {role && <h2 className="text-2xl mt-2 font-display">A {role}.</h2>}
          <p className="max-w-[600px] mt-6 opacity-75 leading-relaxed">
            {description && description}
          </p>

          <div className="flex space-x-2 items-center mt-8">
            {resume && (
              <ResumeButton resumeUrl={resume} className="rounded-full" />
            )}

            {social && (
              <>
                {social.github && (
                  <CustomLink
                    href={social.github}
                    aria-label="github"
                    variant="icon"
                    target="_blank"
                  >
                    <GitHubIcon />
                  </CustomLink>
                )}

                {social.linkedin && (
                  <CustomLink
                    href={social.linkedin}
                    aria-label="linkedin"
                    variant="icon"
                    target="_blank"
                  >
                    <LinkedInIcon />
                  </CustomLink>
                )}
              </>
            )}
          </div>
        </div>

        {/* Right column - profile picture */}
        <div className="flex-none flex flex-col justify-center items-center md:items-end px-4">
          <motion.div
            className="w-48 h-72 sm:w-56 sm:h-80 md:w-64 md:h-96 overflow-hidden shadow-lg flex-shrink-0 rounded-lg cursor-pointer"
            whileHover={{ rotate: [0, -8, 8, -6, 6, 0], scale: 1.03 }}
            transition={{
              duration: 0.9,
              times: [0, 0.15, 0.45, 0.7, 0.9, 1],
              ease: "easeInOut",
            }}
            aria-hidden={false}
          >
            {/* Use a fallback <img> if next/image fails (helps diagnose 404/optimizer issues) */}
            {imgError ? (
              <>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/profile-pic.png"
                  alt="profile picture"
                  className="object-contain w-full h-full"
                />
              </>
            ) : (
              <Image
                src="/profile-pic.png"
                alt="profile picture"
                width={512}
                height={756}
                className="object-contain w-full h-full"
                onError={() => setImgError(true)}
              />
            )}
          </motion.div>
        </div>
      </div>
    </ScrollFadeInWrapper>
  );
};

export default About;
