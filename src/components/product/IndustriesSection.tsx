import React from "react";

export interface IndustryCardItem {
  title: string;
  icon?: React.ReactNode;
  description?: string;
  features?: string[];
}

interface IndustriesSectionProps {
  title?: string;
  subtitle?: string;
  industries?: IndustryCardItem[];
  additionalIndustries?: string[];
  background?: "dark" | "darker" | "default";
  className?: string;
}

export const IndustriesSection: React.FC<IndustriesSectionProps> = ({
  title = "Industries We Serve",
  subtitle = "Vivian acts as a matchmaker to ensure the operation side of the business creates the highest level of efficiency to fulfill their customer services and promises.",
  industries = [],
  additionalIndustries = [],
  background = "dark",
  className = "",
}) => {
  const bgMap = {
    dark: "bg-bg1",
    darker: "bg-bg1",
    default: "bg-bg1",
  };

  return (
    <section className={`py-16 ${bgMap[background]} ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-secondary mb-6">
            {title}
          </h2>
          <p className="text-lg text-secondary/75 max-w-4xl mx-auto">
            {subtitle}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {industries.map((ind, idx) => (
            <div
              key={idx}
              className="bg-bg2 border border-primary rounded-xl p-8 hover:shadow-lg transition-all duration-300"
            >
              {ind.icon && (
                <div className="mb-6 text-4xl text-primary">{ind.icon}</div>
              )}
              <h3 className="text-2xl font-bold text-secondary mb-4">
                {ind.title}
              </h3>
              {ind.description && (
                <p className="text-secondary/75 mb-6 leading-relaxed">
                  {ind.description}
                </p>
              )}
              {ind.features && ind.features.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {ind.features.map((feat, fIdx) => (
                    <span
                      key={fIdx}
                      className="bg-bg3 text-secondary/75 px-3 py-1 rounded-full text-sm"
                    >
                      {feat}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {additionalIndustries && additionalIndustries.length > 0 && (
          <div className="bg-bg2 border border-bg3 rounded-xl p-8">
            <h3 className="text-2xl font-bold text-secondary mb-8 text-center">
              Additional Industries
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {additionalIndustries.map((item, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <span className="w-2 h-2 bg-primary rounded-full flex-shrink-0" />
                  <span className="text-secondary/75">{item}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
