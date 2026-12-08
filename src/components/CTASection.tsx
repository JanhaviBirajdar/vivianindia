import React from "react";

interface CTASectionProps {
  ctaSection: {
    title: string;
    subtitle: string;
    primaryButton?: string;
    secondaryButton?: string;
  };
  background?: string;
}

export const CTASection: React.FC<CTASectionProps> = ({
  ctaSection,
  background = "bg-bg2",
}) => (
  <section>
    <div className={`${background} rounded-xl p-8 md:p-12 text-center`}>
      <h3 className="text-2xl md:text-3xl font-bold text-secondary mb-4">
        {ctaSection.title}
      </h3>
      <p className="text-secondary/75 mb-8 max-w-2xl mx-auto">
        {ctaSection.subtitle}
      </p>
      <div className="flex justify-center items-center mb-8">
        <button
          onClick={() => {
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="bg-accent hover:border-primary text-primary font-semibold px-8 py-3 rounded-lg transition-all duration-200 min-w-[180px] border-2 border-transparent hover:bg-white"
        >
          Get Quote
        </button>
      </div>
    </div>
    <hr className="border-border my-2" />
  </section>
);
