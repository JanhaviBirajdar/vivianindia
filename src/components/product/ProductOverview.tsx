import React from "react";

export interface OverviewFeature {
  icon: React.ReactNode;
  title: string;
  description: string;
}

interface ProductOverviewProps {
  product: string;
  heading?: string;
  description: string;
  features: OverviewFeature[];
}

export const ProductOverview: React.FC<ProductOverviewProps> = ({
  product,
  description,
  features,
}) => (
  <section className="py-16 bg-bg1">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col items-center">
        <div className="w-full flex justify-center mb-6">
          <div
            className="border border-primary rounded-full px-8 py-1 text-sm text-primary font-semibold text-center"
            style={{ minWidth: "180px" }}
          >
            Key Features
          </div>
        </div>
        <h2 className="text-3xl md:text-5xl font-bold text-center mb-4 text-secondary">
          Why Choose Our <span className="text-primary">{product}</span>?
        </h2>
        <p className="text-lg text-secondary/75 text-center max-w-3xl mx-auto mb-8">
          {description}
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {features.map((feat, idx) => (
          <div
            key={idx}
            className="bg-bg2 rounded-xl p-8 flex flex-col items-center text-center border border-bg3 shadow-md"
          >
            <div className="mb-5 text-4xl">{feat.icon}</div>
            <h3 className="text-xl font-bold text-secondary mb-2">
              {feat.title}
            </h3>
            <p className="text-secondary/75">{feat.description}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);
