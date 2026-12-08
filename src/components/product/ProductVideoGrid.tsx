import React from "react";
import { LazyVideo } from "@/components/LazyVideo";

interface ProductVideoGridProps {
  videos?: string[];
  title?: string;
  subtitle?: string;
  placeholderImage?: string;
  altPrefix?: string;
  videoStart?: number;
  videoEnd?: number;
}

export const ProductVideoGrid: React.FC<ProductVideoGridProps> = ({
  videos = [],
  title = "Product Videos",
  subtitle = "Watch our products in action across various applications",
  placeholderImage = "https://cdn-ildepmh.nitrocdn.com/urwRYULOIQxxJuPXPJHqahypnwpnhLsv/assets/images/optimized/rev-38a090e/https://vivianconveyors.in/wp-content/uploads/2024/01/telescopic-conveyor.jpeg",
  altPrefix = "Product Video",
  videoStart = 3,
  videoEnd = 8,
}) => {
  if (!videos || videos.length === 0) return null;

  const gridClass =
    videos.length === 1
      ? "flex justify-center"
      : videos.length === 2
        ? "grid md:grid-cols-2 gap-6 max-w-4xl mx-auto"
        : "grid md:grid-cols-2 lg:grid-cols-3 gap-6";

  return (
    <section className="py-16 bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-6">{title}</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            {subtitle}
          </p>
        </div>

        <div className={gridClass}>
          {videos.map((video, idx) => (
            <div
              key={idx}
              className={`bg-card rounded-lg overflow-hidden border border-border hover:border-primary transition-colors duration-300 relative h-48 ${
                videos.length === 1 ? "w-96" : ""
              }`}
            >
              <LazyVideo
                video={video}
                image={placeholderImage}
                alt={`${altPrefix} ${idx + 1}`}
                className="w-full h-full object-cover"
                videoStart={videoStart}
                videoEnd={videoEnd}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
