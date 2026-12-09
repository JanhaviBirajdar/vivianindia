import React, { useEffect, useRef, useState } from "react";
import { Download, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LazyVideo } from "@/components/LazyVideo";
import { PhoneInput } from "@/components/PhoneInput";
import {
  DEFAULT_COUNTRY_ISO,
  detectCountryIso,
  detectVisitorLocation,
  formatPhoneWithCode,
  getCountryName,
} from "@/utils/location";

const DEFAULT_BROCHURE_URL =
  "https://vivianconveyors.in/wp-content/uploads/2022/02/Brochure-New-1-2.pdf";

interface ProductHeroProps {
  tag?: string;
  title: string;
  subtitle?: string;
  description?: string;
  backgroundImage?: string;
  video?: string;
  onQuote?: () => void;
  brochure?: string;
  onDemo?: () => void;
  features?: unknown;
  ctaText?: string;
  secondaryCtaText?: string;
}

export const ProductHero: React.FC<ProductHeroProps> = ({
  tag = "Premium Product",
  title,
  subtitle,
  backgroundImage,
  video,
  brochure,
}) => {
  const bgUrl = backgroundImage ? backgroundImage : null;
  const brochureUrl = brochure || DEFAULT_BROCHURE_URL;

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    countryIso: DEFAULT_COUNTRY_ISO,
    phone: "",
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const detectedIsoRef = useRef(DEFAULT_COUNTRY_ISO);
  const userChangedCountryRef = useRef(false);

  useEffect(() => {
    let cancelled = false;
    detectCountryIso().then((iso) => {
      if (cancelled) return;
      detectedIsoRef.current = iso;
      if (!userChangedCountryRef.current) {
        setFormData((prev) => ({ ...prev, countryIso: iso }));
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCountryChange = (iso: string) => {
    userChangedCountryRef.current = true;
    setFormData((prev) => ({ ...prev, countryIso: iso }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const visitorLoc = await detectVisitorLocation();
      const payload = {
        name: formData.name,
        email: formData.email,
        phone: formatPhoneWithCode(formData.countryIso, formData.phone),
        country: getCountryName(formData.countryIso) || visitorLoc.country,
        city: visitorLoc.city,
        region: visitorLoc.region,
        location: visitorLoc.location,
        ...(visitorLoc.latitude !== undefined
          ? { latitude: visitorLoc.latitude }
          : {}),
        ...(visitorLoc.longitude !== undefined
          ? { longitude: visitorLoc.longitude }
          : {}),
        source: window.location.hostname,
        form_type: "product_hero_form",
        page_location: window.location.href,
      };

      const res = await fetch(
        "https://phpstack-1388111-5866395.cloudwaysapps.com/api/submissions",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );
      if (!res.ok) throw new Error("Failed to submit form");
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        userChangedCountryRef.current = false;
        setFormData({
          name: "",
          email: "",
          countryIso: detectedIsoRef.current,
          phone: "",
        });
      }, 3000);
    } catch (err) {
      console.error("Form submission error:", err);
      setError("Failed to submit form. Please try again or call us directly.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      className="pt-28 pb-16 bg-neutral-900 text-white relative overflow-hidden"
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
      <div className="absolute inset-0 bg-black/75" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="inline-block font-semibold px-6 py-2 rounded-full text-sm md:text-base bg-white/20 text-white backdrop-blur-sm shadow">
                {tag}
              </span>
            </div>

            <h1 className="text-3xl md:text-5xl font-extrabold leading-tight text-white">
              {title}
              {subtitle && (
                <>
                  {" "}
                  <span className="text-white">{subtitle}</span>
                </>
              )}
            </h1>

            {(video || bgUrl) && (
              <div className="relative aspect-video w-full max-w-xl rounded-2xl overflow-hidden shadow-2xl border border-white/15 bg-black">
                {video ? (
                  <LazyVideo
                    video={video}
                    image={bgUrl || undefined}
                    alt={title}
                    className="w-full h-full object-cover"
                    videoStart={0}
                    videoEnd={8}
                  />
                ) : (
                  <img
                    src={bgUrl!}
                    alt={title}
                    className="w-full h-full object-cover"
                  />
                )}
              </div>
            )}
          </div>

          <div className="lg:col-span-5">
            <div className="w-full max-w-md mx-auto">
              <div className="bg-white rounded-2xl p-8 shadow-2xl text-gray-900">
                <h2 className="text-2xl font-bold mb-6 text-gray-900">
                  Get Instant Quote
                </h2>

                {submitted ? (
                  <div className="text-center py-8">
                    <div className="bg-green-500 rounded-full p-3 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                      <svg
                        className="w-8 h-8 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </div>
                    <h4 className="text-gray-900 font-semibold text-lg mb-2">
                      Thank You!
                    </h4>
                    <p className="text-gray-600 text-sm">
                      We'll call you within 30 minutes
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="Your Name"
                      className="w-full px-4 py-3 bg-gray-100 border border-gray-200 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                    />
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Your Email"
                      className="w-full px-4 py-3 bg-gray-100 border border-gray-200 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                    />
                    <PhoneInput
                      countryIso={formData.countryIso}
                      value={formData.phone}
                      onCountryChange={handleCountryChange}
                      onPhoneChange={(phone) =>
                        setFormData((prev) => ({ ...prev, phone }))
                      }
                      required
                      placeholder="Phone Number"
                      selectClassName="px-3 py-3 bg-gray-100 border border-gray-200 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                      inputClassName="flex-1 min-w-0 px-4 py-3 bg-gray-100 border border-gray-200 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                    />
                    <Button
                      type="submit"
                      disabled={loading}
                      className="w-full bg-primary hover:bg-primary/90 flex items-center justify-center gap-2 text-primary-foreground font-semibold py-6 rounded-lg text-base disabled:opacity-50"
                    >
                      <Send size={18} />
                      {loading ? "Submitting..." : "Send Inquiry"}
                    </Button>
                    {error && (
                      <p className="text-red-600 text-sm text-center">
                        {error}
                      </p>
                    )}
                  </form>
                )}
              </div>

              <button
                type="button"
                onClick={() => window.open(brochureUrl, "_blank")}
                className="mt-4 w-full bg-white hover:bg-gray-100 text-gray-900 font-semibold py-3.5 px-6 rounded-xl shadow-lg flex items-center justify-center gap-2 transition-colors"
              >
                <span>Download Brochure</span>
                <Download size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
