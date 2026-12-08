import React from "react";
import {
  PricingProductCard,
  type PricingProductData,
} from "@/components/pricing/PricingProductCard";

interface PricingOverviewSectionProps {
  title?: string;
  subtitle?: string;
  pricingData?: PricingProductData[];
  columns?: 1 | 2 | 3 | 4;
  gap?: 4 | 6 | 8 | 10 | 12;
  className?: string;
}

export const PricingOverviewSection: React.FC<PricingOverviewSectionProps> = ({
  title = "Our Products & Pricing",
  subtitle = "Explore our range of conveyor solutions with competitive pricing",
  pricingData = [],
  columns = 2,
  gap = 8,
  className = "",
}) => {
  const colMap = {
    1: "grid-cols-1",
    2: "grid-cols-1 lg:grid-cols-2",
    3: "grid-cols-1 md:grid-cols-2 xl:grid-cols-3",
    4: "grid-cols-1 md:grid-cols-2 xl:grid-cols-4",
  };
  const gapMap = {
    4: "gap-4",
    6: "gap-6",
    8: "gap-8",
    10: "gap-10",
    12: "gap-12",
  };

  return (
    <section className={`py-16 bg-card ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4">{title}</h2>
          {subtitle && (
            <p className="text-lg text-foreground max-w-3xl mx-auto">
              {subtitle}
            </p>
          )}
        </div>

        <div
          className={`grid ${colMap[columns]} ${gapMap[gap]} justify-items-center`}
        >
          {pricingData.map((item, idx) => (
            <PricingProductCard
              key={idx}
              title={item.title}
              price={item.price}
              priceNote={item.priceNote}
              videoSrc={item.videoSrc}
              videoThumbnail={item.videoThumbnail}
              specifications={item.specifications}
              clientDescription={item.clientDescription}
              contactButtonText={item.contactButtonText}
              onContactClick={item.onContactClick}
              className="w-full"
            />
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-foreground mb-4">
            Need a custom solution? We offer tailored conveyor systems for your
            specific requirements.
          </p>
          <button className="bg-primary hover:bg-red-700 text-foreground px-8 py-3 rounded-lg font-semibold transition-colors">
            Request Custom Quote
          </button>
        </div>
      </div>
    </section>
  );
};
