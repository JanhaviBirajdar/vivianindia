import React from "react";
import { PageLayout } from "@/components/PageLayout";
import { Helmet } from "react-helmet-async";
import { PricingGridSection } from "@/components/pricing/PricingGridSection";

export const MultiUtilityConveyorPricePage: React.FC = () => {
  const t = [
    {
      video:
        "https://vivianconveyors.in/wp-content/uploads/2025/04/Cashew-nut-Multiutility-conveyor.mp4",
      image: null,
      header:
        "Multiutility or Butterfly Price Starting From 3,25,000 (negotiable)",
      items: [
        "Material Moved : Cashewnut Bags",
        "Design : Multiutilty / Butterfly Conveyor",
        "Type Of Conveyor : Double Boom Conveyor /Two Boom Conveyor",
        "Height Adjustment : Both Side Hydraulic",
        "Total Length Boom 1 : 5 Meter",
        "Total Length Boom 2 : 3 Meter",
        "Total Length : 8 Meter",
        "Stacking Height Boom 1 : 4 Meter",
        "Stacking Height Boom 2: 2 Meter",
        "Type Belt : Cheveron Belt",
        "Belt Width : 650mm",
        "Frequency : 50",
        "Material used to build : Mild Steel",
        "Capacity : 1000+ Bags Per Hour",
        "Max weight of material in Kg : 100 Kg",
        "Material moved : Raw Cashew nut bags",
        "Phase : 3 Phase",
        "Movement System : Portable Mounted On Wheels",
        "Voltage : 440",
        "Client Problem : Time required to load a truck",
        "Labour Saved : 5",
        "Supply Address : Dhamdachi, Valsad, Gujrat, India 396001",
      ],
    },
    {
      video:
        "https://vivianconveyors.in/wp-content/uploads/2025/04/videoplayback-19.mp4",
      image: null,
      header:
        "Multiutility or Butterfly Price Starting From 4,50,000 (negotiable)",
      items: [
        "Material Moved : Rice Bran Bags",
        "Design : Multiutilty / Butterfly Conveyor",
        "Type Of Conveyor : Double Boom Conveyor /Two Boom Conveyor",
        "Height Adjustment : Both Side Hydraulic",
        "Total Length Boom 1 : 7 Meter",
        "Total Length Boom 2 : 5 Meter",
        "Total Length : 12 Meter",
        "Stacking Height Boom 1 : 5 Meter",
        "Stacking Height Boom 2: 3 Meter",
        "Type Belt : Cheveron Belt",
        "Belt Width : 650mm",
        "Frequency : 50",
        "Material used to build : Mild Steel",
        "Capacity : 1000+ Bags Per Hour",
        "Max weight of material in Kg : 100 Kg",
        "Material moved : Rice Bran Bags",
        "Phase : 3 Phase",
        "Movement System : Portable Mounted On Wheels",
        "Voltage : 440",
        "Client Problem : Time required to load a truck",
        "Labour Saved : 8",
        "Supply Address : Harnia Jagron, Ludhinana, Punjab India 142026",
      ],
    },
    {
      video:
        "https://vivianconveyors.in/wp-content/uploads/2025/04/Multi-Utility-Conveyor-2.mp4",
      image: null,
      header:
        "Multiutility or Butterfly Price Starting From 3,50,000 (negotiable)",
      items: [
        "Material Moved : Poultry Feed Bags",
        "Design : Multiutilty / Butterfly Conveyor",
        "Type Of Conveyor : Double Boom Conveyor /Two Boom Conveyor",
        "Height Adjustment : Both Side Hydraulic",
        "Total Length Boom 1 : 6 Meter",
        "Total Length Boom 2 : 4 Meter",
        "Total Length : 10 Meter",
        "Stacking Height Boom 1 : 4.5 Meter",
        "Stacking Height Boom 2: 2.5 Meter",
        "Type Belt : Cheveron Belt",
        "Belt Width : 650mm",
        "Frequency : 50",
        "Material used to build : Mild Steel",
        "Capacity : 1000+ Bags Per Hour",
        "Max weight of material in Kg : 100 Kg",
        "Material moved : Animal feed Bag",
        "Phase : 3 Phase",
        "Movement System : Portable Mounted On Wheels",
        "Voltage : 440",
        "Client Problem : Time required to load a truck",
        "Labour Saved : 6",
        "Supply Address : Industrial Area, Distrct Sangareddy, Zaheerabad, Telangana, India- 502228",
      ],
    },
    {
      video:
        "https://vivianconveyors.in/wp-content/uploads/2025/04/videoplayback-20.mp4",
      image: null,
      header:
        "Multiutility or Butterfly Price Starting From 5,00,000 (negotiable)",
      items: [
        "Material Moved : Helmet Conveyor",
        "Design : Multiutilty / Butterfly Conveyor",
        "Type Of Conveyor : Double Boom Conveyor /Two Boom Conveyor",
        "Height Adjustment : Both Side Hydraulic",
        "Total Length Boom 1 : 6 Meter",
        "Total Length Boom 2 : 6 Meter",
        "Total Length : 12 Meter",
        "Stacking Height Boom 1 : 5 Meter",
        "Stacking Height Boom 2: 5 Meter",
        "Type Belt : Cheveron Belt",
        "Belt Width : 650mm",
        "Frequency : 50",
        "Material used to build : Mild Steel",
        "Capacity : 1000+ Boxes Per Hour",
        "Max weight of material in Kg : 100 Kg",
        "Material moved : Box Conveyor",
        "Phase : 3 Phase",
        "Movement System : Portable Mounted On Wheels",
        "Voltage : 440",
        "Client Problem : Time required to load a truck",
        "Labour Saved : 8",
        "Supply Address : Industrial Estate, Udyambag, Belgaum, Karnataka, India 590008",
      ],
    },
    {
      video:
        "https://vivianconveyors.in/wp-content/uploads/2025/04/Multi-Utility-Conveyor-1.mp4",
      image: null,
      header:
        "Multiutility or Butterfly Price Starting From 5,00,000 (negotiable)",
      items: [
        "Material Moved : Lubricant & Oil Boxes",
        "Design : Multiutilty / Butterfly Conveyor",
        "Type Of Conveyor : Double Boom Conveyor /Two Boom Conveyor",
        "Height Adjustment : Both Side Hydraulic",
        "Total Length Boom 1 : 7 Meter",
        "Total Length Boom 2 : 6 Meter",
        "Total Length : 13 Meter",
        "Stacking Height Boom 1 : 6 Meter",
        "Stacking Height Boom 2: 4 Meter",
        "Type Belt : Cheveron Belt",
        "Belt Width : 650mm",
        "Frequency : 50",
        "Material used to build : Mild Steel",
        "Capacity : 1000+ Bags Per Hour",
        "Max weight of material in Kg : 100 Kg",
        "Material moved : Lubricant and Greases Box",
        "Phase : 3 Phase",
        "Movement System : Portable Mounted On Wheels",
        "Voltage : 440",
        "Client Problem : Time required to load a truck",
        "Labour Saved : 10",
        "Supply Address : Kalyan Badlapur Road, Ambernath, Maharashtra, India 421505",
      ],
    },
  ];
  return (
    <PageLayout>
      <Helmet>
        <title>
          Multiutility or Butterfly Conveyor Price - VIVIAN CONVEYORS INDIA
        </title>
        <meta
          name="description"
          content="Price Starting From 3,25,000 (Negotiable). Multiutility / Butterfly conveyor with double boom, hydraulic height adjustment. Real customer case studies with videos."
        />
        <meta
          name="keywords"
          content="Multiutility conveyor price, Butterfly conveyor price, multi utility conveyor price"
        />
      </Helmet>
      <main>
        <PricingGridSection
          data={t}
          title="Multi Utility Conveyor Pricing"
          subtitle="Premium butterfly conveyors combining truck loading and stacking functions. Features dual boom systems with 360-degree rotation for maximum versatility and efficiency."
        />
      </main>
    </PageLayout>
  );
};
