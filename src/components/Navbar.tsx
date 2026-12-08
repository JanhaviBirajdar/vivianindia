import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface NavItem {
  name: string;
  href?: string;
  dropdown?: { name: string; href: string }[];
}

const productItems = [
  { name: "Telescopic Conveyor", href: "/telescopic-conveyor" },
  { name: "Multi Utility Conveyor", href: "/multi-utility-conveyor" },
  { name: "Tractor Conveyor", href: "/tractor-conveyor" },
  { name: "Stainless Steel Spiral Gravity Chute", href: "/spiral-gravity-chute" },
  { name: "Gravity Chute Conveyor", href: "/gravity-chute-conveyor" },
  { name: "Mobile Conveyor", href: "/mobile-conveyor" },
  { name: "Incline Decline Belt Conveyor", href: "/incline-decline-conveyor" },
  { name: "Wagon Loading / Unloading", href: "/wagon-loading-unloading" },
  { name: "Crushing & Screening Plant", href: "/crushing-screening-plant" },
  { name: " Slat Chain Conveyor", href: "/chain-conveyor" },
  { name: "Truck Loader", href: "/truck-loader" },
  { name: "Vertical Conveyor", href: "/vertical-conveyor" },
  { name: "Barge Conveyor", href: "/barge-conveyor" },
  { name: "Overband Magnetic Separator", href: "/overband-magnetic-separator" },
  { name: "Bag Diverter", href: "/bag-diverter" },
  { name: "Bag Stacker", href: "/bag-stacker" },
  { name: "Trough Conveyor", href: "/trough-conveyor" },
  { name: "Screw Conveyors", href: "/screw-conveyor" },
  { name: "Bucket Elevator", href: "/bucket-elevator" },
  { name: "Overhead Conveyors", href: "/overhead-conveyors" },
  { name: "Butterfly Conveyor", href: "/butterfly-conveyor" },
];

const videoItems = [
  { name: "Telescopic Conveyor", href: "/telescopic-conveyor-videos" },
  { name: "Multi Utility Conveyor", href: "/multiutility-conveyor-videos" },
  { name: "Mobile Conveyor", href: "/mobile-conveyor-videos" },
  { name: "Wagon Loading/Unloading", href: "/wagon-loading-unloading-videos" },
  { name: "Gravity Chute Conveyor", href: "/gravity-chute-conveyor-videos" },
  { name: "Overhead Conveyor", href: "/overhead-conveyor-videos" },
  { name: "Overband Magnetic Separator", href: "/overband-magnetic-separator-videos" },
  { name: "Incline Decline Conveyor", href: "/incline-decline-conveyor-videos" },
  { name: "Truck Loader", href: "/truck-loader-videos" },
  { name: "Tractor Conveyor", href: "/tractor-conveyor-videos" },
  { name: "Slat Chain Conveyor", href: "/slat-chain-conveyor-videos" },
  { name: "Bag Stacker", href: "/bag-stacker-videos" },
  { name: "Trough Conveyor", href: "/trough-conveyor-videos" },
  {
    name: "SS Spiral Gravity Chute",
    href: "/stainless-steel-spiral-gravity-chute-videos",
  },
  { name: "Bucket Elevator", href: "/bucket-elevator-videos" },
  { name: "Barge/Ship Loading", href: "/barge-ship-loading-videos" },
  { name: "Vertical Conveyor", href: "/vertical-conveyor-videos" },
  { name: "Butterfly Conveyor", href: "/butterfly-conveyor-videos" },
  { name: "Bag Diverter", href: "/bag-diverter-videos" },
  { name: "Other Conveyor", href: "/other-conveyor-videos" },
];

const pricingItems = [
  { name: "Telescopic Conveyor Price", href: "/telescopic-conveyor-price" },
  { name: "Truck Loader Price", href: "/truck-loader-price" },
  { name: "Mobile Conveyor Price", href: "/mobile-conveyor-price" },
  { name: "Bag Stacker Price", href: "/bag-stacker-price" },
  { name: "Multi Utility Conveyor Price", href: "/multi-utility-conveyor-price" },
].sort((a, b) => a.name.localeCompare(b.name));

const guideItems = [
  { name: "Types of Conveyors", href: "/types-of-conveyors" },
  { name: "Special Purpose Conveyor", href: "/special-purpose-conveyor" },
];

