import React from "react";

export interface ProcessStep {
  title: string;
  subtitle?: string;
  icon?: React.ReactNode;
  description?: string;
  activities?: string[];
}

interface HowWeWorkSectionProps {
  title?: string;
  subtitle?: string;
  steps?: ProcessStep[];
  variant?: "default" | "light";
  background?: "dark" | "darker" | "default";
  className?: string;
}

export const HowWeWorkSection: React.FC<HowWeWorkSectionProps> = ({
  title = "How We Work",
  subtitle = "Our streamlined process ensures efficient delivery and installation of your conveyor systems with minimal downtime and maximum performance.",
  steps = [],
  variant = "default",
  background = "dark",
  className = "",
}) => {
  const bgMap = {
    dark: "bg-bg1",
    darker: "bg-bg1",
    default: "bg-bg1",
  };

  const styleMap = {
    default: {
      card: "bg-bg2 border-bg3",
      number: "bg-primary text-primary-foreground",
      title: "text-secondary",
      subtitle: "text-secondary/75",
      description: "text-secondary/75",
      listItem: "text-secondary/75",
    },
    light: {
      card: "bg-bg2 border-bg3",
      number: "bg-primary text-primary-foreground",
      title: "text-secondary",
      subtitle: "text-secondary/75",
      description: "text-secondary/75",
      listItem: "text-secondary/75",
    },
  }[variant];

  return (
    <section className={`py-16 ${bgMap[background]} ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-block border border-primary rounded-full px-6 py-2 mb-6">
            <span className="text-primary text-sm font-semibold">
              Our Process
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-secondary mb-6">
            {title}
          </h2>
          <p className="text-lg text-secondary/75 max-w-4xl mx-auto">
            {subtitle}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, idx) => (
            <div
              key={idx}
              className={`${styleMap.card} rounded-xl p-8 border shadow-lg relative text-center`}
            >
              <div
                className={`${styleMap.number} w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold absolute -top-6 left-6 z-10`}
              >
                {String(idx + 1).padStart(2, "0")}
              </div>
              {step.icon && (
                <div className="mb-6 text-4xl text-primary flex items-center justify-center ">
                  {step.icon}
                </div>
              )}
              <h3 className={`text-2xl font-bold ${styleMap.title} mb-4`}>
                {step.title}
              </h3>
              {step.subtitle && (
                <h4
                  className={`text-lg font-semibold ${styleMap.subtitle} mb-4`}
                >
                  {step.subtitle}
                </h4>
              )}
              {step.description && (
                <p className={`${styleMap.description} mb-6 leading-relaxed`}>
                  {step.description}
                </p>
              )}
              {step.activities && step.activities.length > 0 && (
                <div>
                  <h5
                    className={`font-semibold ${styleMap.title} mb-4 text-center`}
                  >
                    Key Activities
                  </h5>
                  <ul className="space-y-3">
                    {step.activities.map((activity, aIdx) => (
                      <li
                        key={aIdx}
                        className={`flex items-start gap-3 ${styleMap.listItem} text-left`}
                      >
                        <span className="w-2 h-2 bg-primary rounded-full flex-shrink-0 mt-2" />
                        <span className="text-sm leading-relaxed">
                          {activity}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
