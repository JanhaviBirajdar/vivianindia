import React from "react";
import { Play } from "lucide-react";
import { Button } from "@/components/ui/button";

export interface PricingSpec {
  label: string;
  value: string;
}

export interface PricingProductData {
  title: string;
  price: string;
  priceNote?: string;
  videoSrc?: string;
  videoThumbnail?: string;
  specifications?: PricingSpec[];
  clientDescription?: string[];
  contactButtonText?: string;
  onContactClick?: () => void;
}

export const PricingProductCard: React.FC<
  PricingProductData & { className?: string }
> = ({
  title,
  price,
  priceNote = "(Negotiable)",
  videoSrc,
  videoThumbnail,
  specifications = [],
  clientDescription = [],
  contactButtonText = "Contact Us",
  onContactClick,
  className = "",
}) => (
  <div
    className={`bg-background rounded-2xl border-2 border-border p-6 shadow-lg max-w-2xl ${className}`}
  >
    <div className="relative mb-6">
      <div className="relative rounded-lg overflow-hidden bg-gray-100">
        {videoSrc ? (
          <video
            className="w-full h-64 object-cover"
            poster={videoThumbnail}
            controls
            preload="metadata"
          >
            <source src={videoSrc} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        ) : (
          <div className="w-full h-64 bg-gray-200 flex items-center justify-center">
            <Play className="w-16 h-16 text-muted-foreground" />
          </div>
        )}
      </div>
    </div>

    <div className="text-center mb-6">
      <h3 className="text-xl font-bold text-foreground mb-2">{title}</h3>
      <div className="text-2xl font-bold text-foreground">
        {price}{" "}
        <span className="text-sm font-normal text-foreground">{priceNote}</span>
      </div>
    </div>

    <div className="text-center mb-6">
      <Button
        onClick={onContactClick}
        className="bg-primary hover:bg-red-700 text-foreground px-8 py-2 rounded-lg font-semibold"
      >
        {contactButtonText}
      </Button>
    </div>

    {specifications.length > 0 && (
      <div className="mb-6">
        <div className="space-y-2">
          {specifications.map((spec, idx) => (
            <div key={idx} className="flex items-start gap-3">
              <div className="w-3 h-3 bg-primary rounded-full mt-1.5 flex-shrink-0" />
              <div className="text-sm text-foreground">
                <span className="font-semibold">{spec.label}:</span>{" "}
                {spec.value}
              </div>
            </div>
          ))}
        </div>
      </div>
    )}

    {clientDescription.length > 0 && (
      <div>
        <div className="flex items-start gap-3 mb-2">
          <div className="w-3 h-3 bg-primary rounded-full mt-1.5 flex-shrink-0" />
          <div className="text-sm font-semibold text-foreground">
            Client description:
          </div>
        </div>
        <div className="ml-6 space-y-3">
          {clientDescription.map((item, idx) => (
            <div key={idx} className="flex items-start gap-2">
              <div className="w-1.5 h-1.5 bg-gray-500 rounded-full mt-2 flex-shrink-0" />
              <p className="text-sm text-foreground leading-relaxed">{item}</p>
            </div>
          ))}
        </div>
      </div>
    )}
  </div>
);
