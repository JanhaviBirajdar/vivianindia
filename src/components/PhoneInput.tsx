import React, { useEffect, useRef, useState } from "react";
import { ChevronDown, Search } from "lucide-react";
import { COUNTRY_CODES } from "@/utils/location";

interface PhoneInputProps {
  countryIso: string;
  value: string;
  onCountryChange: (iso: string) => void;
  onPhoneChange: (phone: string) => void;
  selectClassName?: string;
  inputClassName?: string;
  placeholder?: string;
  required?: boolean;
}

export const PhoneInput: React.FC<PhoneInputProps> = ({
  countryIso,
  value,
  onCountryChange,
  onPhoneChange,
  selectClassName = "",
  inputClassName = "",
  placeholder = "98765 43210",
  required = false,
}) => {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const containerRef = useRef<HTMLDivElement | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  const selected =
    COUNTRY_CODES.find((c) => c.iso === countryIso) ?? COUNTRY_CODES[0];

  const filtered = COUNTRY_CODES.filter((c) => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return (
      c.name.toLowerCase().includes(q) ||
      c.iso.toLowerCase().includes(q) ||
      c.code.includes(q.replace(/^\+?/, "+"))
    );
  });

  useEffect(() => {
    if (!open) return;
    searchInputRef.current?.focus();
    const handleOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
        setSearch("");
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, [open]);

  const handleSelect = (iso: string) => {
    onCountryChange(iso);
    setOpen(false);
    setSearch("");
  };

  const handlePhoneInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    if (/^[0-9\-\s()]*$/.test(val)) {
      onPhoneChange(val);
    }
  };

  return (
    <div className="flex gap-2">
      <div className="relative" ref={containerRef}>
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-label={`Country code: ${selected.name} ${selected.code}`}
          className={`flex items-center gap-1 whitespace-nowrap ${selectClassName}`}
        >
          <span>{selected.code}</span>
          <ChevronDown className="w-4 h-4 opacity-70" />
        </button>

        {open && (
          <div className="absolute z-50 top-full left-0 mt-1 w-64 max-h-72 overflow-hidden rounded-lg border border-border bg-popover text-popover-foreground shadow-2xl flex flex-col">
            <div className="flex items-center gap-2 px-3 py-2 border-b border-border">
              <Search className="w-4 h-4 text-muted-foreground shrink-0" />
              <input
                ref={searchInputRef}
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Escape") {
                    setOpen(false);
                    setSearch("");
                  }
                  if (e.key === "Enter") {
                    e.preventDefault();
                    if (filtered[0]) handleSelect(filtered[0].iso);
                  }
                }}
                placeholder="Search country"
                className="w-full bg-transparent text-popover-foreground placeholder-muted-foreground text-sm focus:outline-none"
              />
            </div>

            <ul role="listbox" className="overflow-y-auto">
              {filtered.length === 0 ? (
                <li className="px-3 py-3 text-sm text-muted-foreground">
                  No countries found
                </li>
              ) : (
                filtered.map((c) => (
                  <li key={c.iso}>
                    <button
                      type="button"
                      role="option"
                      aria-selected={c.iso === selected.iso}
                      onClick={() => handleSelect(c.iso)}
                      className={`w-full flex items-center justify-between gap-3 px-3 py-2 text-sm text-left transition-colors hover:bg-accent hover:text-accent-foreground ${
                        c.iso === selected.iso
                          ? "bg-accent text-accent-foreground font-medium"
                          : "text-popover-foreground"
                      }`}
                    >
                      <span className="truncate">{c.name}</span>
                      <span className="text-muted-foreground shrink-0">
                        {c.code}
                      </span>
                    </button>
                  </li>
                ))
              )}
            </ul>
          </div>
        )}
      </div>

      <input
        type="tel"
        name="phone"
        value={value}
        onChange={handlePhoneInput}
        required={required}
        pattern="[0-9\-\s()]{6,15}"
        minLength={6}
        maxLength={15}
        placeholder={placeholder}
        title="Please enter a valid phone number (6-15 digits)"
        className={inputClassName}
      />
    </div>
  );
};
