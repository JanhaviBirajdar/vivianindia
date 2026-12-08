import React from "react";
import {
  PricingComparisonCard,
  type PricingComparisonItem,
} from "@/components/pricing/PricingComparisonCard";

interface PricingGridSectionProps {
  data: PricingComparisonItem[];
  title?: string;
  subtitle?: string;
}

export const PricingGridSection: React.FC<PricingGridSectionProps> = ({
  data,
  title,
  subtitle,
}) => {
  const sorted = data
    .map((item) => {
      const match = item.header.match(/(\d{1,2},\d{2},\d{3})/);
      const price = match ? match[1] : "0";
      const priceNumber = parseInt(price.replace(/,/g, ""), 10);
      return { ...item, price, priceNumber };
    })
    .sort((a, b) => a.priceNumber - b.priceNumber);

  return (
    <div className="py-20 bg-bg3">
      {(title || subtitle) && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
          {title && (
            <h2 className="text-4xl font-bold text-foreground mb-4">{title}</h2>
          )}
          {subtitle && (
            <p className="text-xl text-foreground max-w-3xl mx-auto">
              {subtitle}
            </p>
          )}
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sorted.map((item, idx) => (
            <PricingComparisonCard key={idx} data={item} index={idx} />
          ))}
        </div>
      </div>
    </div>
  );
};
