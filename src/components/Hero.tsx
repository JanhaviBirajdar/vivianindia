import React, { useEffect, useRef, useState } from "react";
import { ArrowRight, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PhoneInput } from "@/components/PhoneInput";
import {
  DEFAULT_COUNTRY_ISO,
  detectCountryIso,
  detectVisitorLocation,
  formatPhoneWithCode,
  getCountryName,
} from "@/utils/location";
import heroConveyorImg from "@/assets/hero-conveyor.jpg";

export const Hero: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    countryIso: DEFAULT_COUNTRY_ISO,
    phone: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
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
        form_type: "homepage_hero_form",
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
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0 z-0">
        <img
          src={heroConveyorImg}
          alt="Industrial conveyor system"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/85 via-background/50 to-background/20" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/30 to-background/70" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight">
                <span className="block text-foreground/80 text-2xl md:text-3xl font-medium mb-2">
                  THE FUTURE OF MATERIAL HANDLING IS{" "}
                  <span className="md:block md:text-center">AT</span>
                </span>
                <span className="font-bold text-primary">vivian</span>{" "}
                <span className="text-foreground font-normal">conveyors</span>
              </h1>
              <p className="text-lg md:text-xl text-foreground/90 max-w-xl leading-relaxed">
                We have been very successful in different market segments.
                Implementing material handling automation within distribution
                centres, warehouses, factories, ports, processing plants, and
                food industries requires expertise and system integration.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                onClick={() => window.open("/contact", "_blank")}
                size="xl"
                type="button"
                className="group min-w-[180px] w-auto flex items-center justify-center hover:border-white border-2 transition-transform duration-300 px-8 py-4 bg-primary hover:bg-primary/90"
              >
                <ArrowRight
                  className="mr-3 group-hover:translate-x-1 transition-transform duration-300"
                  size={20}
                />
                <span className="text-lg font-semibold">Get Quote</span>
              </Button>
              <Button
                onClick={() =>
                  window.open(
                    "https://vivianconveyors.in/wp-content/uploads/2022/02/Brochure-New-1-2.pdf",
                    "_blank"
                  )
                }
                variant="hero"
                size="xl"
                className="group min-w-[200px] w-auto flex items-center justify-center px-8 py-4"
              >
                <Download
                  className="mr-3 group-hover:scale-110 transition-transform duration-300"
                  size={20}
                />
                <span className="text-lg font-semibold flex items-center">
                  Brochure
                </span>
              </Button>
            </div>

            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-border/30">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">25+</div>
                <div className="text-sm text-foreground">Years Experience</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">10000+</div>
                <div className="text-sm text-foreground">Projects Completed</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">15+</div>
                <div className="text-sm text-foreground">Countries Served</div>
              </div>
            </div>
          </div>

          <div className="lg:ml-auto">
            <div className="bg-card/40 backdrop-blur-lg rounded-2xl p-8 border border-border/30 shadow-elegant">
              <h3 className="text-2xl font-bold text-foreground mb-6">
                CONTACT US
              </h3>
              {submitted ? (
                <div className="text-center py-8">
                  <div className="bg-green-500 rounded-full p-4 w-20 h-20 mx-auto mb-4 flex items-center justify-center">
                    <svg
                      className="w-10 h-10 text-white"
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
                  <h4 className="text-white font-semibold text-xl mb-2">
                    Thank You!
                  </h4>
                  <p className="text-foreground/80">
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
                    placeholder="Your Name"
                    required
                    className="w-full px-4 py-3 bg-input/50 border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300"
                  />
                  <PhoneInput
                    countryIso={formData.countryIso}
                    value={formData.phone}
                    onCountryChange={handleCountryChange}
                    onPhoneChange={(phone) =>
                      setFormData((prev) => ({ ...prev, phone }))
                    }
                    required
                    placeholder="Your Phone"
                    selectClassName="px-3 py-3 bg-input/50 border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300"
                    inputClassName="flex-1 min-w-0 px-4 py-3 bg-input/50 border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300"
                  />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Your Email"
                    className="w-full px-4 py-3 bg-input/50 border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300"
                  />
                  <Button
                    type="submit"
                    size="xl"
                    disabled={loading}
                    className="w-full rounded-lg bg-primary hover:bg-primary/90 text-primary-foreground disabled:opacity-50"
                  >
                    {loading ? "Submitting..." : "Get Quote"}
                  </Button>
                  {error && (
                    <p className="text-red-500 text-sm text-center">{error}</p>
                  )}
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-primary rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </section>
  );
};
