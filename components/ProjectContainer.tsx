"use client";

import uniqid from "uniqid";
import GitHubIcon from "@mui/icons-material/GitHub";
import LaunchIcon from "@mui/icons-material/Launch";
import VisibilityIcon from "@mui/icons-material/Visibility";
import { projects } from "../portfolio";
import CustomLink from "./ui/CustomLink";
import Chip from "@mui/material/Chip";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import Image from "next/image";

const ProjectContainer = ({ project }: { project: (typeof projects)[0] }) => (
 <Card variant="outlined" color="primary" className="h-full flex flex-col">
  <CardContent className="flex-1 flex flex-col px-4 py-4">
   {/* Title (fixed height) */}
   <div className="h-16 overflow-hidden">
    <h3 className="font-display text-2xl leading-tight">
     {project.name} <span className="font-display text-base"> - {project.year}</span>
    </h3>
   </div>

   {/* Image (fixed height) */}
   <div className="w-full h-56 overflow-hidden rounded-md my-3 flex-shrink-0">
    <Image
     src={project.picture ?? "/placeholder.png"}
     alt={project.name}
     width={333}
     height={218}
     className="w-full h-full"
    />
   </div>

   {/* Description (fixed height, scrollable if overflow) */}
    <div className="h-40 overflow-auto text-sm leading-relaxed mb-2 pr-2 scroll-hide">
    <p>{project.description}</p>
   </div>

   {/* Tags (fixed height, allow horizontal/vertical wrap with scroll) */}
   {project.stack && (
    <div className="h-7 overflow-auto mb-2 scroll-hide">
     <ul className="flex flex-wrap gap-2">
      {project.stack.map((item) => (
       <li key={uniqid()}>
        <Chip color="primary" variant="filled" size="small" label={item}></Chip>
       </li>
      ))}
     </ul>
    </div>
   )}

   {/* Actions (fixed height) */}
   <CardActions className="h-12 flex items-center gap-3 px-0">
    {project.sourceCode && (
     <CustomLink href={project.sourceCode} aria-label="source code" variant="icon" target="_blank">
      <GitHubIcon />
     </CustomLink>
    )}

    {project.liveUrl && (
     <CustomLink href={project.liveUrl} aria-label="live preview" variant="icon" target="_blank">
      <LaunchIcon />
     </CustomLink>
    )}

    {project.projectUrl && (
     <CustomLink href={project.projectUrl} aria-label="project preview" variant="icon">
      <VisibilityIcon />
     </CustomLink>
    )}
   </CardActions>
  </CardContent>
 </Card>
);

export default ProjectContainer;
