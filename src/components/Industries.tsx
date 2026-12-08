import React from "react";
import { Building2, ChefHat, Factory, Package, Ship, Warehouse } from "lucide-react";
import { Card } from "@/components/ui/card";
import warehouseImg from "@/assets/warehouse.jpg";
import portsImg from "@/assets/ports.jpg";

export const Industries: React.FC = () => {
  const industries = [
    {
      icon: <Warehouse size={40} />,
      title: "Distribution Centre",
      description:
        "Advanced conveyor systems for efficient distribution center operations with automated sorting and packaging solutions.",
      image: warehouseImg,
      features: ["Automated Sorting", "High-Speed Processing", "Real-time Tracking"],
    },
    {
      icon: <Building2 size={40} />,
      title: "Warehouses",
      description:
        "Comprehensive warehouse automation solutions to optimize storage, retrieval, and inventory management.",
      image: warehouseImg,
      features: [
        "Storage Optimization",
        "Inventory Management",
        "Quick Retrieval",
      ],
    },
    {
      icon: <Factory size={40} />,
      title: "Factories",
      description:
        "Industrial conveyor systems designed for manufacturing environments with heavy-duty reliability.",
      image: warehouseImg,
      features: [
        "Heavy-Duty Design",
        "Production Line Integration",
        "Quality Control",
      ],
    },
    {
      icon: <Ship size={40} />,
      title: "Ports",
      description:
        "Specialized port handling equipment for container movement and cargo processing operations.",
      image: portsImg,
      features: ["Container Handling", "Cargo Processing", "Marine Environment"],
    },
    {
      icon: <Package size={40} />,
      title: "Processing Plant",
      description:
        "Tailored solutions for processing plants including crushing, screening, and material transformation.",
      image: warehouseImg,
      features: ["Material Processing", "Quality Assurance", "Automated Systems"],
    },
    {
      icon: <ChefHat size={40} />,
      title: "Food Industries",
      description:
        "Hygienic conveyor systems for food processing, packaging, and distribution with safety compliance.",
      image: warehouseImg,
      features: ["Hygienic Design", "Food Safety", "Temperature Control"],
    },
  ];

  return (
    <section id="industries" className="py-24 bg-gradient-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground-light mb-6">
            Industries We <span className="text-primary">Serve</span>
          </h2>
          <p className="text-xl text-muted-foreground-light max-w-3xl mx-auto">
            Vivian acts as a matchmaker to ensure the operation side of the
            business creates the highest level of efficiency to fulfill their
            customer services and promises.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {industries.map((item, idx) => (
            <Card
              key={idx}
              className="group bg-card-light backdrop-blur-sm border-border-light hover:border-primary/50 transition-all duration-500 hover:shadow-elegant overflow-hidden"
            >
              <div className="p-6 space-y-4">
                <h3 className="text-xl font-bold text-foreground-light group-hover:text-primary transition-colors duration-300">
                  {item.title}
                </h3>
                <p className="text-muted-foreground-light leading-relaxed">
                  {item.description}
                </p>
                <div className="space-y-2">
                  {item.features.map((feat, fIdx) => (
                    <div
                      key={fIdx}
                      className="flex items-center text-sm text-muted-foreground-light"
                    >
                      <div className="w-1.5 h-1.5 bg-primary rounded-full mr-2" />
                      {feat}
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="bg-card-light/80 backdrop-blur-sm rounded-2xl p-8 border border-border-light">
            <h3 className="text-2xl font-bold text-foreground-light mb-4">
              Additional Industries
            </h3>
            <div className="grid md:grid-cols-2 gap-4 text-muted-foreground-light">
              <div className="space-y-2">
                <div>• Crushing & Screening Plants</div>
                <div>• Foundries & Sugar Industries</div>
                <div>• Paper Industries & Flour Mills</div>
              </div>
              <div className="space-y-2">
                <div>• Food & Grains Processing</div>
                <div>• Beverages Manufacturing</div>
                <div>• Fertilizer, Chemical & Cement</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
