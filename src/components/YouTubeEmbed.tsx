import React, { useState } from "react";
import { createPortal } from "react-dom";
import { VideoInquiryModal } from "@/components/VideoInquiryModal";

export const isYouTubeUrl = (url?: string): boolean => {
  if (!url) return false;
  return /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)/.test(
    url
  );
};

export const extractYouTubeId = (url?: string): string | null => {
  if (!url) return null;
  const regex =
    /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/;
  const match = url.match(regex);
  return match && match[1] ? match[1] : null;
};

interface YouTubeEmbedProps {
  videoUrl: string;
  title?: string;
  className?: string;
}

export const YouTubeEmbed: React.FC<YouTubeEmbedProps> = ({
  videoUrl,
  title,
  className,
}) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const videoId = extractYouTubeId(videoUrl);
  if (!videoId) return null;

  const closeModal = () => {
    setModalOpen(false);
    setInquiryOpen(true);
  };

  const modalSrc = `https://www.youtube.com/embed/${videoId}?autoplay=1`;
  const previewSrc = `https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&controls=0&loop=1&playlist=${videoId}&modestbranding=1&rel=0&showinfo=0&enablejsapi=1`;

  return (
    <div className="relative w-full h-full">
      <div className="relative w-full h-full" style={{ position: "absolute", inset: 0 }}>
        <iframe
          src={previewSrc}
          title={title || "YouTube Video"}
          className={className}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            border: "none",
            pointerEvents: "none",
          }}
          allow="autoplay; encrypted-media; accelerometer; gyroscope; picture-in-picture"
          allowFullScreen
        />
        <div
          onClick={() => setModalOpen(true)}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            cursor: "pointer",
            zIndex: 1,
          }}
        />
        {!modalOpen && (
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
      </div>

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
              background: "rgba(0,0,0,0.95)",
              zIndex: 10000,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              padding: 0,
            }}
            onClick={closeModal}
          >
            {title && (
              <div
                style={{
                  position: "absolute",
                  top: "50%",
                  left: "50%",
                  transform: "translate(-50%, -50%)",
                  textAlign: "center",
                  color: "#ef4444",
                  fontSize: "3rem",
                  fontWeight: "bold",
                  lineHeight: 1.2,
                  maxWidth: "80vw",
                  zIndex: 1,
                  pointerEvents: "none",
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                }}
              >
                <div style={{ marginBottom: "1rem" }}>vivian conveyors</div>
                <div style={{ marginBottom: "1rem" }}>Presents</div>
                <div>{title}</div>
              </div>
            )}
            <div
              style={{
                position: "relative",
                width: "90vw",
                maxWidth: 1200,
                background: "transparent",
                borderRadius: 8,
                overflow: "hidden",
                aspectRatio: "16/9",
                maxHeight: "90vh",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                zIndex: 2,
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
                  zIndex: 3,
                  cursor: "pointer",
                }}
              >
                ×
              </button>
              <iframe
                src={modalSrc}
                title={title || "YouTube Video"}
                style={{
                  width: "100%",
                  height: "100%",
                  border: "none",
                  opacity: 0.3,
                }}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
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
