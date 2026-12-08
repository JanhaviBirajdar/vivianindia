import React from "react";
import { Download, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface ProductHeroProps {
  tag?: string;
  title: string;
  subtitle?: string;
  description: string;
  backgroundImage?: string;
  onQuote?: () => void;
  brochure?: string;
  onDemo?: () => void;
}

export const ProductHero: React.FC<ProductHeroProps> = ({
  tag = "Premium Product",
  title,
  subtitle,
  description,
  backgroundImage,
  onQuote,
  brochure,
}) => {
  const bgUrl = backgroundImage ? backgroundImage : null;

  return (
    <section
      className="py-20 bg-bg2 text-secondary relative"
      style={
        bgUrl
          ? {
              backgroundImage: `url(${bgUrl})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
            }
          : {}
      }
    >
      {bgUrl && <div className="absolute inset-0 bg-black bg-opacity-80" />}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <div className="mb-6">
              <span
                className={`inline-block font-semibold px-8 py-2 rounded-full text-lg mb-2 shadow ${
                  bgUrl
                    ? "bg-white/20 text-white backdrop-blur-sm"
                    : "bg-accent text-primary"
                }`}
              >
                {tag}
              </span>
            </div>

            <h1
              className={`text-2xl md:text-5xl font-extrabold leading-tight mb-2 ${
                bgUrl ? "text-white" : "text-accent text-primary"
              }`}
            >
              {title}
              {subtitle && (
                <>
                  <br />
                  <span className={bgUrl ? "text-white" : "text-primary"}>
                    {subtitle}
                  </span>
                </>
              )}
            </h1>

            <p
              className={`text-xl lg:text-2xl ${
                bgUrl ? "text-white" : "text-secondary"
              } mb-8 mt-4 max-w-xl`}
            >
              {description}
            </p>

            <div className="flex gap-4">
              <Button
                size="lg"
                onClick={onQuote}
                className="bg-primary hover:bg-primary/90 px-8 py-3 rounded-lg font-semibold"
              >
                <p className="text-lg">Get Quote</p>
              </Button>
              {brochure && (
                <Button
                  onClick={() => window.open(brochure, "_blank")}
                  variant="outline"
                  size="lg"
                  className="bg-bg2 border border-primary text-secondary hover:bg-bg2 hover:text-secondary px-8 py-3 rounded-lg font-semibold"
                >
                  Brochure
                  <Download className="ml-2" />
                </Button>
              )}
            </div>
          </div>

          <div>
            <div className="bg-bg2 rounded-2xl p-8 shadow-lg border border-bg3 w-full max-w-md mx-auto mt-8">
              <h2 className="text-2xl font-bold mb-6 text-secondary">
                Get Instant Quote
              </h2>
              <form className="space-y-4">
                <Input
                  placeholder="Your Name"
                  className="bg-bg3 border-none text-secondary placeholder:text-secondary/60"
                />
                <Input
                  placeholder="Phone Number"
                  className="bg-bg3 border-none text-secondary placeholder:text-secondary/60"
                />
                <Button
                  type="submit"
                  className="w-full bg-primary hover:bg-primary/90 flex items-center justify-center gap-2 text-primary-foreground font-semibold py-3 rounded-lg"
                >
                  <Send size={20} /> Send Inquiry
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
