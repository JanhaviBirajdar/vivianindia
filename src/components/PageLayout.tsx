import React from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

interface PageLayoutProps {
  children: React.ReactNode;
}

export const PageLayout: React.FC<PageLayoutProps> = ({ children }) => (
  <div className="min-h-screen flex flex-col bg-bg1">
    <Navbar />
    <main className="flex-1 w-full">{children}</main>
    <Footer />
  </div>
);
