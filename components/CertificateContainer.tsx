"use client";

import uniqid from "uniqid";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardActions from "@mui/material/CardActions";
import Image from "next/image";
import CustomLink from "./ui/CustomLink";
import certificates from "@/certificates";

type Cert = {
  title: string;
  issuer?: string;
  date?: string;
  link?: string;
  image?: string;
  id?: string;
};

const CertificateContainer = ({ cert }: { cert: Cert }) => {
return (
 <Card variant="outlined" color="primary" className="h-full flex flex-col">
  <CardContent className="flex-1 flex flex-col px-4 py-4">
   {/* Title (fixed height) */}
   <div className="h-16 overflow-hidden">
    <h3 className="font-display text-2xl leading-tight">
     {cert.title} <span className="font-display text-base"> - {cert.date}</span>
    </h3>
   </div>

   {/* Image (fixed height) */}
   <div className="w-full h-56 overflow-hidden rounded-md my-3 flex-shrink-0">
    {cert.image ? (
      <Image
        src={cert.image}
        alt={cert.title}
        width={333}
        height={218}
        className="w-full h-full object-cover"
      />
    ) : (
      <Image
        src="/placeholder.png"
        alt="Certificate placeholder"
        width={333}
        height={218}
        className="w-full h-full object-cover"
      />
    )}
   </div>

   {/* Issuer / Date (fixed height) */}
   <div className="h-40 overflow-auto text-sm leading-relaxed mb-2 pr-2 scroll-hide">
    <p className="font-medium">{cert.issuer}</p>
    <p className="opacity-80 mt-2">{cert.date}</p>
   </div>

   {/* Actions (fixed height) */}
   <CardActions className="h-12 flex items-center gap-3 px-0">
    {cert.link ? (
      <CustomLink href={cert.link} aria-label="view certificate" variant="icon" target="_blank">
        View
      </CustomLink>
    ) : null}
   </CardActions>
  </CardContent>
 </Card>
);
}
export default CertificateContainer;