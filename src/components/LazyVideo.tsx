import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { VideoInquiryModal } from "@/components/VideoInquiryModal";

interface LazyVideoProps {
  video?: string;
  image?: string;
  alt: string;
  className?: string;
  videoStart?: number;
  videoEnd?: number;
}

export const LazyVideo: React.FC<LazyVideoProps> = ({
  video,
  image,
  alt,
  className,
  videoStart,
  videoEnd,
}) => {
  const previewRef = useRef<HTMLVideoElement | null>(null);
  const modalVideoRef = useRef<HTMLVideoElement | null>(null);
  const [paused, setPaused] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [inquiryOpen, setInquiryOpen] = useState(false);

  const start = typeof videoStart === "number" ? videoStart : 0;
  const end = typeof videoEnd === "number" ? videoEnd : start + 3;

  const handleLoadedMetadata = () => {
    if (previewRef.current) {
      previewRef.current.currentTime = start;
    }
  };

  const handleTimeUpdate = () => {
    if (!paused && previewRef.current && previewRef.current.currentTime >= end) {
      previewRef.current.currentTime = start;
      previewRef.current.play();
    }
  };

  const handleVideoClick = () => {
    setModalOpen(true);
    setPaused(true);
    previewRef.current?.pause();
  };

  useEffect(() => {
    if (modalOpen && modalVideoRef.current) {
      const timer = setTimeout(() => {
        modalVideoRef.current?.play();
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [modalOpen]);

  const closeModal = () => {
    setModalOpen(false);
    setPaused(false);
    if (modalVideoRef.current) {
      modalVideoRef.current.pause();
      modalVideoRef.current.currentTime = 0;
    }
    setInquiryOpen(true);
  };

  if (!video) {
    return (
      <img
        src={image}
        alt={alt}
        className={className}
        draggable={false}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
      />
    );
  }

  return (
    <div className="relative w-full h-full">
      <video
        ref={previewRef}
        src={video}
        muted
        autoPlay
        loop={false}
        playsInline
        poster={image}
        onLoadedMetadata={handleLoadedMetadata}
        onTimeUpdate={handleTimeUpdate}
        className={className}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          cursor: "pointer",
        }}
        onClick={handleVideoClick}
      />

      {!paused && (
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            pointerEvents: "none",
            zIndex: 2,
            opacity: 0.7,
            width: 64,
            height: 64,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <svg
            width="64"
            height="64"
            viewBox="0 0 64 64"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle cx="32" cy="32" r="32" fill="black" fillOpacity="0.4" />
            <polygon points="26,20 48,32 26,44" fill="white" />
          </svg>
        </div>
      )}

      {modalOpen &&
        createPortal(
          <div
            className="video-modal-overlay"
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              width: "100vw",
              height: "100vh",
              background: "rgba(0,0,0,0.85)",
              zIndex: 10000,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: 0,
            }}
            onClick={closeModal}
          >
            <div
              style={{
                position: "relative",
                width: "90vw",
                maxWidth: 800,
                background: "transparent",
                borderRadius: 8,
                boxShadow: "0 4px 32px rgba(0,0,0,0.5)",
                overflow: "hidden",
                aspectRatio: "16/9",
                maxHeight: "90vh",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                aria-label="Close"
                onClick={closeModal}
                style={{
                  position: "absolute",
                  top: 8,
                  right: 8,
                  background: "rgba(0,0,0,0.6)",
                  border: "none",
                  color: "white",
                  fontSize: 28,
                  borderRadius: "50%",
                  width: 40,
                  height: 40,
                  zIndex: 2,
                  cursor: "pointer",
                }}
              >
                ×
              </button>
              <video
                ref={modalVideoRef}
                src={video}
                autoPlay
                controls
                controlsList="nodownload"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "contain",
                  background: "black",
                }}
                playsInline
              />
            </div>
          </div>,
          document.body
        )}

      <VideoInquiryModal
        open={inquiryOpen}
        onClose={() => setInquiryOpen(false)}
      />
    </div>
  );
};
