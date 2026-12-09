import React, { useEffect, useRef, useState } from "react";
import { PhoneInput } from "@/components/PhoneInput";
import {
  DEFAULT_COUNTRY_ISO,
  detectCountryIso,
  detectVisitorLocation,
  formatPhoneWithCode,
  getCountryName,
} from "@/utils/location";

interface CTASectionProps {
  ctaSection?: {
    title?: string;
    subtitle?: string;
    primaryButton?: string;
    secondaryButton?: string;
    background?: string;
  };
  background?: string;
}

export const CTASection: React.FC<CTASectionProps> = ({
  background = "bg-bg2",
}) => {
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
        form_type: "product_inline_cta_form",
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
    <section className={`${background} py-10 px-4 sm:px-6 lg:px-8`}>
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl p-6 md:p-8 shadow-lg border border-gray-100 text-gray-900">
          <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-5">
            Get Instant Quote
          </h3>

          {submitted ? (
            <div className="text-center py-4">
              <p className="text-green-600 font-semibold text-base">
                Thank You! We'll call you within 30 minutes.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="flex flex-col md:flex-row gap-3 items-stretch md:items-center"
            >
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Your Name"
                className="flex-1 min-w-0 px-4 py-3 bg-gray-100 border border-gray-200 rounded-lg text-gray-900 placeholder-gray-500 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
              />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Your Email"
                className="flex-1 min-w-0 px-4 py-3 bg-gray-100 border border-gray-200 rounded-lg text-gray-900 placeholder-gray-500 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
              />
              <div className="flex-[1.3] min-w-0">
                <PhoneInput
                  countryIso={formData.countryIso}
                  value={formData.phone}
                  onCountryChange={handleCountryChange}
                  onPhoneChange={(phone) =>
                    setFormData((prev) => ({ ...prev, phone }))
                  }
                  required
                  placeholder="Phone Number"
                  selectClassName="px-3 py-3 bg-gray-100 border border-gray-200 rounded-lg text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                  inputClassName="flex-1 min-w-0 px-3 py-3 bg-gray-100 border border-gray-200 rounded-lg text-gray-900 placeholder-gray-500 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="bg-primary hover:bg-primary/90 text-white font-semibold px-6 py-3 rounded-lg transition-colors duration-200 whitespace-nowrap shrink-0 text-sm disabled:opacity-50"
              >
                {loading ? "Sending..." : "Send Inquiry"}
              </button>
            </form>
          )}

          {error && (
            <p className="text-red-600 text-sm mt-3 text-center">{error}</p>
          )}
        </div>
      </div>
    </section>
  );
};
