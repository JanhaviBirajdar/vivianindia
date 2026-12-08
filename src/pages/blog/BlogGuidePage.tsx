import React, { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import type { BuyingGuide } from "@/data/buyingGuides";

const renderInlineLinks = (
  text: string,
  links: [string, string][]
): React.ReactNode => {
  if (!links || !links.length) return text;
  const lower = text.toLowerCase();
  let earliest: { idx: number; len: number; to: string } | null = null;
  for (const [phrase, to] of links) {
    const idx = lower.indexOf(phrase.toLowerCase());
    if (idx !== -1 && (!earliest || idx < earliest.idx)) {
      earliest = { idx, len: phrase.length, to };
    }
  }
  if (!earliest) return text;
  return [
    text.slice(0, earliest.idx),
    <Link
      key={earliest.to + earliest.idx}
      to={earliest.to}
      className="text-primary hover:text-primary/80 font-semibold underline underline-offset-4"
    >
      {text.slice(earliest.idx, earliest.idx + earliest.len)}
    </Link>,
    text.slice(earliest.idx + earliest.len),
  ];
};

interface BlogGuidePageProps {
  guide: BuyingGuide;
}

export const BlogGuidePage: React.FC<BlogGuidePageProps> = ({ guide }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [guide.slug]);

  return (
    <div className="min-h-screen bg-bg2 text-foreground">
      <Helmet>
        <title>{guide.seoTitle}</title>
        <meta name="description" content={guide.metaDescription} />
        <meta name="keywords" content={guide.searchPhrases} />
        <meta property="og:title" content={guide.seoTitle} />
        <meta property="og:description" content={guide.metaDescription} />
        <meta property="og:type" content="article" />
      </Helmet>

      <Navbar />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pt-32">
        <nav className="mb-8">
          <div className="flex items-center space-x-2 text-sm text-foreground">
            <Link to="/" className="hover:text-red-500 transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link to="/blog" className="hover:text-red-500 transition-colors">
              Blog
            </Link>
            <span>/</span>
            <span className="text-red-500">{guide.title}</span>
          </div>
        </nav>

        <div className="mb-8">
          <div className="mb-4">
            <span className="inline-block px-3 py-1 text-sm font-medium bg-primary/10 text-primary rounded-full">
              Buying Guide
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 leading-tight">
            {guide.title}
          </h1>
          <div className="flex items-center space-x-4 text-sm text-foreground">
            <span>December 8, 2026</span>
            <span>•</span>
            <span>2 min read</span>
          </div>
        </div>

        {guide.image && (
          <div className="mb-8">
            <img
              src={guide.image}
              alt={guide.title}
              className="w-full h-64 md:h-80 object-cover rounded-lg bg-bg3"
            />
          </div>
        )}

        <div className="prose prose-lg max-w-none">
          <div className="text-foreground space-y-6">
            <p className="text-lg leading-relaxed">
              {renderInlineLinks(guide.intro, guide.inlineLinks)}
            </p>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mt-10 mb-4">
              Application and layout
            </h2>
            <p className="text-lg leading-relaxed">
              {renderInlineLinks(guide.application, guide.inlineLinks)}
            </p>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mt-10 mb-4">
              Details to share with Vivian
            </h2>
            <p className="text-lg leading-relaxed">
              {renderInlineLinks(guide.details, guide.inlineLinks)}
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-2 text-sm text-foreground/80">
              <span className="font-semibold text-foreground">
                Related Product:
              </span>
              {guide.products.map((product, idx) => (
                <React.Fragment key={product.to}>
                  {idx > 0 && <span>•</span>}
                  <Link
                    to={product.to}
                    className="text-primary hover:text-primary/80 font-semibold underline underline-offset-4"
                  >
                    {product.label}
                  </Link>
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 p-6 bg-bg3 rounded-lg border border-border text-center">
          <h3 className="text-xl font-semibold text-foreground mb-3">
            Discuss Your Loading Requirements
          </h3>
          <p className="text-muted-foreground mb-5">
            Share your site measurements, material details and throughput
            targets with our engineering team.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center px-6 py-3 bg-primary text-white font-medium rounded-lg hover:bg-primary/90 transition-colors"
            >
              Discuss Your Loading Requirements
            </Link>
            {guide.products.map((product) => (
              <Link
                key={product.to}
                to={product.to}
                className="inline-flex items-center px-6 py-3 bg-background border border-border text-foreground font-medium rounded-lg hover:border-primary hover:text-primary transition-colors"
              >
                View {product.label}
              </Link>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};
