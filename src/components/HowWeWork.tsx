import React from "react";
import { ArrowRight, Cog, MessageSquare, Wrench } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export const HowWeWork: React.FC = () => {
  const steps = [
    {
      number: "01",
      icon: <MessageSquare size={32} />,
      title: "Request",
      description:
        "Indicate what kind of conveyor you are interested in. Our team analyzes your specific requirements and material handling needs.",
      details: [
        "Initial Consultation",
        "Requirement Analysis",
        "Site Assessment",
        "Custom Solutions",
      ],
    },
    {
      number: "02",
      icon: <Cog size={32} />,
      title: "Development",
      description:
        "We give specific attention to your technical needs while the conveyor is being developed with precision engineering and quality materials.",
      details: [
        "Technical Design",
        "Engineering Review",
        "Quality Materials",
        "Performance Testing",
      ],
    },
    {
      number: "03",
      icon: <Wrench size={32} />,
      title: "Installation",
      description:
        "Our specialized engineers install the conveyor system with complete commissioning, testing, and staff training for optimal performance.",
      details: [
        "Professional Installation",
        "System Commissioning",
        "Performance Testing",
        "Staff Training",
      ],
    },
  ];

  return (
    <section id="how-we-work" className="py-24 bg-gradient-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground-light mb-6">
            How We <span className="text-primary">Work</span>
          </h2>
          <p className="text-xl text-muted-foreground-light max-w-3xl mx-auto">
            Our streamlined process ensures efficient delivery and installation
            of your conveyor systems with minimal downtime and maximum
            performance.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-16 left-full w-full h-0.5 bg-gradient-to-r from-primary/50 to-transparent z-0" />
              )}
              <Card className="bg-card-light backdrop-blur-sm border-border-light hover:border-primary/50 transition-all duration-500 hover:shadow-elegant relative z-10">
                <div className="p-8 space-y-6">
                  <div className="flex items-center space-x-4">
                    <div className="bg-gradient-primary rounded-full w-16 h-16 flex items-center justify-center text-2xl font-bold text-primary-foreground shadow-glow">
                      {step.number}
                    </div>
                    <div className="text-primary">{step.icon}</div>
                  </div>
                  <div className="space-y-4">
                    <h3 className="text-2xl font-bold text-foreground-light">
                      {step.title}
                    </h3>
                    <p className="text-muted-foreground-light leading-relaxed">
                      {step.description}
                    </p>
                    <div className="space-y-2">
                      {step.details.map((detail, dIdx) => (
                        <div
                          key={dIdx}
                          className="flex items-center text-sm text-muted-foreground-light"
                        >
                          <div className="w-1.5 h-1.5 bg-primary rounded-full mr-3" />
                          {detail}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          ))}
        </div>

        <div className="text-center">
          <div className="bg-gradient-primary rounded-2xl p-8 md:p-12 shadow-glow">
            <h3 className="text-3xl font-bold text-primary-foreground mb-4">
              Have a material moving requirement?
            </h3>
            <p className="text-primary-foreground/80 text-lg mb-8 max-w-2xl mx-auto">
              Get in touch with our expert team to discuss your conveyor system
              needs and receive a customized solution that fits your industry
              requirements.
            </p>
            <Button
              onClick={() => (window.location.href = "/contact")}
              variant="hero"
              size="xl"
              className="bg-white/20 hover:bg-white/30 border-white/30 hover:border-white/50 flex items-center mx-auto"
            >
              <ArrowRight className="ml-2" size={20} />
              <span className="mx-[5px]">Contact Us Today</span>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
