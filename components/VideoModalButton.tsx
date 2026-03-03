"use client";

import { useState } from "react";
import VideoModal from "./VideoModal";

type VideoModalButtonProps = {
  videoSrc: string;
  title: string;
  className?: string;
  children: React.ReactNode;
};

const VideoModalButton = ({
  videoSrc,
  title,
  className,
  children,
}: VideoModalButtonProps) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className={className}
      >
        {children}
      </button>
      <VideoModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        videoSrc={videoSrc}
        title={title}
      />
    </>
  );
};

export default VideoModalButton;
