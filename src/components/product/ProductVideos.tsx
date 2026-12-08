import React from "react";
import { LazyVideo } from "@/components/LazyVideo";
import { YouTubeEmbed, isYouTubeUrl } from "@/components/YouTubeEmbed";

export type VideoItem =
  | string
  | {
      url: string;
      title?: string;
      description?: string;
    };

interface ProductVideosProps {
  title?: string;
  subtitle?: string;
  videos?: VideoItem[];
  thumbnailImage?: string;
  altPrefix?: string;
  videoStart?: number;
  videoEnd?: number;
  background?: string;
}

export const ProductVideos: React.FC<ProductVideosProps> = ({
  title = "Product Videos",
  subtitle = "Watch our products in action across various industrial applications",
  videos = [],
  thumbnailImage = "https://cdn-ildepmh.nitrocdn.com/urwRYULOIQxxJuPXPJHqahypnwpnhLsv/assets/images/optimized/rev-38a090e/https://vivianconveyors.in/wp-content/uploads/2024/01/telescopic-conveyor.jpeg",
  altPrefix = "Product Video",
  videoStart = 3,
  videoEnd = 8,
  background = "bg-bg3",
}) => {
  if (!videos || videos.length === 0) return null;

  return (
    <section className={`py-16 ${background}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-6">{title}</h2>
          <p className="text-xl text-foreground max-w-3xl mx-auto">
            {subtitle}
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-6">
          {videos.map((item, idx) => {
            const url = typeof item === "string" ? item : item.url;
            const itemTitle = typeof item === "object" ? item.title : undefined;
            const itemDesc =
              typeof item === "object" ? item.description : undefined;
            const isYT = isYouTubeUrl(url);

            return (
              <div
                key={idx}
                className="w-[320px] sm:w-[360px] md:w-[380px] bg-card rounded-2xl overflow-hidden border border-border hover:border-primary transition-colors duration-300"
              >
                <div className="relative aspect-video">
                  {isYT ? (
                    <YouTubeEmbed
                      videoUrl={url}
                      title={itemTitle || `${altPrefix} ${idx + 1}`}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  ) : (
                    <LazyVideo
                      video={url}
                      image={thumbnailImage}
                      alt={itemTitle || `${altPrefix} ${idx + 1}`}
                      className="absolute inset-0 w-full h-full object-cover"
                      videoStart={videoStart}
                      videoEnd={videoEnd}
                    />
                  )}
                </div>

                {(itemTitle || itemDesc) && (
                  <div className="p-4">
                    {itemTitle && (
                      <h3 className="text-sm font-semibold text-foreground mb-1">
                        {itemTitle}
                      </h3>
                    )}
                    {itemDesc && (
                      <p className="text-xs text-muted-foreground">
                        {itemDesc}
                      </p>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
