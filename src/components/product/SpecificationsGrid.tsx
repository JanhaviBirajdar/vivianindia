import React from "react";

export interface SpecificationItem {
  label: string;
  value: string;
}

interface SpecificationsGridProps {
  specifications: SpecificationItem[];
}

export const SpecificationsGrid: React.FC<SpecificationsGridProps> = ({
  specifications,
}) => (
  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
    {specifications.map((spec, idx) => (
      <div
        key={idx}
        className="bg-bg2 rounded-xl px-6 py-5 flex justify-between items-center border border-bg3 shadow-sm hover:bg-bg1"
        style={{ minHeight: 68 }}
      >
        <span className="text-secondary text-base font-medium">
          {spec.label}
        </span>
        <span className="text-secondary/75 text-base font-bold text-right">
          {spec.value}
        </span>
      </div>
    ))}
  </div>
);
