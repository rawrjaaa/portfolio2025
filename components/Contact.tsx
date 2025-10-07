"use client";

import { contact } from "../portfolio";
import CustomSection from "./ui/CustomSection";
import Button from "@mui/material/Button";
import EmailIcon from "@mui/icons-material/Email";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";

const Contact = () => {
 const whatsapp = (contact as any).whatsapp as string | undefined;
 if (!contact.email && !whatsapp) return null;

 const handleMailto = () => {
  if (!contact.email) return;
  window.location.href = `mailto:${contact.email}`;
 };

 const handleWhatsApp = () => {
  const raw = String(whatsapp || "").replace(/[^0-9+]/g, "");
  const number = raw.replace(/^\+/, "");
  if (!number) return;
  const url = `https://wa.me/qr/USEDFRK4W7EWN1 `;
  window.open(url, "_blank");
 };

 return (
  <CustomSection title="Contact" id="contact" className="text-center">
   <div className="flex items-center justify-center gap-4">
    {contact.email && (
     <Button startIcon={<EmailIcon />} onClick={handleMailto} size="large" variant="contained">
      Email
     </Button>
    )}

    {whatsapp && (
     <Button startIcon={<WhatsAppIcon />} onClick={handleWhatsApp} size="large" variant="outlined">
      WhatsApp
     </Button>
    )}
   </div>
  </CustomSection>
 );
};

export default Contact;
