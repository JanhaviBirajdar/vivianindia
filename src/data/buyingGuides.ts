import telescopicConveyorImg from "@/assets/Telescopic Conveyor.png";
import truckLoaderImg from "@/assets/truck loader.webp";
import butterflyConveyorImg from "@/assets/ButterflyConveyor.png";
import tractorConveyorImg from "@/assets/tractor conveyor.png";
import spiralChuteImg from "@/assets/StainlessSteelSpiralGravityChute.jpg";
import gravityChuteImg from "@/assets/GravityChuteConveyor.png";
import mobileConveyorsImg from "@/assets/Mobile Conveyors.png";
import inclineDeclineImg from "@/assets/Incline Decline conveyor.png";
import wagonLoadingImg from "@/assets/Wagon-Loading.png";
import crushingPlantImg from "@/assets/crushing and screening plant.jpg";
import chainConveyorImg from "@/assets/chain conveyor.png";
import verticalConveyorImg from "@/assets/Vetical Conveyor.png";
import bargeConveyorImg from "@/assets/Barge Conveyor.png";
import overbandMagnetImg from "@/assets/Overband Magnetic Separator.png";
import bagsStackerImg from "@/assets/Bags stacker Conveyors.png";
import bucketElevatorImg from "@/assets/Bucket Elevator.png";
import overheadConveyorsImg from "@/assets/OverheadConveyors.jpg";

export interface BuyingGuide {
  title: string;
  intro: string;
  application: string;
  details: string;
  seoTitle: string;
  slug: string;
  metaDescription: string;
  searchPhrases: string;
  image: string;
  inlineLinks: [string, string][];
  products: { label: string; to: string }[];
}

