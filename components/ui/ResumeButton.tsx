"use client";

import Button from "@mui/material/Button";

interface ResumeButtonProps {
  resumeUrl: string;
  className?: string;
}

const ResumeButton = ({ resumeUrl, className }: ResumeButtonProps) => {
  const handleResumeClick = () => {
    // Langsung buka file tanpa fetch/blob processing
    window.open(resumeUrl, '_blank');
  };

  return (
    <Button 
      variant="contained" 
      color="primary" 
      className={className}
      onClick={handleResumeClick}
    >
      Resume
    </Button>
  );
};

export default ResumeButton;