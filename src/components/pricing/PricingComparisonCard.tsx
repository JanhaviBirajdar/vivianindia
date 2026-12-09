import React, { useRef, useState } from "react";
import { Play, X } from "lucide-react";
import { VideoInquiryModal } from "@/components/VideoInquiryModal";

export interface PricingComparisonItem {
  header: string;
  video?: string;
  image?: string;
  items: string[];
}

export const PricingComparisonCard: React.FC<{
  data: PricingComparisonItem;
  index?: number;
}> = ({ data }) => {
  const [modalVideo, setModalVideo] = useState<string | null>(null);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const getYouTubeId = (url?: string): string | null => {
    if (!url) return null;
    if (url.includes("youtube.com/watch")) {
      return url.split("v=")[1]?.split("&")[0] ?? null;
    }
    if (url.includes("youtu.be/")) {
      return url.split("youtu.be/")[1]?.split("?")[0] ?? null;
    }
    return null;
  };

  const getEmbedUrl = (url: string): string => {
    if (url.includes("youtube.com/watch")) {
      const id = url.split("v=")[1]?.split("&")[0];
      return `https://www.youtube.com/embed/${id}?autoplay=1`;
    }
    if (url.includes("youtu.be/")) {
      const id = url.split("youtu.be/")[1]?.split("?")[0];
      return `https://www.youtube.com/embed/${id}?autoplay=1`;
    }
    return url;
  };

  const ytId = getYouTubeId(data.video);
  const isYT = ytId !== null;

  return (
    <>
      <div className="bg-card rounded-xl p-8 border border-border hover:border-primary transition-all duration-300 hover:shadow-xl">
        <div className="text-center mb-6">
          <h3 className="text-2xl font-bold text-foreground mb-2">
            {data.header}
          </h3>
        </div>

        {(data.video || data.image) && (
          <div className="mb-6">
            {data.video ? (
              <div
                className="relative aspect-video overflow-hidden bg-muted rounded-lg cursor-pointer group"
                onClick={() => data.video && setModalVideo(data.video)}
              >
                {isYT ? (
                  <div className="relative w-full h-full">
                    <img
                      src={`https://img.youtube.com/vi/${ytId}/maxresdefault.jpg`}
                      alt={data.header}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src =
                          `https://img.youtube.com/vi/${ytId}/mqdefault.jpg`;
                      }}
                    />
                    <div className="absolute inset-0 bg-black/30" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="bg-primary/90 backdrop-blur-sm rounded-full p-4 group-hover:scale-110 transition-transform duration-300">
                        <Play
                          className="text-foreground ml-1"
                          size={32}
                          fill="white"
                        />
                      </div>
                    </div>
                    <div className="absolute top-4 right-4 bg-card/80 backdrop-blur-sm rounded-lg px-3 py-1 text-sm text-foreground">
                      Click to Play
                    </div>
                  </div>
                ) : (
                  <div className="relative w-full h-full">
                    <video
                      src={data.video}
                      autoPlay
                      muted
                      loop={false}
                      className="w-full h-full object-cover"
                      onTimeUpdate={(e) => {
                        const vid = e.target as HTMLVideoElement;
                        if (vid.currentTime >= 3) vid.currentTime = 0;
                      }}
                      ref={videoRef}
                    />
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-black/30 transition-all duration-300" />
                    <div className="absolute top-4 right-4 bg-card/80 backdrop-blur-sm rounded-lg px-3 py-1 text-sm text-foreground opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      Click for Full Video
                    </div>
                  </div>
                )}
              </div>
            ) : data.image ? (
              <div className="relative aspect-video overflow-hidden bg-muted rounded-lg">
                <img
                  src={data.image}
                  alt={data.header}
                  className="w-full h-full object-cover"
                />
              </div>
            ) : null}
          </div>
        )}

        <div className="space-y-3 mb-8">
          {data.items.map((item, idx) => (
            <div key={idx} className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
              <span className="text-foreground text-sm leading-relaxed">
                {item}
              </span>
            </div>
          ))}
        </div>

        <div className="space-y-3">
          <button
            onClick={() => (window.location.href = "/contact")}
            className="w-full bg-primary hover:bg-primary text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-300"
          >
            Get Quote
          </button>
        </div>
      </div>

      {modalVideo && (
        <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50 p-4">
          <div className="relative w-full max-w-3xl">
            <button
              onClick={() => {
                setModalVideo(null);
                setInquiryOpen(true);
              }}
              className="absolute -top-12 right-0 text-foreground hover:text-primary transition-colors"
            >
              <X size={32} />
            </button>
            <div className="bg-black rounded-lg overflow-hidden">
              {modalVideo.includes("youtube.com") ||
              modalVideo.includes("youtu.be") ? (
                <iframe
                  src={getEmbedUrl(modalVideo)}
                  className="w-full h-[50vh]"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <video
                  src={modalVideo}
                  controls
                  controlsList="nodownload"
                  autoPlay
                  className="w-full h-auto max-h-[50vh]"
                >
                  Your browser does not support the video tag.
                </video>
              )}
            </div>
          </div>
        </div>
      )}

      <VideoInquiryModal
        open={inquiryOpen}
        onClose={() => setInquiryOpen(false)}
      />
    </>
  );
};
