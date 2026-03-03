"use client";

import { useEffect, useRef } from "react";

type VideoModalProps = {
  isOpen: boolean;
  onClose: () => void;
  videoSrc: string;
  title: string;
};

const VideoModal = ({ isOpen, onClose, videoSrc, title }: VideoModalProps) => {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    closeButtonRef.current?.focus();

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed top-0 left-0 h-full w-full bg-black/95 !z-[9999]"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="lg:max-w-[1000px] max-w-[80%] lg:max-h-[600px] sm:max-h-[400px] md:max-h-[450px] max-h-[30%] h-full w-full max-[400px]:rounded-2xl max-[400px]:max-w-[90%] max-[400px]:max-h-[20%] rounded-[20px] top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 fixed">
        <iframe
          className="w-full h-full max-[400px]:rounded-2xl rounded-[20px]"
          src={videoSrc}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        ></iframe>

        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          className="absolute -right-8 -top-8 max-[400px]:-right-4 max-[400px]:-top-4 flex items-center justify-center size-8 bg-white rounded-full cursor-pointer"
          aria-label="Close modal"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="1.5"
            stroke="currentColor"
            className="size-5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6 18 18 6M6 6l12 12"
            />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default VideoModal;