export const buyingGuides: BuyingGuide[] = [
  {
    title: "Specifying Telescopic Reach for Truck and Container Loading",
    intro:
      "Measure from the proposed conveyor position to the container opening, then to the furthest point where the loading crew needs to receive goods. A telescopic belt conveyor extends a powered belt into the vehicle. Its working reach depends on both distances.",
    application:
      "For a 20 ft or 40 ft container, use the usable internal dimensions and check the door opening. A recessed installation needs additional reach before the boom enters the vehicle. If goods start at floor level, assess a rear incline separately from boom travel.",
    details:
      "An extendable belt conveyor is often described as a telescopic boom conveyor. If your enquiry uses the phrase expandable loading conveyor, specify whether you need a powered telescopic belt. Share package dimensions, weight, target units per hour and whether goods will move in both directions.",
    seoTitle:
      "Specifying Telescopic Reach for Truck and Container Loading | Vivian India",
    slug: "blog/specifying-telescopic-reach-for-truck-and-container-loading",
    metaDescription:
      "Check the vehicle opening, usable internal length and feed height before specifying telescopic reach for a truck or container.",
    searchPhrases:
      "telescopic belt conveyor, telescopic boom conveyor, extendable belt conveyor, expandable loading conveyor",
    products: [{ label: "Telescopic Conveyor", to: "/telescopic-conveyor" }],
    inlineLinks: [
      ["telescopic belt conveyor", "/telescopic-conveyor"],
      ["telescopic boom conveyor", "/telescopic-conveyor"],
      ["extendable belt conveyor", "/telescopic-conveyor"],
      ["expandable loading conveyor", "/telescopic-conveyor"],
    ],
    image: telescopicConveyorImg,
  },
  {
    title: "Planning a Truck Loading Conveyor Around Your Warehouse Floor",
    intro:
      "Draw a side elevation from the warehouse feed point to the truck bed. When goods begin at floor level and the bed is higher, a rear incline belt conveyor can lift sacks or cartons to the main loader. A typical Vivian ground-level layout may serve a truck bed around 1,300–1,400 mm above ground.",
    application:
      "A raised dock near the vehicle bed height can feed the main conveyor directly. For a bed at 1,350 mm, check the available run for the incline before selecting the loader. If goods must travel deep inside the vehicle, specify telescopic reach separately.",
    details:
      "Send the lowest and highest bed heights in your fleet, the dock gap, rear floor space, package details and handling rate. Include whether the truck or lorry loading conveyor must run in reverse for unloading.",
    seoTitle:
      "Planning a Truck Loading Conveyor Around Your Warehouse Floor | Vivian India",
    slug: "blog/planning-a-truck-loading-conveyor-around-your-warehouse-floor",
    metaDescription:
      "Compare floor-level loading with direct dock feeding and identify the measurements needed for a truck loading conveyor.",
    searchPhrases:
      "truck loading conveyor, lorry loading conveyor, ground-level truck loading conveyor, dock-level loading conveyor",
    products: [{ label: "Truck Loader", to: "/truck-loader" }],
    inlineLinks: [
      ["truck or lorry loading conveyor", "/truck-loader"],
      ["truck loading conveyor", "/truck-loader"],
      ["main loader", "/truck-loader"],
    ],
    image: truckLoaderImg,
  },
  {
    title: "Configuring a Butterfly Conveyor for Two Working Heights",
    intro:
      "A butterfly conveyor combines two booms that can be raised and lowered independently. Each boom has its own hydraulic cylinder. That arrangement lets a multi utility conveyor serve loading, unloading or stacking positions with different feed and discharge heights.",
    application:
      "Consider a warehouse that unloads poultry feed sacks from a truck and later feeds the same sacks towards a stack. Draw each transfer as a separate operating position. Include the height at each end and the direction the bags must travel.",
    details:
      "Specify minimum and maximum working heights for both booms, available turning space, bag weight and output. Confirm required boom length independently of hydraulic height adjustment.",
    seoTitle:
      "Configuring a Butterfly Conveyor for Two Working Heights | Vivian India",
    slug: "blog/configuring-a-butterfly-conveyor-for-two-working-heights",
    metaDescription:
      "Plan separate feed and discharge heights for bag loading and stacking with a dual boom hydraulic butterfly conveyor.",
    searchPhrases:
      "butterfly conveyor, multi utility boom conveyor, dual boom hydraulic conveyor",
    products: [
      { label: "Multi Utility Conveyor", to: "/multi-utility-conveyor" },
      { label: "Butterfly Conveyor", to: "/butterfly-conveyor" },
    ],
    inlineLinks: [
      ["butterfly conveyor", "/butterfly-conveyor"],
      ["multi utility conveyor", "/multi-utility-conveyor"],
    ],
    image: butterflyConveyorImg,
  },
  {
    title:
      "Loading With a Hydraulic Tractor Conveyor Where Mains Power Is Unavailable",
    intro:
      "A Vivian tractor conveyor uses a hydraulic belt drive and requires no external electrical supply. It can transfer materials at farm loading points, factory yards and other locations where mains power is unavailable.",
    application:
      "Hydraulic elevation adjustment helps position the discharge for different receiving heights. For example, when loading bags from ground level into a trailer, measure the trailer bed and the available run behind it. Check the area needed to position the tractor and conveyor together.",
    details:
      "Send the tractor make and model, available hydraulic specifications, the material handled, package weight, feed and discharge heights and target rate. Vivian can review hydraulic compatibility and the mounting arrangement.",
    seoTitle:
      "Loading With a Hydraulic Tractor Conveyor Where Mains Power Is Unavailable | Vivian India",
    slug: "blog/loading-with-a-hydraulic-tractor-conveyor-where-mains-power-is-unavailable",
    metaDescription:
      "Assess a hydraulic tractor conveyor for farms and factory yards where external electrical power is unavailable.",
    searchPhrases:
      "hydraulic tractor conveyor, farm loading conveyor, hydraulically driven conveyor, conveyor without mains power",
    products: [{ label: "Tractor Conveyor", to: "/tractor-conveyor" }],
    inlineLinks: [["tractor conveyor", "/tractor-conveyor"]],
    image: tractorConveyorImg,
  },
  {
    title: "Planning a Stainless Steel Spiral Chute Between Floors",
    intro:
      "A stainless steel spiral gravity chute provides a downward path where a straight chute may exceed the available floor area. Start with the floor opening and the direction the product must face when it reaches the receiving equipment.",
    application:
      "Wrapped cartons of the same size may slide differently because their contact surfaces differ. For food or pharmaceutical projects, explain whether the chute touches the package or the product and specify the required finish and cleaning method.",
    details:
      "Provide the total drop, available spiral diameter, entry and exit orientation, package samples and throughput. Flag fragile products or packages with variable wrapping for representative trials.",
    seoTitle:
      "Planning a Stainless Steel Spiral Chute Between Floors | Vivian India",
    slug: "blog/planning-a-stainless-steel-spiral-chute-between-floors",
    metaDescription:
      "Check floor openings, product contact and cleaning requirements when specifying a stainless steel spiral gravity chute.",
    searchPhrases:
      "stainless steel spiral chute, spiral gravity chute, warehouse spiral chute",
    products: [
      {
        label: "Stainless Steel Spiral Gravity Chute",
        to: "/spiral-gravity-chute",
      },
    ],
    inlineLinks: [
      ["stainless steel spiral gravity chute", "/spiral-gravity-chute"],
    ],
    image: spiralChuteImg,
  },
  {
    title: "Designing an FRP Gravity Chute Around the Transfer Point",
    intro:
      "The inlet and outlet are as important as the drop in an FRP gravity chute. A package needs to enter cleanly, travel at a manageable speed and land in the right position for the receiving conveyor or operator.",
    application:
      "Where floor space is limited, compare the path of a straight chute with an FRP spiral. If the receiving belt runs across the outlet, show the required package orientation at handoff so the exit can be reviewed.",
    details:
      "Send the drop height, available run and opening dimensions, product type, maximum size and weight, arrival rate and receiving arrangement. Identify limits on impact, dust or spillage.",
    seoTitle:
      "Designing an FRP Gravity Chute Around the Transfer Point | Vivian India",
    slug: "blog/designing-an-frp-gravity-chute-around-the-transfer-point",
    metaDescription:
      "Plan the inlet, fall and handoff of an FRP gravity chute around the goods and receiving equipment.",
    searchPhrases:
      "gravity chute conveyor, gravity transfer chute, package discharge chute",
    products: [
      { label: "Gravity Chute Conveyor", to: "/gravity-chute-conveyor" },
    ],
    inlineLinks: [["FRP gravity chute", "/gravity-chute-conveyor"]],
    image: gravityChuteImg,
  },
  {
    title: "Choosing a Mobile Belt Conveyor for Multiple Workstations",
    intro:
      "A portable belt conveyor must fit the route between stations as well as the jobs it performs. Check doors, aisle widths, turns and floor conditions before choosing a wheeled frame.",
    application:
      "A mobile conveyor may feed a separate bag stacker or deliver directly to another station. Compare the discharge heights at each work point. In flour or detergent bag handling, for example, package size and surface can affect the belt choice.",
    details:
      "Provide the travel route, floor photographs, working heights, package details and target rate. Confirm whether you need height adjustment, reversible conveying or variable speed.",
    seoTitle:
      "Choosing a Mobile Belt Conveyor for Multiple Workstations | Vivian India",
    slug: "blog/choosing-a-mobile-belt-conveyor-for-multiple-workstations",
    metaDescription:
      "Check aisle clearance, floor condition and discharge heights before choosing a mobile belt conveyor.",
    searchPhrases:
      "mobile belt conveyor, portable belt conveyor, wheeled conveyor",
    products: [{ label: "Mobile Conveyor", to: "/mobile-conveyor" }],
    inlineLinks: [
      ["mobile conveyor", "/mobile-conveyor"],
      ["portable belt conveyor", "/mobile-conveyor"],
    ],
    image: mobileConveyorsImg,
  },
  {
    title: "Matching an Incline or Decline Conveyor to the Product",
    intro:
      "Connecting two elevations starts with the vertical rise or drop and the horizontal room available. The product's grip and stability determine whether a plain, textured, chevron or cleated belt is appropriate.",
    application:
      "A filled sack and a rigid carton can behave differently at the same incline. On a declining line, also check how the product slows, aligns or transfers at the bottom. Review each handoff with the equipment it connects to.",
    details:
      "Send a side elevation with inlet and outlet heights, travel direction, available run and package or bulk material details. Include throughput and the proposed feed and discharge equipment.",
    seoTitle:
      "Matching an Incline or Decline Conveyor to the Product | Vivian India",
    slug: "blog/matching-an-incline-or-decline-conveyor-to-the-product",
    metaDescription:
      "Match belt grip and transfer geometry to your product when moving goods between elevations.",
    searchPhrases:
      "incline belt conveyor, decline belt conveyor, cleated conveyor belt",
    products: [
      {
        label: "Incline Decline Belt Conveyor",
        to: "/incline-decline-conveyor",
      },
    ],
    inlineLinks: [["incline", "/incline-decline-conveyor"]],
    image: inclineDeclineImg,
  },
  {
    title: "Specifying Conveyors for Rail Wagon Cargo Transfers",
    intro:
      "Start with the direction of transfer and the wagon opening. Loading cement sacks from a truck into a wagon requires a different material route from receiving loose grain from a wagon discharge.",
    application:
      "For bagged cargo, check whether mobile, telescopic or staged conveyors suit the access. For loose bulk cargo, define how material leaves the wagon and which hopper or conveyor receives it. Check clearances along the siding and platform.",
    details:
      "Share wagon drawings, cargo details, opening locations, platform levels and tonnes or units per hour. Include adjacent equipment and the available space with a wagon in position.",
    seoTitle:
      "Specifying Conveyors for Rail Wagon Cargo Transfers | Vivian India",
    slug: "blog/specifying-conveyors-for-rail-wagon-cargo-transfers",
    metaDescription:
      "Plan conveyor access and receiving equipment for bagged cargo or loose material transferred by rail wagon.",
    searchPhrases:
      "rail wagon loading conveyor, wagon unloading conveyor, railcar material handling",
    products: [
      { label: "Wagon Loading and Unloading", to: "/wagon-loading-unloading" },
    ],
    inlineLinks: [
      ["wagon discharge", "/wagon-loading-unloading"],
      ["wagon opening", "/wagon-loading-unloading"],
    ],
    image: wagonLoadingImg,
  },
  {
    title: "Routing Material Through a Crushing and Screening Plant",
    intro:
      "Draw a flow diagram from the feed hopper through each processing stage to the stockpiles. Give every output fraction a destination and identify any oversize material returning for further crushing.",
    application:
      "An existing screen with two saleable fractions may require separate discharge conveyors. Their positions depend on outlet levels, required stockpile geometry and transfer clearances. Feed size, moisture and abrasiveness influence the conveyor and chute design.",
    details:
      "Provide plant drawings, material data, tonnes per hour for each stream, screen outlet locations and target stockpile positions. List existing equipment and identify the new supply scope.",
    seoTitle:
      "Routing Material Through a Crushing and Screening Plant | Vivian India",
    slug: "blog/routing-material-through-a-crushing-and-screening-plant",
    metaDescription:
      "Map feed, screened fractions and return routes when planning conveyors for a crushing and screening plant.",
    searchPhrases:
      "crushing and screening plant, aggregate conveyor system, stockpile conveyor",
    products: [
      {
        label: "Crushing and Screening Plant",
        to: "/crushing-screening-plant",
      },
    ],
    inlineLinks: [["discharge conveyors", "/crushing-screening-plant"]],
    image: crushingPlantImg,
  },
  {
    title: "Evaluating Slat Chain Conveyors for Wide or Heavy Components",
    intro:
      "A slat chain conveyor carries products on a series of slats supported by a moving chain system. It can provide a firm carrying surface for suitable containers and industrial components.",
    application:
      "Check how the component lands on the conveyor and how its weight is shared across the slats. A wide plate placed off centre may load one side more heavily. If the finish is sensitive to marking, include the contact material and transfer method in the review.",
    details:
      "Send part drawings, maximum load, load position and overhang, required speed, width and operating temperature. Identify any restrictions on surface contact.",
    seoTitle:
      "Evaluating Slat Chain Conveyors for Wide or Heavy Components | Vivian India",
    slug: "blog/evaluating-slat-chain-conveyors-for-wide-or-heavy-components",
    metaDescription:
      "Assess load position, slat support and surface contact when selecting a slat chain conveyor.",
    searchPhrases:
      "slat chain conveyor, chain driven slat conveyor, industrial component conveyor",
    products: [{ label: "Slat Chain Conveyor", to: "/chain-conveyor" }],
    inlineLinks: [["slat chain conveyor", "/chain-conveyor"]],
    image: chainConveyorImg,
  },
  {
    title: "Designing a Vertical Transfer for Goods Between Levels",
    intro:
      "A vertical conveyor can connect warehouse or production levels where a long incline would take too much floor area. List every feed and discharge level and describe how loads arrive at each station.",
    application:
      "Continuous and reciprocating arrangements suit different operating sequences. If bags arrive continuously but the receiving floor accepts batches, show when each transfer must occur. Include package orientation at the infeed and the required direction at discharge.",
    details:
      "Provide floor elevations and openings, load dimensions and weight, transfers per hour and infeed and discharge drawings. Include the controls and protective arrangements needed for goods handling.",
    seoTitle:
      "Designing a Vertical Transfer for Goods Between Levels | Vivian India",
    slug: "blog/designing-a-vertical-transfer-for-goods-between-levels",
    metaDescription:
      "Compare transfer sequences, load dimensions and floor openings for a vertical goods conveyor.",
    searchPhrases:
      "vertical conveyor, vertical goods conveyor, multilevel material handling",
    products: [{ label: "Vertical Conveyor", to: "/vertical-conveyor" }],
    inlineLinks: [["vertical conveyor", "/vertical-conveyor"]],
    image: verticalConveyorImg,
  },
  {
    title: "Planning the Shore and Vessel Interface for Barge Conveyors",
    intro:
      "Define where bulk material enters the conveyor and where it must discharge. A conveyor mounted on a floating barge has a different scope from a shore-mounted conveyor delivering into a vessel.",
    application:
      "Show the vessel and berth together in a side elevation. Water level and vessel loading can change the discharge geometry. Review reach, access and any covers, chutes or dust connections across the intended operating range.",
    details:
      "Send vessel and jetty drawings, water level range, material density and size, required tonnes per hour and the upstream and downstream equipment.",
    seoTitle:
      "Planning the Shore and Vessel Interface for Barge Conveyors | Vivian India",
    slug: "blog/planning-the-shore-and-vessel-interface-for-barge-conveyors",
    metaDescription:
      "Check vessel geometry, water levels and material flow when planning a barge conveyor interface.",
    searchPhrases:
      "barge loading conveyor, waterfront bulk handling conveyor, shore to barge conveyor",
    products: [{ label: "Barge Conveyor", to: "/barge-conveyor" }],
    inlineLinks: [["floating barge", "/barge-conveyor"]],
    image: bargeConveyorImg,
  },
  {
    title: "Sizing an Overband Magnet for the Operating Belt Load",
    intro:
      "An overband magnetic separator removes suitable ferrous material from a product stream. A self-cleaning unit carries the collected metal away from the main belt to a separate discharge.",
    application:
      "Assess the conveyor while loaded. The belt width and speed, depth of material, clearance above the stream and size of the metal pieces affect selection. Confirm where recovered metal will fall and how it will be collected.",
    details:
      "Provide the operating burden depth, belt data, throughput, available mounting clearance and representative contaminant samples. Identify any separate requirements for nonferrous material.",
    seoTitle:
      "Sizing an Overband Magnet for the Operating Belt Load | Vivian India",
    slug: "blog/sizing-an-overband-magnet-for-the-operating-belt-load",
    metaDescription:
      "Select an overband magnet using actual belt speed, material depth and clearance under operating conditions.",
    searchPhrases:
      "overband magnetic separator, suspended belt magnet, ferrous metal separator",
    products: [
      {
        label: "Overband Magnetic Separator",
        to: "/overband-magnetic-separator",
      },
    ],
    inlineLinks: [
      ["overband magnetic separator", "/overband-magnetic-separator"],
    ],
    image: overbandMagnetImg,
  },
  {
    title: "Designing a Bag Diverter for Multiple Destinations",
    intro:
      "A bag diverter can route sacks from one packing line to different loading points or storage stations. Begin with a drawing of every branch and decide how the destination will be selected.",
    application:
      "Where a diverter feeds a spiral chute, check how the sack reaches the inlet and what orientation it needs at transfer. Include what the line should do if the chute or downstream conveyor is blocked.",
    details:
      "Send bag size and weight, bags per hour, route sketch, destination rules and details of the existing control system.",
    seoTitle:
      "Designing a Bag Diverter for Multiple Destinations | Vivian India",
    slug: "blog/designing-a-bag-diverter-for-multiple-destinations",
    metaDescription:
      "Plan bag destinations, transfer orientation and controls for a diverter serving multiple lines.",
    searchPhrases: "bag diverter, bag routing conveyor, conveyor line diverter",
    products: [{ label: "Bag Diverter", to: "/bag-diverter" }],
    inlineLinks: [["bag diverter", "/bag-diverter"]],
    image: "",
  },
  {
    title: "Specifying a Bag Stacker for Different Storage Heights",
    intro:
      "A bag stacker carries filled sacks towards the team placing them on the stack. Its useful working range depends on the lowest and highest delivery heights, available aisle width and space to reposition the unit.",
    application:
      "Check the largest and smallest sacks at the highest intended delivery point. Flour and grain sacks can differ in shape and grip. Also decide whether sacks will feed directly onto the stacker or arrive from a separate mobile conveyor.",
    details:
      "Provide sack dimensions and weight, intended stack heights, aisle width, desired bags per hour and feed arrangement. State whether hydraulic height adjustment is needed.",
    seoTitle:
      "Specifying a Bag Stacker for Different Storage Heights | Vivian India",
    slug: "blog/specifying-a-bag-stacker-for-different-storage-heights",
    metaDescription:
      "Match a warehouse bag stacker to sack dimensions, aisle space and the required delivery height.",
    searchPhrases:
      "bag stacker conveyor, hydraulic bag stacker, warehouse bag stacking conveyor",
    products: [{ label: "Bag Stacker", to: "/bag-stacker" }],
    inlineLinks: [["bag stacker", "/bag-stacker"]],
    image: bagsStackerImg,
  },
  {
    title: "Preparing a Troughed Belt Conveyor Specification",
    intro:
      "A troughed belt conveyor supports a belt on angled idlers to retain loose material along the route. Capacity in tonnes per hour and bulk density together indicate how much volume the belt needs to carry.",
    application:
      "Record the largest lumps, moisture and abrasiveness before choosing the belt and transfers. An elevated route also needs a drawing showing available headroom and support positions. Include any covers, cleaning arrangements or discharge chutes required.",
    details:
      "Send the material data, throughput, centre distance, elevation profile, operating hours and loading and discharge interfaces.",
    seoTitle: "Preparing a Troughed Belt Conveyor Specification | Vivian India",
    slug: "blog/preparing-a-troughed-belt-conveyor-specification",
    metaDescription:
      "Prepare a troughed belt conveyor specification using material properties, capacity and route details.",
    searchPhrases:
      "troughed belt conveyor, bulk material conveyor, aggregate belt conveyor",
    products: [{ label: "Trough Conveyor", to: "/trough-conveyor" }],
    inlineLinks: [["troughed belt conveyor", "/trough-conveyor"]],
    image: "",
  },
  {
    title: "Selecting a Screw Conveyor for a Defined Feed Duty",
    intro:
      "A screw conveyor moves suitable powder or granules along a tube or trough using a rotating flight. Specify whether it will receive an already regulated feed or control material leaving a hopper.",
    application:
      "Inclination and material behaviour affect both throughput and power. If the line feeds several bins, draw each outlet and describe which bins receive material, in what order and at what rate. Include the cleaning method and access required.",
    details:
      "Provide bulk density, moisture, abrasiveness and temperature, throughput, length and incline, connection sizes and material of construction requirements.",
    seoTitle:
      "Selecting a Screw Conveyor for a Defined Feed Duty | Vivian India",
    slug: "blog/selecting-a-screw-conveyor-for-a-defined-feed-duty",
    metaDescription:
      "Define the feed conditions, material properties and outlet layout before specifying a screw conveyor.",
    searchPhrases:
      "screw conveyor, auger conveyor, tubular screw conveyor, powder handling conveyor",
    products: [{ label: "Screw Conveyors", to: "/screw-conveyor" }],
    inlineLinks: [["screw conveyor", "/screw-conveyor"]],
    image: "",
  },
  {
    title: "Planning a Bucket Elevator From Feed to Discharge",
    intro:
      "A bucket elevator lifts suitable bulk material to an elevated bin or process inlet. Begin with how the material enters at the bottom and how the receiving equipment accepts it at the top.",
    application:
      "Bucket loading and discharge depend on particle size, density, moisture and the potential for damage. For seeds or other fragile material, state the acceptable level of breakage. A robust granule may have different handling priorities.",
    details:
      "Send required capacity, inlet and outlet elevations, material properties, operating schedule and receiving equipment drawings. Identify dust, temperature or cleaning requirements.",
    seoTitle:
      "Planning a Bucket Elevator From Feed to Discharge | Vivian India",
    slug: "blog/planning-a-bucket-elevator-from-feed-to-discharge",
    metaDescription:
      "Select a bucket elevator around material characteristics and the equipment feeding and receiving it.",
    searchPhrases:
      "bucket elevator, grain bucket elevator, vertical bulk material elevator",
    products: [{ label: "Bucket Elevator", to: "/bucket-elevator" }],
    inlineLinks: [["bucket elevator", "/bucket-elevator"]],
    image: bucketElevatorImg,
  },
  {
    title: "Planning an Overhead Conveyor Around the Production Sequence",
    intro:
      "Map the route through loading, processing and unloading before selecting the conveyor. Suspended components on carriers and sacks travelling on an elevated belt require different transfer arrangements.",
    application:
      "For a carrier line through a finishing station, check component support, spacing and clearance through turns. Include the time the component must spend at each process and any temperature or chemical exposure.",
    details:
      "Provide part drawings, maximum carrier load, production rate, building layout and station sequence. Identify access restrictions and available structural support points.",
    seoTitle:
      "Planning an Overhead Conveyor Around the Production Sequence | Vivian India",
    slug: "blog/planning-an-overhead-conveyor-around-the-production-sequence",
    metaDescription:
      "Map production stations, carrier loading and track clearance for an overhead conveyor system.",
    searchPhrases:
      "overhead conveyor system, suspended conveyor, overhead conveyor for assembly",
    products: [{ label: "Overhead Conveyors", to: "/overhead-conveyors" }],
    inlineLinks: [["overhead", "/overhead-conveyors"]],
    image: overheadConveyorsImg,
  },
];
