import React, { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { CTASection } from "@/components/CTASection";

export interface FAQItem {
  question: string;
  answer: string;
}

interface FAQSectionProps {
  title?: string;
  subtitle?: string;
  faqs?: FAQItem[];
  ctaSection?: {
    title: string;
    subtitle: string;
    primaryButton?: string;
    secondaryButton?: string;
  };
  contactInfo?: {
    phone: string;
    email: string;
    location: string;
  };
  background?: "dark" | "darker" | "default";
  className?: string;
}

export const FAQSection: React.FC<FAQSectionProps> = ({
  title = "Frequently Asked Questions",
  subtitle = "Common questions about our conveyor systems.",
  faqs = [],
  ctaSection = {
    title: "Ready to Optimize Your Material Handling?",
    subtitle: "Get a custom quote for your conveyor requirements today.",
    primaryButton: "Request Quote",
    secondaryButton: "Schedule Consultation",
  },
  background = "dark",
  className = "",
}) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const bgMap = {
    dark: "bg-bg1",
    darker: "bg-bg1",
    default: "bg-bg1",
  };

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section className={`py-16 ${bgMap[background]} ${className}`}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-secondary mb-4">
            {title}
          </h2>
          <p className="text-lg text-secondary/75">{subtitle}</p>
        </div>

        <div className="space-y-4 mb-16">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="bg-bg2 border border-bg3 rounded-lg overflow-hidden"
            >
              <button
                className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-bg3 transition-colors duration-200"
                onClick={() => toggle(idx)}
              >
                <span className="text-secondary font-medium pr-4">
                  {faq.question}
                </span>
                <span className="flex-shrink-0 text-secondary/75">
                  {openIndex === idx ? (
                    <ChevronUp size={20} />
                  ) : (
                    <ChevronDown size={20} />
                  )}
                </span>
              </button>
              {openIndex === idx && (
                <div className="px-6 pb-4 border-t border-bg3">
                  <p className="text-secondary/75 leading-relaxed pt-4">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        <CTASection ctaSection={ctaSection} />
      </div>
    </section>
  );
};
