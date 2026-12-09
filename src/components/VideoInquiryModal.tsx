import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import {
  DEFAULT_COUNTRY_ISO,
  detectCountryIso,
  detectVisitorLocation,
  formatPhoneWithCode,
  getCountryName,
} from "@/utils/location";

interface VideoInquiryModalProps {
  open: boolean;
  onClose: () => void;
}

export const VideoInquiryModal: React.FC<VideoInquiryModalProps> = ({
  open,
  onClose,
}) => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [countryIso, setCountryIso] = useState(DEFAULT_COUNTRY_ISO);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    let cancelled = false;
    detectCountryIso().then((iso) => {
      if (!cancelled) setCountryIso(iso);
    });
    return () => {
      cancelled = true;
    };
  }, [open]);

  if (!open) return null;

  const handleClose = () => {
    setSubmitted(false);
    setError(null);
    onClose();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const visitorLoc = await detectVisitorLocation();
      const iso = visitorLoc.countryIso || countryIso;
      const trimmedPhone = phone.trim();
      const formattedPhone = trimmedPhone.startsWith("+")
        ? trimmedPhone
        : formatPhoneWithCode(iso, trimmedPhone);

      const payload = {
        name,
        email: "",
        phone: formattedPhone,
        country: visitorLoc.country || getCountryName(iso),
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
        form_type: "video_close_popup_form",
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
        setName("");
        setPhone("");
        onClose();
      }, 2500);
    } catch (err) {
      console.error("Form submission error:", err);
      setError("Failed to submit form. Please try again or call us directly.");
    } finally {
      setLoading(false);
    }
  };

  return createPortal(
    <div
      className="fixed inset-0 bg-black/70 z-[10001] flex items-center justify-center p-4"
      onClick={handleClose}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8 relative text-gray-900"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close"
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <h3 className="text-xl md:text-2xl font-bold text-gray-900 text-center mb-2">
          Interested in Our Conveyors?
        </h3>
        <p className="text-sm text-gray-500 text-center mb-6">
          Get a free quote from our experts within 30 minutes
        </p>

        {submitted ? (
          <div className="text-center py-6">
            <h4 className="text-green-600 font-semibold text-lg mb-1">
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
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              placeholder="Your Name"
              className="w-full px-4 py-3 bg-gray-100 border border-gray-200 rounded-lg text-gray-900 placeholder-gray-500 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
            />
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
              placeholder="Your Phone"
              className="w-full px-4 py-3 bg-gray-100 border border-gray-200 rounded-lg text-gray-900 placeholder-gray-500 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
            />
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-primary hover:bg-primary/90 text-white font-semibold py-3.5 rounded-lg transition-colors text-sm disabled:opacity-50"
            >
              {loading ? "Submitting..." : "Get Quote"}
            </button>
            {error && (
              <p className="text-red-600 text-sm text-center">{error}</p>
            )}
          </form>
        )}
      </div>
    </div>,
    document.body
  );
};