const navItems: NavItem[] = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Products", dropdown: productItems },
  { name: "Videos", dropdown: videoItems },
  { name: "Pricing", dropdown: pricingItems },
  { name: "Blog", href: "/blog" },
  { name: "Conveyor Guide", dropdown: guideItems },
  { name: "Contact", href: "/contact" },
];

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [scrollState, setScrollState] = useState<
    Record<string, { canScrollUp: boolean; canScrollDown: boolean }>
  >({});
  const navigate = useNavigate();

  const updateScrollArrows = (name: string) => {
    const el = document.getElementById(`dropdown-${name}`);
    if (el) {
      const canScrollUp = el.scrollTop > 0;
      const canScrollDown = el.scrollTop < el.scrollHeight - el.clientHeight - 1;
      setScrollState((prev) => ({
        ...prev,
        [name]: { canScrollUp, canScrollDown },
      }));
    }
  };

  useEffect(() => {
    if (openDropdown) {
      setTimeout(() => updateScrollArrows(openDropdown), 100);
    }
  }, [openDropdown]);

  return (
    <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-lg border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center">
            <a
              href="/"
              className="text-2xl hover:opacity-80 transition-opacity duration-300 whitespace-nowrap"
            >
              <span className="text-primary font-bold">vivian</span>{" "}
              <span className="text-gray-900 dark:text-gray-800 font-bold">
                conveyors
              </span>
            </a>
          </div>

          <div className="hidden lg:block">
            <div className="ml-4 flex items-center space-x-4">
              {navItems.map((item) =>
                item.dropdown ? (
                  <div key={item.name} className="relative group inline-block">
                    <button className="text-foreground hover:text-primary transition-colors duration-300 px-2 py-2 text-sm font-medium flex items-center whitespace-nowrap">
                      {item.name}
                      <svg
                        className="ml-1 w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    </button>

                    <div
                      className={`absolute left-1/2 transform -translate-x-1/2 ${
                        item.name === "Products"
                          ? "w-[960px]"
                          : item.name === "Videos"
                            ? "w-[720px]"
                            : "w-[480px]"
                      } mt-2 bg-background border border-border rounded-lg shadow-lg opacity-0 group-hover:opacity-100 group-hover:visible invisible transition-all duration-200 z-50`}
                    >
                      <div
                        className={`grid ${
                          item.name === "Products"
                            ? "grid-cols-4"
                            : item.name === "Videos"
                              ? "grid-cols-3"
                              : "grid-cols-2"
                        } gap-1 p-6`}
                      >
                        {item.dropdown.map((sub) => (
                          <a
                            key={sub.name}
                            href={sub.href}
                            className="block px-3 py-2 text-foreground hover:bg-primary/10 hover:text-primary text-sm font-medium rounded-md transition-colors duration-200 border-b border-border/30 last:border-b-0"
                          >
                            {sub.name}
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <a
                    key={item.name}
                    href={item.href}
                    className="text-foreground hover:text-primary transition-colors duration-300 px-2 py-2 text-sm font-medium whitespace-nowrap"
                  >
                    {item.name}
                  </a>
                )
              )}
            </div>
          </div>

          <div className="hidden lg:flex items-center gap-2">
            <Button
              onClick={() => navigate("/contact")}
              className="bg-primary hover:bg-primary/90 text-white px-4 py-2 whitespace-nowrap"
            >
              Get Quote
            </Button>
          </div>

          <div className="lg:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => {
                setMobileOpen(!mobileOpen);
                if (mobileOpen) setOpenDropdown(null);
              }}
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </Button>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-card/95 backdrop-blur-lg border-b border-border">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navItems.map((item) => {
              const state = scrollState[item.name];
              return item.dropdown ? (
                <div key={item.name} className="relative">
                  <button
                    className="w-full text-left text-foreground hover:text-primary block px-3 py-2 text-base font-medium transition-colors duration-300 flex items-center justify-between"
                    onClick={() =>
                      setOpenDropdown((prev) =>
                        prev === item.name ? null : item.name
                      )
                    }
                  >
                    {item.name}
                    <svg
                      className="ml-2 w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </button>

                  {openDropdown === item.name && (
                    <div className="relative">
                      <div
                        id={`dropdown-${item.name}`}
                        className="pl-3 pb-2 max-h-[240px] overflow-y-auto"
                        onScroll={() => updateScrollArrows(item.name)}
                        onLoad={() => updateScrollArrows(item.name)}
                      >
                        {item.dropdown.map((sub) => (
                          <a
                            key={sub.name}
                            href={sub.href}
                            className="block px-3 py-2 text-foreground hover:bg-primary/10 hover:text-primary text-base font-medium rounded-lg transition-colors duration-200"
                            onClick={() => setMobileOpen(false)}
                          >
                            {sub.name}
                          </a>
                        ))}
                      </div>

                      {state?.canScrollUp && (
                        <button
                          onClick={(e) => {
                            e.preventDefault();
                            document
                              .getElementById(`dropdown-${item.name}`)
                              ?.scrollBy({ top: -240, behavior: "smooth" });
                          }}
                          className="absolute top-0 right-2 bg-primary/80 text-white rounded-full p-1 shadow-lg hover:bg-primary transition-colors"
                        >
                          <svg
                            className="w-5 h-5"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M5 15l7-7 7 7"
                            />
                          </svg>
                        </button>
                      )}

                      {state?.canScrollDown && (
                        <button
                          onClick={(e) => {
                            e.preventDefault();
                            document
                              .getElementById(`dropdown-${item.name}`)
                              ?.scrollBy({ top: 240, behavior: "smooth" });
                          }}
                          className="absolute bottom-0 right-2 bg-primary/80 text-white rounded-full p-1 shadow-lg hover:bg-primary transition-colors"
                        >
                          <svg
                            className="w-5 h-5"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M19 9l-7 7-7-7"
                            />
                          </svg>
                        </button>
                      )}
                    </div>
                  )}
                </div>
              ) : (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-foreground hover:text-primary block px-3 py-2 text-base font-medium transition-colors duration-300"
                  onClick={() => setMobileOpen(false)}
                >
                  {item.name}
                </a>
              );
            })}

            <div className="px-3 py-2">
              <Button
                onClick={() => {
                  setMobileOpen(false);
                  navigate("/contact");
                  window.scrollTo(0, 0);
                }}
                variant="default"
                size="sm"
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                Get Quote
              </Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};
