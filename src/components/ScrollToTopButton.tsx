import React, { useEffect, useState } from "react";
import { ChevronUp } from "lucide-react";

interface ScrollToTopButtonProps {
  scrollOnMount?: boolean;
}

export const ScrollToTopButton: React.FC<ScrollToTopButtonProps> = ({
  scrollOnMount = false,
}) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (scrollOnMount) {
      window.scrollTo(0, 0);
    }
    const handleScroll = () => {
      setVisible(window.pageYOffset > 300);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [scrollOnMount]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {visible && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 z-50 bg-primary hover:bg-primary/90 text-white p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
          aria-label="Scroll to top"
        >
          <ChevronUp size={24} />
        </button>
      )}
    </>
  );
};
