import React, { useEffect, useRef, useState } from "react";
import { MessageCircle, Phone, Send, X } from "lucide-react";
import { PhoneInput } from "@/components/PhoneInput";
import {
  DEFAULT_COUNTRY_ISO,
  detectCountryIso,
  detectVisitorLocation,
  formatPhoneWithCode,
  getCountryName,
} from "@/utils/location";

export const StickyContactWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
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
        form_type: "sticky_contact_form",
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
        setIsOpen(false);
      }, 3000);
    } catch (err) {
      console.error("Form submission error:", err);
      setError("Failed to submit form. Please try again or call us directly.");
    } finally {
      setLoading(false);
    }
  };

  const toggleOpen = () => setIsOpen((prev) => !prev);

  return (
    <>
      {!isOpen && (
        <div className="fixed right-0 top-1/2 transform -translate-y-1/2 z-50">
          <button
            onClick={toggleOpen}
            className="bg-primary hover:bg-[#d12929] text-white px-0 py-16 rounded-l-sm shadow-lg transition-all duration-1100 flex flex-col items-center justify-center group w-7 animate-pulse"
            aria-label="Contact Us"
          >
            <div className="text-xs font-semibold tracking-tighter whitespace-nowrap transform rotate-90 leading-none">
              CONTACT US
            </div>
          </button>
        </div>
      )}

      <div className="fixed bottom-6 right-6 z-50">
        <button
          onClick={toggleOpen}
          className="bg-primary hover:bg-primary text-white p-4 rounded-full shadow-lg transition-all duration-300 hover:scale-110 flex items-center justify-center"
          aria-label="Contact Us"
        >
          {isOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <MessageCircle className="w-6 h-6" />
          )}
        </button>
      </div>

      <div
        className={`fixed bottom-0 right-0 z-40 transition-transform duration-300 ease-in-out ${
          isOpen ? "transform translate-x-0" : "transform translate-x-full"
        }`}
      >
        <div className="bg-gray-900 border-l border-gray-700 shadow-2xl w-80 h-screen overflow-y-auto">
          <div className="bg-red-500 p-4 text-white">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <Phone className="w-5 h-5 mr-2" />
                <h3 className="font-semibold">Quick Contact</h3>
              </div>
              <button
                onClick={toggleOpen}
                className="text-white hover:text-gray-200 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-sm text-primary mt-1">Get instant quote</p>
          </div>

          <div className="p-6">
            {submitted ? (
              <div className="text-center py-8">
                <div className="bg-green-500 rounded-full p-3 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <Send className="w-8 h-8 text-white" />
                </div>
                <h4 className="text-white font-semibold text-lg mb-2">
                  Thank You!
                </h4>
                <p className="text-gray-300 text-sm">
                  We'll call you within 30 minutes
                </p>
              </div>
            ) : error ? (
              <div className="text-center py-8">
                <div className="bg-red-500 rounded-full p-3 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <X className="w-8 h-8 text-white" />
                </div>
                <h4 className="text-white font-semibold text-lg mb-2">Error</h4>
                <p className="text-gray-300 text-sm mb-4">{error}</p>
                <button
                  onClick={() => setError(null)}
                  className="text-red-500 hover:text-red-400 text-sm font-medium"
                >
                  Try Again
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-white font-medium mb-2 text-sm">
                    Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-primary transition-colors text-sm"
                    placeholder="Your full name"
                  />
                </div>

                <div>
                  <label className="block text-white font-medium mb-2 text-sm">
                    Phone *
                  </label>
                  <PhoneInput
                    countryIso={formData.countryIso}
                    value={formData.phone}
                    onCountryChange={handleCountryChange}
                    onPhoneChange={(phone) =>
                      setFormData((prev) => ({ ...prev, phone }))
                    }
                    required
                    placeholder="98765 43210"
                    selectClassName="px-2 py-2 bg-gray-800 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-primary transition-colors text-sm"
                    inputClassName="flex-1 min-w-0 px-3 py-2 bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-primary transition-colors text-sm"
                  />
                </div>

                <div>
                  <label className="block text-white font-medium mb-2 text-sm">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-primary transition-colors text-sm"
                    placeholder="you@example.com"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-primary hover:bg-primary text-white font-semibold py-3 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <>
                      <svg
                        className="animate-spin h-4 w-4 mr-2"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        />
                      </svg>
                      Submitting...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4 mr-2" />
                      Get Instant Quote
                    </>
                  )}
                </button>
              </form>
            )}

            <div className="mt-6 pt-6 border-t border-gray-700">
              <div className="space-y-3">
                <div className="flex items-center text-gray-300" />
                <div className="bg-gray-800 rounded-lg p-3">
                  <p className="text-xs text-gray-400 mb-1">Why choose us?</p>
                  <ul className="text-xs text-gray-300 space-y-1">
                    <li>• 25+ years experience</li>
                    <li>• Custom solutions</li>
                    <li>• Pan-India support</li>
                    <li>• Competitive pricing</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30"
          onClick={toggleOpen}
        />
      )}
    </>
  );
};
