import React from "react";

export interface ApplicationItem {
  title: string;
  icon?: React.ReactNode;
  description?: string;
}

interface ApplicationsSectionProps {
  title?: string;
  productName?: string;
  subtitle?: string;
  applications?: ApplicationItem[];
  bottomSection?: {
    title?: string;
    description?: string;
    content?: React.ReactNode;
  } | null;
}

export const ApplicationsSection: React.FC<ApplicationsSectionProps> = ({
  title = "Applications",
  productName = "",
  subtitle = "Versatile solutions for diverse material handling challenges",
  applications = [],
  bottomSection = null,
}) => (
  <section className="py-16 bg-bg2">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
          {title}{" "}
          {productName && (
            <>
              of <span className="text-primary">{productName}</span>
            </>
          )}
        </h2>
        <p className="text-lg text-muted-foreground max-w-4xl mx-auto">
          {subtitle}
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8 mb-16">
        {applications.map((app, idx) => (
          <div
            key={idx}
            className="bg-muted border border-border rounded-xl p-6 text-center hover:shadow-lg transition-all duration-300 hover:border-primary/50"
          >
            {app.icon && (
              <div className="mb-4 flex justify-center">
                <div className="text-5xl text-foreground">{app.icon}</div>
              </div>
            )}
            <h3 className="text-lg font-bold text-foreground mb-3">
              {app.title}
            </h3>
            {app.description && (
              <p className="text-secondary/70 text-sm leading-relaxed">
                {app.description}
              </p>
            )}
          </div>
        ))}
      </div>

      {bottomSection && (
        <div className="bg-muted rounded-xl p-8 md:p-12 text-center">
          {bottomSection.title && (
            <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-6">
              {bottomSection.title}
            </h3>
          )}
          {bottomSection.description && (
            <p className="text-secondary leading-relaxed max-w-5xl mx-auto">
              {bottomSection.description}
            </p>
          )}
          {bottomSection.content && (
            <div className="mt-6">{bottomSection.content}</div>
          )}
        </div>
      )}
    </div>
  </section>
);
