import React, { useState } from "react";
import { buyingGuides } from "@/data/buyingGuides";
import { Navbar } from "@/components/Navbar";
import { Link } from "react-router-dom";
import { BlogCTA } from "@/components/BlogCTA";
import { Footer } from "@/components/Footer";

interface BlogPostSummary {
  id: number;
  title: string;
  excerpt: string;
  category: string;
  readTime: number;
  publishDate: string;
  slug: string;
  image: string;
  url: string;
  tags: string[];
}

export const BlogPage: React.FC = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 10;
  const allPosts: BlogPostSummary[] = [
      ...buyingGuides.map((g, idx) => ({
        id: 101 + idx,
        title: g.title,
        excerpt: g.intro,
        category: "Buying Guide",
        readTime: 2,
        publishDate: "December 8, 2026",
        slug: g.slug,
        image: g.image,
        url: `https://vivianindia.com/${g.slug}/`,
        tags: g.searchPhrases.split(", "),
      })),
      {
        id: 1,
        title: "Kiln bricks conveyor",
        excerpt:
          "Kiln brick conveyor https://vivianconveyors.in/wp-content/uploads/2025/09/WhatsApp-Video-2025-09-01-at-11.05.09-1.mp4https://vivianconveyors.in/wp-content/uploads/2025/09/WhatsApp-Video-2025-09-01-at-11.05.09.mp4A kiln brick conveyor is a material-handling system that transports green (unfired) or fired bricks…",
        category: "Uncategorized",
        readTime: 1,
        publishDate: "September 1, 2025",
        slug: "2025/09/01/kiln-bricks-conveyor",
        image: "",
        url: "https://vivianconveyors.in/2025/09/01/kiln-bricks-conveyor/",
        tags: ["uncategorized", "kiln", "bricks", "conveyor"],
      },
      {
        id: 2,
        title: "Best Conveyor Manufacturers in Pune",
        excerpt:
          "Conveyor Manufacturers in Pune: A Comprehensive Overview Pune is widely recognized as one of India’s top industrial hubs,…",
        category: "Uncategorized",
        readTime: 1,
        publishDate: "May 2, 2025",
        slug: "2025/05/02/best-conveyor-manufacturers-in-pune",
        image: "",
        url: "https://vivianconveyors.in/2025/05/02/best-conveyor-manufacturers-in-pune/",
        tags: [
          "uncategorized",
          "best",
          "conveyor",
          "manufacturers",
          "in",
          "pune",
        ],
      },
      {
        id: 3,
        title: "Mobile Conveyors",
        excerpt:
          "Mobile Conveyors: Boosting Efficiency Across Diverse Industries In today’s fast-paced industrial and manufacturing environments, flexibility and efficiency are…",
        category: "Uncategorized",
        readTime: 1,
        publishDate: "April 9, 2025",
        slug: "2025/04/09/mobile-conveyors",
        image:
          "https://vivianconveyors.in/wp-content/uploads/2024/01/mobile-conveyor-600x550.jpeg",
        url: "https://vivianconveyors.in/2025/04/09/mobile-conveyors/",
        tags: ["uncategorized", "mobile", "conveyors"],
      },
      {
        id: 4,
        title: "Truck Loader Conveyor",
        excerpt:
          "Truck Loader Conveyor: Revolutionizing Material Handling and Loading Operations Efficient logistics and material handling are the backbone of…",
        category: "Uncategorized",
        readTime: 1,
        publishDate: "April 9, 2025",
        slug: "2025/04/09/truck-loader-conveyor",
        image:
          "https://vivianconveyors.in/wp-content/uploads/2023/01/truck-loder-2.png",
        url: "https://vivianconveyors.in/2025/04/09/truck-loader-conveyor/",
        tags: ["uncategorized", "truck", "loader", "conveyor"],
      },
      {
        id: 5,
        title: "Telescopic Conveyor",
        excerpt:
          "Telescopic Conveyor: The Ultimate Solution for Efficient Material Handling In modern industries, where speed, safety, and efficiency are…",
        category: "Uncategorized",
        readTime: 1,
        publishDate: "April 9, 2025",
        slug: "2025/04/09/telescopic-conveyor-2",
        image:
          "https://vivianconveyors.in/wp-content/uploads/2022/06/telescopic-removed-bg-600x338.png",
        url: "https://vivianconveyors.in/2025/04/09/telescopic-conveyor-2/",
        tags: ["uncategorized", "telescopic", "conveyor", "2"],
      },
      {
        id: 6,
        title: "Paper Bundle Roll Truck Loading Conveyor",
        excerpt:
          "Paper Bundle Roll Truck Loading Conveyor Paper bundle truck-loading conveyors are essential for efficiently and safely loading paper…",
        category: "Uncategorized",
        readTime: 1,
        publishDate: "February 11, 2025",
        slug: "2025/02/11/paper-bundle-roll-truck-loading-conveyor",
        image:
          "https://vivianconveyors.in/wp-content/uploads/2025/02/paper-bundle-conveyor-600x550.png",
        url: "https://vivianconveyors.in/2025/02/11/paper-bundle-roll-truck-loading-conveyor/",
        tags: [
          "uncategorized",
          "paper",
          "bundle",
          "roll",
          "truck",
          "loading",
          "conveyor",
        ],
      },
      {
        id: 7,
        title: "Gas Cylinder Loading Conveyors",
        excerpt:
          "Gas Cylinder Loading Conveyors LPG Gas cylinder loading belt conveyors are essential in industries that handle LPG (liquefied…",
        category: "Uncategorized",
        readTime: 1,
        publishDate: "February 11, 2025",
        slug: "2025/02/11/gas-cylinder-loading-conveyors",
        image:
          "https://vivianconveyors.in/wp-content/uploads/2025/02/vivian-conveyors-blog-photo-600x535.png",
        url: "https://vivianconveyors.in/2025/02/11/gas-cylinder-loading-conveyors/",
        tags: ["uncategorized", "gas", "cylinder", "loading", "conveyors"],
      },
      {
        id: 8,
        title: "Overband Magnetic Separator",
        excerpt:
          "Overband Magnetic Separator Vivian Conveyors Overband Magnetic Separator is a type of industrial equipment used to remove ferrous (magnetic) materials…",
        category: "Uncategorized",
        readTime: 1,
        publishDate: "January 16, 2025",
        slug: "2025/01/16/overband-magnetic-separator",
        image:
          "https://vivianconveyors.in/wp-content/uploads/2025/02/Overband-Magnetic-Separator-590x550.png",
        url: "https://vivianconveyors.in/2025/01/16/overband-magnetic-separator/",
        tags: ["uncategorized", "overband", "magnetic", "separator"],
      },
      {
        id: 9,
        title: "FRP Chute",
        excerpt:
          "Understanding FRP Chutes: The Future of Material Handling Solutions In the realm of material handling systems, chutes play…",
        category: "Uncategorized",
        readTime: 1,
        publishDate: "December 26, 2024",
        slug: "2024/12/26/frp-chute",
        image:
          "https://vivianconveyors.in/wp-content/uploads/2023/02/FRP-CHUTE--600x550.jpeg",
        url: "https://vivianconveyors.in/2024/12/26/frp-chute/",
        tags: ["uncategorized", "frp", "chute"],
      },
      {
        id: 10,
        title: "Multiutility Conveyor",
        excerpt:
          "Multi-Utility Conveyor Title: Unlocking Efficiency: The Advantages, Specifications, and Benefits of Multi-Utility Conveyors In the dynamic landscape of…",
        category: "Uncategorized",
        readTime: 1,
        publishDate: "March 4, 2024",
        slug: "2024/03/04/multiutility-conveyor",
        image:
          "https://vivianconveyors.in/wp-content/uploads/2023/01/mob-utility-conveyor-2.png",
        url: "https://vivianconveyors.in/2024/03/04/multiutility-conveyor/",
        tags: ["uncategorized", "multiutility", "conveyor"],
      },
      {
        id: 11,
        title: "Chute Conveyor",
        excerpt:
          "Chute Conveyors Title: Stainless Steel Chute Conveyors: Enhancing Efficiency and Durability in Material Handling In the realm of…",
        category: "Uncategorized",
        readTime: 1,
        publishDate: "March 4, 2024",
        slug: "2024/03/04/chute-conveyor",
        image:
          "https://vivianconveyors.in/wp-content/uploads/2024/01/1080%C2%B0-Round-Spiral-chute-of-Conveyor-2018.10-600x550.jpg",
        url: "https://vivianconveyors.in/2024/03/04/chute-conveyor/",
        tags: ["uncategorized", "chute", "conveyor"],
      },
      {
        id: 12,
        title: "Gypsum Plaster Bag Stacker Conveyors",
        excerpt:
          "Gypsum Plaster Bag Stacker Conveyors Title: Streamlining Gypsum Plaster Packaging: Exploring the Advantages, Specifications, and Benefits of Gypsum…",
        category: "Uncategorized",
        readTime: 1,
        publishDate: "February 19, 2024",
        slug: "2024/02/19/gypsum-plaster-bag-stacker-conveyors",
        image:
          "https://vivianconveyors.in/wp-content/uploads/2025/02/WhatsApp-Image-2025-02-03-at-14.09.43.jpeg",
        url: "https://vivianconveyors.in/2024/02/19/gypsum-plaster-bag-stacker-conveyors/",
        tags: [
          "uncategorized",
          "gypsum",
          "plaster",
          "bag",
          "stacker",
          "conveyors",
        ],
      },
      {
        id: 13,
        title: "Sugar Bags Stacker Conveyors",
        excerpt:
          "Sugar Bags Stacker Conveyors A sugar bag conveyor is a type of conveyor system specifically designed for transporting…",
        category: "Uncategorized",
        readTime: 1,
        publishDate: "February 19, 2024",
        slug: "2024/02/19/sugar-bags-stacker-conveyors",
        image:
          "https://vivianconveyors.in/wp-content/uploads/2023/10/PHOTO-2023-10-20-22-14-31-600x550.jpg",
        url: "https://vivianconveyors.in/2024/02/19/sugar-bags-stacker-conveyors/",
        tags: ["uncategorized", "sugar", "bags", "stacker", "conveyors"],
      },
      {
        id: 14,
        title: "Corrugated Box Conveyor – Bag Stacker",
        excerpt:
          "Corrugated Box Conveyor – Bag Stacker Title: Enhancing Material Handling: Exploring the Advantages of Box Conveyor Systems In…",
        category: "Uncategorized",
        readTime: 1,
        publishDate: "February 19, 2024",
        slug: "2024/02/19/corrugated-box-conveyor-bag-stacker",
        image:
          "https://vivianconveyors.in/wp-content/uploads/2024/03/truck-loder-2-300x167-min-e1754377304894.png",
        url: "https://vivianconveyors.in/2024/02/19/corrugated-box-conveyor-bag-stacker/",
        tags: [
          "uncategorized",
          "corrugated",
          "box",
          "conveyor",
          "bag",
          "stacker",
        ],
      },
      {
        id: 15,
        title: "Wheat Bag Stackers Conveyor",
        excerpt:
          "Wheat Bag Stackers Conveyor https://youtu.be/vVX6YigkWYE Title: Revolutionizing Wheat Handling: Exploring the Advantages of Wheat Bag Stackers In the…",
        category: "Uncategorized",
        readTime: 1,
        publishDate: "February 19, 2024",
        slug: "2024/02/19/wheat-bag-stackers-conveyor",
        image:
          "https://vivianconveyors.in/wp-content/uploads/2022/06/Bag-Stacking-Destaking-e1754376391639.jpg",
        url: "https://vivianconveyors.in/2024/02/19/wheat-bag-stackers-conveyor/",
        tags: ["uncategorized", "wheat", "bag", "stackers", "conveyor"],
      },
      {
        id: 16,
        title: "Rice Bran Bags stacker Conveyors",
        excerpt:
          "Rice Bran Bags stacker Conveyors Title: Revolutionizing Rice Bran Packaging: Exploring the Advantages, Specifications, and Benefits of Rice…",
        category: "Uncategorized",
        readTime: 1,
        publishDate: "February 19, 2024",
        slug: "2024/02/19/rice-bran-bags-stacker-conveyors",
        image:
          "https://vivianconveyors.in/wp-content/uploads/2024/02/Wheat-Flour-Bags-600x550.png",
        url: "https://vivianconveyors.in/2024/02/19/rice-bran-bags-stacker-conveyors/",
        tags: ["uncategorized", "rice", "bran", "bags", "stacker", "conveyors"],
      },
      {
        id: 17,
        title: "Apple Boxes Bag Stacker Conveyors",
        excerpt:
          "Apple Boxes Bag Stacker Conveyors Title: Revolutionizing Apple Packaging: Exploring the Advantages, Specifications, and Benefits of Apple Boxes…",
        category: "Uncategorized",
        readTime: 1,
        publishDate: "February 19, 2024",
        slug: "2024/02/19/apple-boxes-bag-stacker-conveyors",
        image:
          "https://vivianconveyors.in/wp-content/uploads/2024/02/Apple-Boxes-Bag-Stacker-Conveyors-600x550.png",
        url: "https://vivianconveyors.in/2024/02/19/apple-boxes-bag-stacker-conveyors/",
        tags: [
          "uncategorized",
          "apple",
          "boxes",
          "bag",
          "stacker",
          "conveyors",
        ],
      },
      {
        id: 18,
        title: "Soybean Bags stacker Conveyors",
        excerpt:
          "Soybean Bags stacker Conveyors Title: Enhancing Soybean Packaging: Unveiling the Advantages, Specifications, and Benefits of Soybean Bags Carrying…",
        category: "Uncategorized",
        readTime: 1,
        publishDate: "February 19, 2024",
        slug: "2024/02/19/soybean-bags-stacker-conveyors",
        image:
          "https://vivianconveyors.in/wp-content/uploads/2024/02/Soybean-Bags-stacker-Conveyors-600x550.png",
        url: "https://vivianconveyors.in/2024/02/19/soybean-bags-stacker-conveyors/",
        tags: ["uncategorized", "soybean", "bags", "stacker", "conveyors"],
      },
      {
        id: 19,
        title: "Gelatine Edible Bag Mobile Conveyors",
        excerpt:
          "Gelatine Edible Bag Mobile Conveyors   Title: Revolutionizing Gelatine Packaging: Exploring the Advantages, Specifications, and Benefits of Gelatine…",
        category: "Uncategorized",
        readTime: 1,
        publishDate: "February 19, 2024",
        slug: "2024/02/19/gelatine-edible-bag-mobile-conveyors",
        image:
          "https://vivianconveyors.in/wp-content/uploads/2024/02/Gelatine-Edible-Bag-Mobile-Conveyors-600x550.png",
        url: "https://vivianconveyors.in/2024/02/19/gelatine-edible-bag-mobile-conveyors/",
        tags: [
          "uncategorized",
          "gelatine",
          "edible",
          "bag",
          "mobile",
          "conveyors",
        ],
      },
      {
        id: 20,
        title: "Dal Besan Bags Mobile Conveyors",
        excerpt:
          "Dal Besan Bags Mobile Conveyors Title: Enhancing Besan Packaging: Exploring the Advantages, Specifications, and Benefits of Besan Bags…",
        category: "Uncategorized",
        readTime: 1,
        publishDate: "February 19, 2024",
        slug: "2024/02/19/dal-besan-bags-mobile-conveyors",
        image:
          "https://vivianconveyors.in/wp-content/uploads/2024/02/Dal-Besan-Bags-Mobile-Conveyors-600x550.png",
        url: "https://vivianconveyors.in/2024/02/19/dal-besan-bags-mobile-conveyors/",
        tags: ["uncategorized", "dal", "besan", "bags", "mobile", "conveyors"],
      },
      {
        id: 21,
        title: "Spices Bag – Mobile Conveyors",
        excerpt:
          "Spices Bag – Mobile Conveyors Title: Enhancing Spice Packaging: Exploring the Advantages, Specifications, and Benefits of Spices Bag…",
        category: "Uncategorized",
        readTime: 1,
        publishDate: "February 19, 2024",
        slug: "2024/02/19/spices-bag-mobile-conveyors",
        image:
          "https://vivianconveyors.in/wp-content/uploads/2024/02/Spices-Bag-Mobile-Conveyors-600x550.png",
        url: "https://vivianconveyors.in/2024/02/19/spices-bag-mobile-conveyors/",
        tags: ["uncategorized", "spices", "bag", "mobile", "conveyors"],
      },
      {
        id: 22,
        title: "Detergent Bags – Mobile Conveyors",
        excerpt:
          "Detergent Bags – Mobile Conveyors Title: Streamlining Detergent Packaging: Exploring the Advantages, Specifications, and Benefits of Detergent Bags…",
        category: "Uncategorized",
        readTime: 1,
        publishDate: "February 19, 2024",
        slug: "2024/02/19/detergent-bags-mobile-conveyors",
        image:
          "https://vivianconveyors.in/wp-content/uploads/2024/02/Detergent-Bags-Mobile-Conveyors-600x550.png",
        url: "https://vivianconveyors.in/2024/02/19/detergent-bags-mobile-conveyors/",
        tags: ["uncategorized", "detergent", "bags", "mobile", "conveyors"],
      },
      {
        id: 23,
        title: "Maida bags Telescopic Conveyor",
        excerpt:
          "Maida bags Telescopic Conveyor Title: Flourishing Efficiency: Unveiling the Advantages, Specifications, and Benefits of Maida/Flour Bags Carrying Conveyors…",
        category: "Uncategorized",
        readTime: 1,
        publishDate: "February 19, 2024",
        slug: "2024/02/19/maida-bags-telescopic-conveyor",
        image:
          "https://vivianconveyors.in/wp-content/uploads/2024/02/WhatsApp-Image-2024-03-04-at-08.22.21-600x550.jpeg",
        url: "https://vivianconveyors.in/2024/02/19/maida-bags-telescopic-conveyor/",
        tags: ["uncategorized", "maida", "bags", "telescopic", "conveyor"],
      },
      {
        id: 24,
        title: "Electronic Appliances Boxes -Telescopic Conveyor",
        excerpt:
          "Electronic Appliances Boxes -Telescopic Conveyor Title: Streamlining Electronic Appliance Packaging: Exploring the Advantages, Specifications, and Benefits of Boxes…",
        category: "Uncategorized",
        readTime: 1,
        publishDate: "February 19, 2024",
        slug: "2024/02/19/electronic-appliances-boxes-telescopic-conveyor",
        image:
          "https://vivianconveyors.in/wp-content/uploads/2024/02/WhatsApp-Image-2024-03-04-at-08.22.22-600x550.jpeg",
        url: "https://vivianconveyors.in/2024/02/19/electronic-appliances-boxes-telescopic-conveyor/",
        tags: [
          "uncategorized",
          "electronic",
          "appliances",
          "boxes",
          "telescopic",
          "conveyor",
        ],
      },
      {
        id: 25,
        title: "Pharma Products Telescopic Conveyors",
        excerpt:
          "Pharma Products Telescopic Conveyors Title: Enhancing Pharmaceutical Production: The Advantages, Specifications, and Benefits of Pharma Products Carrying Conveyors…",
        category: "Uncategorized",
        readTime: 1,
        publishDate: "February 19, 2024",
        slug: "2024/02/19/pharma-products-telescopic-conveyors",
        image:
          "https://vivianconveyors.in/wp-content/uploads/2024/02/Pharma-Products-Telescopic-Conveyors-600x550.png",
        url: "https://vivianconveyors.in/2024/02/19/pharma-products-telescopic-conveyors/",
        tags: [
          "uncategorized",
          "pharma",
          "products",
          "telescopic",
          "conveyors",
        ],
      },
      {
        id: 26,
        title: "Fish Feed Telescopic Conveyors",
        excerpt:
          "Fish Feed Telescopic Conveyors Title: Enhancing Aquaculture Efficiency: The Advantages, Specifications, and Benefits of Fish Feed Carrying Conveyors…",
        category: "Uncategorized",
        readTime: 1,
        publishDate: "February 19, 2024",
        slug: "2024/02/19/fish-feed-telescopic-conveyors",
        image:
          "https://vivianconveyors.in/wp-content/uploads/2024/02/Fish-Feed-Telescopic-Conveyors-600x550.png",
        url: "https://vivianconveyors.in/2024/02/19/fish-feed-telescopic-conveyors/",
        tags: ["uncategorized", "fish", "feed", "telescopic", "conveyors"],
      },
      {
        id: 27,
        title: "Ice Cream – Telescopic Conveyor",
        excerpt:
          "Ice Cream – Telescopic Conveyor   Title: Chilling Efficiency: Exploring the Advantages, Specifications, and Benefits of Ice Cream…",
        category: "Uncategorized",
        readTime: 1,
        publishDate: "February 19, 2024",
        slug: "2024/02/19/ice-cream-telescopic-conveyor",
        image:
          "https://vivianconveyors.in/wp-content/uploads/2024/02/Ice-Cream-Telescopic-Conveyor-600x550.png",
        url: "https://vivianconveyors.in/2024/02/19/ice-cream-telescopic-conveyor/",
        tags: ["uncategorized", "ice", "cream", "telescopic", "conveyor"],
      },
      {
        id: 28,
        title: "Soap – Telescopic Conveyors",
        excerpt:
          "Soap – Telescopic Conveyors Title: Streamlining Soap Production: Exploring the Advantages, Specifications, and Benefits of Soap Carrying Conveyors…",
        category: "Uncategorized",
        readTime: 1,
        publishDate: "February 19, 2024",
        slug: "2024/02/19/soap-telescopic-conveyors",
        image:
          "https://vivianconveyors.in/wp-content/uploads/2024/02/Soap-Telescopic-Conveyors-600x550.png",
        url: "https://vivianconveyors.in/2024/02/19/soap-telescopic-conveyors/",
        tags: ["uncategorized", "soap", "telescopic", "conveyors"],
      },
      {
        id: 29,
        title: "Animal Feed Bags – Telescopic Conveyor",
        excerpt:
          "Animal Feed Bags – Telescopic Conveyor   Title: Revolutionizing Animal Feed Packaging: The Advantages of Feed Bag Conveyor…",
        category: "Uncategorized",
        readTime: 1,
        publishDate: "February 19, 2024",
        slug: "2024/02/19/animal-feed-bags-telescopic-conveyor",
        image:
          "https://vivianconveyors.in/wp-content/uploads/2024/02/Animal-Feed-Bags-Telescopic-Conveyor-600x550.png",
        url: "https://vivianconveyors.in/2024/02/19/animal-feed-bags-telescopic-conveyor/",
        tags: [
          "uncategorized",
          "animal",
          "feed",
          "bags",
          "telescopic",
          "conveyor",
        ],
      },
      {
        id: 30,
        title: "Fertilizer Bag -Telescopic Conveyor",
        excerpt:
          "Fertilizer Bag -Telescopic Conveyor Title: Enhancing Efficiency with Fertilizer Bag Carrying Conveyors: Advantages, Specifications, and Benefits In the…",
        category: "Uncategorized",
        readTime: 1,
        publishDate: "February 19, 2024",
        slug: "2024/02/19/fertilizer-bag-telescopic-conveyor",
        image:
          "https://vivianconveyors.in/wp-content/uploads/2024/02/Fertilizer-Bag-Telescopic-Conveyor-600x550.png",
        url: "https://vivianconveyors.in/2024/02/19/fertilizer-bag-telescopic-conveyor/",
        tags: ["uncategorized", "fertilizer", "bag", "telescopic", "conveyor"],
      },
      {
        id: 31,
        title: "Doc Oil Cake – Truck Loader Conveyors",
        excerpt:
          "Doc Oil Cake – Truck Loader Conveyors Title: Optimizing Operations: The Advantages, Specifications, and Benefits of Doc Oil…",
        category: "Uncategorized",
        readTime: 1,
        publishDate: "February 19, 2024",
        slug: "2024/02/19/doc-oil-cake-truck-loader-conveyors",
        image:
          "https://vivianconveyors.in/wp-content/uploads/2024/02/Doc-Oil-Cake-Truck-Loader-Conveyors-600x550.png",
        url: "https://vivianconveyors.in/2024/02/19/doc-oil-cake-truck-loader-conveyors/",
        tags: [
          "uncategorized",
          "doc",
          "oil",
          "cake",
          "truck",
          "loader",
          "conveyors",
        ],
      },
      {
        id: 32,
        title: "Oil Tin – Truck Loader Conveyors",
        excerpt:
          "Oil Tin – Truck Loader Conveyors Title: Enhancing Efficiency in Oil Packaging: Exploring the Advantages, Specifications, and Benefits…",
        category: "Uncategorized",
        readTime: 1,
        publishDate: "February 19, 2024",
        slug: "2024/02/19/oil-tin-truck-loader-conveyors",
        image:
          "https://vivianconveyors.in/wp-content/uploads/2024/02/Oil-Tin-Truck-Loader-Conveyors-600x550.png",
        url: "https://vivianconveyors.in/2024/02/19/oil-tin-truck-loader-conveyors/",
        tags: ["uncategorized", "oil", "tin", "truck", "loader", "conveyors"],
      },
      {
        id: 33,
        title: "Paint Bags -Truck Loader Conveyors",
        excerpt:
          "Paint Bags -Truck Loader Conveyors Title: Enhancing Efficiency in Paint Packaging: Exploring the Advantages, Specifications, and Benefits of…",
        category: "Uncategorized",
        readTime: 1,
        publishDate: "February 19, 2024",
        slug: "2024/02/19/paint-putti-putty-bags-truck-loader-conveyors",
        image:
          "https://vivianconveyors.in/wp-content/uploads/2024/02/Paint-Bags-Truck-Loader-Conveyors-600x550.png",
        url: "https://vivianconveyors.in/2024/02/19/paint-putti-putty-bags-truck-loader-conveyors/",
        tags: [
          "uncategorized",
          "paint",
          "putti",
          "putty",
          "bags",
          "truck",
          "loader",
        ],
      },
      {
        id: 34,
        title: "Rum Bottle Boxes Carrying Conveyors",
        excerpt:
          "Rum Bottle Boxes Carrying Conveyors Rum Bottle Boxes Carrying Conveyors Title: Smooth Sailing: Exploring the Advantages, Specifications, and…",
        category: "Uncategorized",
        readTime: 1,
        publishDate: "February 16, 2024",
        slug: "2024/02/16/rum-bottle-boxes-carrying-conveyors",
        image:
          "https://vivianconveyors.in/wp-content/uploads/2024/02/Rum-Bottle-Boxes-Carrying-Conveyors-600x550.png",
        url: "https://vivianconveyors.in/2024/02/16/rum-bottle-boxes-carrying-conveyors/",
        tags: [
          "uncategorized",
          "rum",
          "bottle",
          "boxes",
          "carrying",
          "conveyors",
        ],
      },
      {
        id: 35,
        title: "Fabric Rolls Loading Conveyor",
        excerpt:
          "Fabric Rolls Loading Conveyor Fabric Rolls Loading Conveyor Title: Streamlining Textile Handling: The Advantages of Fabric Roll Carrying…",
        category: "Uncategorized",
        readTime: 1,
        publishDate: "February 16, 2024",
        slug: "2024/02/16/fabric-rolls-loading-conveyor",
        image:
          "https://vivianconveyors.in/wp-content/uploads/2024/02/Fabric-Rolls-Loading-Conveyor-600x550.png",
        url: "https://vivianconveyors.in/2024/02/16/fabric-rolls-loading-conveyor/",
        tags: ["uncategorized", "fabric", "rolls", "loading", "conveyor"],
      },
      {
        id: 36,
        title: "Cement Bag Loading Conveyor",
        excerpt:
          "Cement Bag Loading Conveyor Cement Bag Loading Conveyor Title: Enhancing Efficiency and Safety: The Advantages of Cement Bag…",
        category: "Uncategorized",
        readTime: 1,
        publishDate: "February 16, 2024",
        slug: "2024/02/16/cement-bag-loading-conveyor",
        image:
          "https://vivianconveyors.in/wp-content/uploads/2024/02/Cement-Bag-Loading-Conveyor-600x550.png",
        url: "https://vivianconveyors.in/2024/02/16/cement-bag-loading-conveyor/",
        tags: ["uncategorized", "cement", "bag", "loading", "conveyor"],
      },
      {
        id: 37,
        title: "Barbed Wire Bundle Carrying Conveyors",
        excerpt:
          "Barbed Wire Bundle Carrying Conveyors Barbed Wire Bundle Carrying Conveyors Title: Securing Efficiency: Exploring the Advantages, Specifications, and…",
        category: "Uncategorized",
        readTime: 1,
        publishDate: "February 16, 2024",
        slug: "2024/02/16/barbed-wire-bundle-carrying-conveyors",
        image:
          "https://vivianconveyors.in/wp-content/uploads/2024/02/Barbed-Wire-Bundle-Carrying-Conveyors-600x550.png",
        url: "https://vivianconveyors.in/2024/02/16/barbed-wire-bundle-carrying-conveyors/",
        tags: [
          "uncategorized",
          "barbed",
          "wire",
          "bundle",
          "carrying",
          "conveyors",
        ],
      },
      {
        id: 38,
        title: "Polymer Bag Carrying Conveyors",
        excerpt:
          "Polymer Bag Carrying Conveyors Polymer Bag Carrying Conveyors   Title: Revolutionizing Material Handling: The Advantages, Specifications, and Benefits…",
        category: "Uncategorized",
        readTime: 1,
        publishDate: "February 16, 2024",
        slug: "2024/02/16/polymer-bag-carrying-conveyors",
        image:
          "https://vivianconveyors.in/wp-content/uploads/2024/02/Polymer-Bag-Carrying-Conveyors-600x550.png",
        url: "https://vivianconveyors.in/2024/02/16/polymer-bag-carrying-conveyors/",
        tags: ["uncategorized", "polymer", "bag", "carrying", "conveyors"],
      },
      {
        id: 39,
        title: "Maize Flour Bags – Truck Loader Conveyor",
        excerpt:
          "Maize Flour Bags – Truck Loader conveyor Title: Enhancing Efficiency and Quality: The Advantages of Maize Flour Bags…",
        category: "Uncategorized",
        readTime: 1,
        publishDate: "February 16, 2024",
        slug: "2024/02/16/maize-flour-bags-truck-loader-conveyor",
        image:
          "https://vivianconveyors.in/wp-content/uploads/2024/02/Maize-Flour-Bags-Truck-Loader-conveyor-600x550.png",
        url: "https://vivianconveyors.in/2024/02/16/maize-flour-bags-truck-loader-conveyor/",
        tags: [
          "uncategorized",
          "maize",
          "flour",
          "bags",
          "truck",
          "loader",
          "conveyor",
        ],
      },
      {
        id: 40,
        title: "Whiskey Bottle Box Truck Loading Conveyors",
        excerpt:
          "Whiskey Bottle Box Truck Loading Conveyors Old Monk Rum & Whiskey Bottle Box Truck Loading Conveyors In the…",
        category: "Uncategorized",
        readTime: 1,
        publishDate: "February 16, 2024",
        slug: "2024/02/16/whiskey-bottle-box-truck-loading-conveyors",
        image:
          "https://vivianconveyors.in/wp-content/uploads/2024/02/Rum-Bottle-Boxes-Carrying-Conveyors-600x550.png",
        url: "https://vivianconveyors.in/2024/02/16/whiskey-bottle-box-truck-loading-conveyors/",
        tags: [
          "uncategorized",
          "whiskey",
          "bottle",
          "box",
          "truck",
          "loading",
          "conveyors",
        ],
      },
      {
        id: 41,
        title: "BRIQUETTE CONVEYOR",
        excerpt:
          "BRIQUETTE CONVEYOR A briquette handling conveyor is a mechanical & belt conveyor system used to load or unload…",
        category: "Uncategorized",
        readTime: 1,
        publishDate: "September 4, 2023",
        slug: "2023/09/04/briquette-conveyor",
        image:
          "https://vivianconveyors.in/wp-content/uploads/2024/03/truck-loder-2-300x167-min-e1754377304894.png",
        url: "https://vivianconveyors.in/2023/09/04/briquette-conveyor/",
        tags: ["uncategorized", "briquette", "conveyor"],
      },
      {
        id: 42,
        title: "COLD STORAGE CONVEYOR",
        excerpt:
          "COLD STORAGE CONVEYOR A cold storage conveyor is designed to withstand cold storage environments such as refrigerated warehouses,…",
        category: "Uncategorized",
        readTime: 1,
        publishDate: "July 5, 2023",
        slug: "2023/07/05/cold-storage-conveyor",
        image:
          "https://vivianconveyors.in/wp-content/uploads/2023/07/COLD-STORAGE-CONVEYOR-600x550.png",
        url: "https://vivianconveyors.in/2023/07/05/cold-storage-conveyor/",
        tags: ["uncategorized", "cold", "storage", "conveyor"],
      },
      {
        id: 43,
        title: "WAREHOUSE BAG STACKING DE- STACKING CONVEYOR",
        excerpt:
          "WAREHOUSE BAG STACKING DE- STACKING CONVEYOR A warehouse bag stacking & de-stacking conveyor, or a bag stacker or…",
        category: "Uncategorized",
        readTime: 1,
        publishDate: "July 5, 2023",
        slug: "2023/07/05/warehouse-bag-stacking-de-stacking-conveyor",
        image:
          "https://vivianconveyors.in/wp-content/uploads/2022/06/Bag-Conveyor-Stacker.jpg",
        url: "https://vivianconveyors.in/2023/07/05/warehouse-bag-stacking-de-stacking-conveyor/",
        tags: [
          "uncategorized",
          "warehouse",
          "bag",
          "stacking",
          "de",
          "conveyor",
        ],
      },
      {
        id: 44,
        title: "WAREHOUSE GROUND TO MEZZANINE CONVEYOR",
        excerpt:
          "WAREHOUSE GROUND TO MEZZANINE CONVEYOR Ground to the mezzanine conveyor is a system designed to transport goods or…",
        category: "Uncategorized",
        readTime: 1,
        publishDate: "July 5, 2023",
        slug: "2023/07/05/warehouse-ground-to-mezzanine-conveyor",
        image:
          "https://vivianconveyors.in/wp-content/uploads/2022/02/Vivian_Conveyors_1500x1000-e1753183646503.jpg",
        url: "https://vivianconveyors.in/2023/07/05/warehouse-ground-to-mezzanine-conveyor/",
        tags: [
          "uncategorized",
          "warehouse",
          "ground",
          "to",
          "mezzanine",
          "conveyor",
        ],
      },
      {
        id: 45,
        title: "WAGON RAILCAR LOADING OR UNLOADING CONVEYOR",
        excerpt:
          "WAGON RAILCAR LOADING OR UNLOADING CONVEYOR A wagon loading conveyor, a railcar loading conveyor or simply a wagon…",
        category: "Uncategorized",
        readTime: 1,
        publishDate: "July 5, 2023",
        slug: "2023/07/05/wagon-railcar-loading-or-unloading-conveyor",
        image:
          "https://vivianconveyors.in/wp-content/uploads/2022/12/Wagon-Loading-600x421.png",
        url: "https://vivianconveyors.in/2023/07/05/wagon-railcar-loading-or-unloading-conveyor/",
        tags: [
          "uncategorized",
          "wagon",
          "railcar",
          "loading",
          "or",
          "unloading",
          "conveyor",
        ],
      },
      {
        id: 46,
        title: "TELESCOPIC CONVEYOR",
        excerpt:
          "TELESCOPIC CONVEYOR A telescopic conveyor, also known as a telescopic belt conveyor or extendable conveyor, is a material…",
        category: "Uncategorized",
        readTime: 1,
        publishDate: "July 5, 2023",
        slug: "2023/07/05/telescopic-conveyor",
        image:
          "https://vivianconveyors.in/wp-content/uploads/2022/02/PHOTO-2021-06-16-18-35-09.jpg",
        url: "https://vivianconveyors.in/2023/07/05/telescopic-conveyor/",
        tags: ["uncategorized", "telescopic", "conveyor"],
      },
      {
        id: 47,
        title: "BULK MATERIAL HANDING CONVEYOR – MINING CONVEYOR",
        excerpt:
          "BULK MATERIAL HANDING CONVEYOR – MINING CONVEYOR A mine conveyor, also known as a mining conveyor, is…",
        category: "Uncategorized",
        readTime: 1,
        publishDate: "July 5, 2023",
        slug: "2023/07/05/bulk-material-handing-conveyor-mining-conveyor",
        image:
          "https://vivianconveyors.in/wp-content/uploads/2022/03/DSC02666-600x550.jpg",
        url: "https://vivianconveyors.in/2023/07/05/bulk-material-handing-conveyor-mining-conveyor/",
        tags: [
          "uncategorized",
          "bulk",
          "material",
          "handing",
          "conveyor",
          "mining",
        ],
      },
      {
        id: 48,
        title: "INDIA is moving towards semi-mechanization.",
        excerpt:
          "INDIA is moving towards semi-mechanization. Today’s youth is the future of India. As economic growth accelerates, it comes…",
        category: "Uncategorized",
        readTime: 1,
        publishDate: "February 2, 2023",
        slug: "2023/02/02/india-is-moving-towards-semi-mechanization-2",
        image:
          "https://vivianconveyors.in/wp-content/uploads/2023/02/gears-2054841__480-600x480.jpg",
        url: "https://vivianconveyors.in/2023/02/02/india-is-moving-towards-semi-mechanization-2/",
        tags: [
          "uncategorized",
          "india",
          "is",
          "moving",
          "towards",
          "semi",
          "mechanization",
        ],
      },
      {
        id: 49,
        title: "Hydraulic conveyor",
        excerpt:
          "What is hydraulic conveyor In the modern industrial age, conveyors are an indispensable piece of machinery. They move…",
        category: "Uncategorized",
        readTime: 1,
        publishDate: "January 9, 2023",
        slug: "2023/01/09/hydraulic-conveyor",
        image:
          "https://vivianconveyors.in/wp-content/uploads/2022/05/WhatsApp-Image-2022-05-16-at-3.15.28-PM-600x550.jpeg",
        url: "https://vivianconveyors.in/2023/01/09/hydraulic-conveyor/",
        tags: ["uncategorized", "hydraulic", "conveyor"],
      },
      {
        id: 50,
        title: "Coal Conveyor",
        excerpt:
          "Coal Conveyor The coal conveyor is an essential part of many coal-fired power plants. This conveyor helps in transferring…",
        category: "Uncategorized",
        readTime: 1,
        publishDate: "January 9, 2023",
        slug: "2023/01/09/coal-conveyor",
        image:
          "https://vivianconveyors.in/wp-content/uploads/2023/01/belt-87182__480-600x480.jpg",
        url: "https://vivianconveyors.in/2023/01/09/coal-conveyor/",
        tags: ["uncategorized", "coal", "conveyor"],
      },
      {
        id: 51,
        title: "Cement Conveyor",
        excerpt:
          "Cement Conveyor Industrial Revolution brought in a lot of changes in the manufacturing setup. Since then, conveyor belts…",
        category: "Uncategorized",
        readTime: 1,
        publishDate: "January 9, 2023",
        slug: "2023/01/09/cement-conveyor",
        image: "",
        url: "https://vivianconveyors.in/2023/01/09/cement-conveyor/",
        tags: ["uncategorized", "cement", "conveyor"],
      },
      {
        id: 52,
        title: "Bottle Conveyor",
        excerpt:
          "Bottle Conveyor System Requirements Whether it’s empty bottles or full bottles, Bottle Conveyor Systems are at the heart…",
        category: "Uncategorized",
        readTime: 1,
        publishDate: "January 9, 2023",
        slug: "2023/01/09/bottle-conveyor-system-requirements",
        image:
          "https://vivianconveyors.in/wp-content/uploads/2023/01/beer-3516808__480-600x480.jpg",
        url: "https://vivianconveyors.in/2023/01/09/bottle-conveyor-system-requirements/",
        tags: ["uncategorized", "bottle", "conveyor", "system", "requirements"],
      },
      {
        id: 53,
        title: "Grain Conveyor",
        excerpt:
          "Grain Conveyor Whether you’re in food manufacturing or farming, a grain conveyor can help you move materials in…",
        category: "Uncategorized",
        readTime: 1,
        publishDate: "January 9, 2023",
        slug: "2023/01/09/grain-conveyor",
        image:
          "https://vivianconveyors.in/wp-content/uploads/2022/06/Bag-Stacking-Destaking-e1754376391639.jpg",
        url: "https://vivianconveyors.in/2023/01/09/grain-conveyor/",
        tags: ["uncategorized", "grain", "conveyor"],
      },
      {
        id: 54,
        title: "Calculation of Wagon Loading & Unloading",
        excerpt:
          "REQUIRED NUMBER & CONVEYORS REQUIRED Basic Details a) One wagon consisting of 60 Tons i.e. 60000 kgs b)…",
        category: "Wagon Loading",
        readTime: 1,
        publishDate: "December 18, 2022",
        slug: "2022/12/18/wagon-loading-unloading-calculation",
        image:
          "https://vivianconveyors.in/wp-content/uploads/2022/12/Wagon-Loading-600x421.png",
        url: "https://vivianconveyors.in/2022/12/18/wagon-loading-unloading-calculation/",
        tags: ["wagon-loading", "wagon", "loading", "unloading", "calculation"],
      },
      {
        id: 55,
        title: "Wagon Loading",
        excerpt:
          "Vivian Conveyor’s wagon loading and unloading conveyors aid Adani Cement’s faster wagon loading. Vivian Conveyor’s newly delivered conveyors…",
        category: "Wagon Loading",
        readTime: 1,
        publishDate: "December 18, 2022",
        slug: "2022/12/18/wagon-loading",
        image:
          "https://vivianconveyors.in/wp-content/uploads/2022/12/Wagon-Loading-600x421.png",
        url: "https://vivianconveyors.in/2022/12/18/wagon-loading/",
        tags: ["wagon-loading", "wagon", "loading"],
      },
      {
        id: 56,
        title: "Bag Conveyor",
        excerpt:
          "BAG CONVEYOR   Introduction Using belt conveyors in cement plants is undoubtedly the most efficient and cost-effective bulk…",
        category: "Uncategorized",
        readTime: 1,
        publishDate: "November 23, 2022",
        slug: "2022/11/23/bag-conveyor",
        image:
          "https://vivianconveyors.in/wp-content/uploads/2022/06/Bag-Stacking-Destaking-e1754376391639.jpg",
        url: "https://vivianconveyors.in/2022/11/23/bag-conveyor/",
        tags: ["uncategorized", "bag", "conveyor"],
      },
  ];

  const totalPages = Math.ceil(allPosts.length / postsPerPage);
  const startIndex = (currentPage - 1) * postsPerPage;
  const currentPosts = allPosts.slice(startIndex, startIndex + postsPerPage);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  return (
    <div className="min-h-screen bg-bg2">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pt-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            {"Vivian Conveyors "}
            <span className="text-primary">Blog</span>
          </h1>
          <p className="text-xl text-foreground max-w-3xl mx-auto mb-8">
            Insights, guides, and industry knowledge about conveyor systems,
            material handling, and industrial automation solutions.
          </p>
        </div>
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {allPosts.length === 0 ? (
              <div className="text-center py-12">
                <svg
                  className="mx-auto h-16 w-16 text-foreground mb-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9.5a2.5 2.5 0 00-2.5-2.5H15"
                  />
                </svg>
                <h3 className="text-2xl font-semibold text-foreground mb-2">
                  No blogs available
                </h3>
                <p className="text-foreground mb-6">
                  We're starting fresh! Check back soon for new content about
                  conveyor systems and industrial automation.
                </p>
                <Link
                  to="/"
                  className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-foreground bg-primary hover:bg-primary/90 transition-colors"
                >
                  Explore Our Products
                </Link>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {currentPosts.map((post) => (
                  <article
                    className="bg-card rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
                    key={post.id}
                  >
                    <div className="h-48 bg-muted relative overflow-hidden">
                      <Link
                        to={`/${post.slug}`}
                        className="block w-full h-full"
                      >
                        {post.image ? (
                          <img
                            src={post.image}
                            alt={post.title}
                            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <svg
                              className="w-16 h-16 text-foreground"
                              fill="currentColor"
                              viewBox="0 0 20 20"
                            >
                              <path
                                fillRule="evenodd"
                                d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z"
                                clipRule="evenodd"
                              />
                            </svg>
                          </div>
                        )}
                      </Link>
                    </div>
                    <div className="p-6">
                      <h2 className="text-xl font-bold text-foreground mb-3 line-clamp-2">
                        <Link
                          to={`/${post.slug}`}
                          className="hover:text-primary transition-colors"
                        >
                          {post.title}
                        </Link>
                      </h2>
                      <p className="text-foreground mb-4 line-clamp-3">
                        {post.excerpt}
                      </p>
                      <div className="flex items-center justify-between text-sm text-foreground/80 mb-4">
                        <span>{post.publishDate}</span>
                        <span>
                          {post.readTime}
                          {" min read"}
                        </span>
                      </div>
                      <Link
                        to={`/${post.slug}`}
                        className="inline-flex items-center text-primary hover:text-primary/80 transition-colors font-medium"
                      >
                        Read More
                        <svg
                          className="ml-1 w-4 h-4"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 5l7 7-7 7"
                          />
                        </svg>
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            )}
            {totalPages > 1 && (
              <div className="flex justify-center items-center mt-12 space-x-2">
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${currentPage === 1 ? "bg-bg3 text-foreground opacity-50 cursor-not-allowed" : "bg-bg3 text-foreground hover:bg-primary hover:text-white"}`}
                >
                  Previous
                </button>
                {Array.from({ length: totalPages }, (_, idx) => {
                  const pageNum = idx + 1;
                  return (
                    <button
                      onClick={() => handlePageChange(pageNum)}
                      className={`px-4 py-2 rounded-lg font-medium transition-colors ${currentPage === pageNum ? "bg-primary text-white" : "bg-bg3 text-foreground hover:bg-primary hover:text-white"}`}
                      key={pageNum}
                    >
                      {pageNum}
                    </button>
                  );
                })}
                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${currentPage === totalPages ? "bg-bg3 text-foreground opacity-50 cursor-not-allowed" : "bg-bg3 text-foreground hover:bg-primary hover:text-white"}`}
                >
                  Next
                </button>
              </div>
            )}
          </div>
        </section>
      </main>
      <BlogCTA />
      <Footer />
    </div>
  );
};
