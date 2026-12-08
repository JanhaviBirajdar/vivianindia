import React, { useEffect } from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { ProductShowcase } from "@/components/ProductShowcase";
import { Industries } from "@/components/Industries";
import { HowWeWork } from "@/components/HowWeWork";
import { Footer } from "@/components/Footer";

export const HomePage: React.FC = () => {
  useEffect(() => {
    if (window.location.hash) {
      setTimeout(() => {
        const el = document.querySelector(window.location.hash);
        el?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    }
  }, [window.location.hash]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <ProductShowcase />
      <Industries />
      <HowWeWork />
      <Footer />
    </div>
  );
};
