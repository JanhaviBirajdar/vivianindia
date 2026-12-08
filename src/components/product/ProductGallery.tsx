import React from "react";

interface ProductGalleryProps {
  title?: string;
  subtitle?: string;
  images?: string[];
  altPrefix?: string;
  background?: string;
}

export const ProductGallery: React.FC<ProductGalleryProps> = ({
  title = "Product Gallery",
  subtitle = "View our products and installations across various projects",
  images = [],
  altPrefix = "Product Image",
  background = "bg-bg3",
}) => {
  if (!images || images.length === 0) return null;

  return (
    <section className={`py-16 ${background}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-6">{title}</h2>
          <p className="text-xl text-foreground/90 max-w-3xl mx-auto">
            {subtitle}
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-6">
          {images.map((src, idx) => (
            <div
              key={idx}
              className="w-[320px] sm:w-[360px] md:w-[380px] bg-card rounded-2xl overflow-hidden border border-border hover:border-primary transition-colors duration-300 group"
            >
              <div className="relative aspect-[4/3]">
                <img
                  src={src}
                  alt={`${altPrefix} ${idx + 1}`}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  loading="lazy"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
