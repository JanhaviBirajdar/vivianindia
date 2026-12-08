import React from "react";
import { Link } from "react-router-dom";

interface BlogCTAProps {
  title?: string;
  description?: string;
  buttonText?: string;
  buttonLink?: string;
}

export const BlogCTA: React.FC<BlogCTAProps> = ({
  title = "Looking for Conveyor Solutions?",
  description = "Explore our range of conveyor systems designed for various industries and applications.",
  buttonText = "View Our Products",
  buttonLink = "/telescopic-conveyor",
}) => (
  <div className="mt-12 p-6 bg-bg3 rounded-lg border border-border text-center">
    <h3 className="text-xl font-semibold text-foreground mb-3">{title}</h3>
    <p className="text-muted-foreground mb-4">{description}</p>
    <Link
      to={buttonLink}
      className="inline-flex items-center px-6 py-3 bg-primary text-white font-medium rounded-lg hover:bg-primary/90 transition-colors"
    >
      {buttonText}
    </Link>
  </div>
);
