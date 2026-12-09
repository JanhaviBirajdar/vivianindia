import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { StickyContactWidget } from "@/components/StickyContactWidget";
import { buyingGuides } from "@/data/buyingGuides";
import { HomePage } from "@/pages/HomePage";
import { AboutPage } from "@/pages/AboutPage";
import { TypesOfConveyorsPage } from "@/pages/TypesOfConveyorsPage";
import { SpecialPurposeConveyorPage } from "@/pages/SpecialPurposeConveyorPage";
import { ContactPage } from "@/pages/ContactPage";
import { PrivacyPolicyPage } from "@/pages/PrivacyPolicyPage";
import { VideoGalleryPage } from "@/pages/VideoGalleryPage";
import { NotFoundPage } from "@/pages/NotFoundPage";
import { BlogPage } from "@/pages/blog/BlogPage";
import { BlogGuidePage } from "@/pages/blog/BlogGuidePage";

import { TelescopicConveyorPage } from "@/pages/products/TelescopicConveyorPage";
import { MobileConveyorPage } from "@/pages/products/MobileConveyorPage";
import { TruckLoaderPage } from "@/pages/products/TruckLoaderPage";
import { BagStackerPage } from "@/pages/products/BagStackerPage";
import { TroughConveyorPage } from "@/pages/products/TroughConveyorPage";
import { MultiUtilityConveyorPage } from "@/pages/products/MultiUtilityConveyorPage";
import { InclineDeclineConveyorPage } from "@/pages/products/InclineDeclineConveyorPage";
import { VerticalConveyorPage } from "@/pages/products/VerticalConveyorPage";
import { ScrewConveyorPage } from "@/pages/products/ScrewConveyorPage";
import { WagonLoadingPage } from "@/pages/products/WagonLoadingPage";
import { TractorConveyorPage } from "@/pages/products/TractorConveyorPage";
import { BargeConveyorPage } from "@/pages/products/BargeConveyorPage";
import { BucketElevatorPage } from "@/pages/products/BucketElevatorPage";
import { BagDiverterPage } from "@/pages/products/BagDiverterPage";
import { SpiralGravityChutePage } from "@/pages/products/SpiralGravityChutePage";
import { CrushingScreeningPlantPage } from "@/pages/products/CrushingScreeningPlantPage";
import { OverbandMagneticSeparatorPage } from "@/pages/products/OverbandMagneticSeparatorPage";
import { OverheadConveyorsPage } from "@/pages/products/OverheadConveyorsPage";
import { GravityChuteConveyorPage } from "@/pages/products/GravityChuteConveyorPage";
import { ChainConveyorPage } from "@/pages/products/ChainConveyorPage";
import { ButterflyConveyorPage } from "@/pages/products/ButterflyConveyorPage";
import { PricingPage } from "@/pages/pricing/PricingPage";
import { TelescopicConveyorPricePage } from "@/pages/pricing/TelescopicConveyorPricePage";
import { TruckLoaderPricePage } from "@/pages/pricing/TruckLoaderPricePage";
import { MobileConveyorPricePage } from "@/pages/pricing/MobileConveyorPricePage";
import { BagStackerPricePage } from "@/pages/pricing/BagStackerPricePage";
import { MultiUtilityConveyorPricePage } from "@/pages/pricing/MultiUtilityConveyorPricePage";
import { BestConveyorManufacturersInPunePost } from "@/pages/blog/posts/BestConveyorManufacturersInPunePost";
import { TruckLoaderConveyorPost } from "@/pages/blog/posts/TruckLoaderConveyorPost";
import { MobileConveyorsPost } from "@/pages/blog/posts/MobileConveyorsPost";
import { TelescopicConveyor2Post } from "@/pages/blog/posts/TelescopicConveyor2Post";
import { PaperBundleRollTruckLoadingConveyorPost } from "@/pages/blog/posts/PaperBundleRollTruckLoadingConveyorPost";
import { GasCylinderLoadingConveyorsPost } from "@/pages/blog/posts/GasCylinderLoadingConveyorsPost";
import { AppleBoxesBagStackerConveyorsPost } from "@/pages/blog/posts/AppleBoxesBagStackerConveyorsPost";
import { RiceBranBagsStackerConveyorsPost } from "@/pages/blog/posts/RiceBranBagsStackerConveyorsPost";
import { SoybeanBagsStackerConveyorsPost } from "@/pages/blog/posts/SoybeanBagsStackerConveyorsPost";
import { GelatineEdibleBagMobileConveyorsPost } from "@/pages/blog/posts/GelatineEdibleBagMobileConveyorsPost";
import { DalBesanBagsMobileConveyorsPost } from "@/pages/blog/posts/DalBesanBagsMobileConveyorsPost";
import { SpicesBagMobileConveyorsPost } from "@/pages/blog/posts/SpicesBagMobileConveyorsPost";
import { DetergentBagsMobileConveyorsPost } from "@/pages/blog/posts/DetergentBagsMobileConveyorsPost";
import { MaidaBagsTelescopicConveyorPost } from "@/pages/blog/posts/MaidaBagsTelescopicConveyorPost";
import { ElectronicAppliancesBoxesTelescopicConveyorPost } from "@/pages/blog/posts/ElectronicAppliancesBoxesTelescopicConveyorPost";
import { PharmaProductsTelescopicConveyorsPost } from "@/pages/blog/posts/PharmaProductsTelescopicConveyorsPost";
import { FishFeedTelescopicConveyorsPost } from "@/pages/blog/posts/FishFeedTelescopicConveyorsPost";
import { IceCreamTelescopicConveyorPost } from "@/pages/blog/posts/IceCreamTelescopicConveyorPost";
import { SoapTelescopicConveyorsPost } from "@/pages/blog/posts/SoapTelescopicConveyorsPost";
import { AnimalFeedBagsTelescopicConveyorPost } from "@/pages/blog/posts/AnimalFeedBagsTelescopicConveyorPost";
import { FertilizerBagTelescopicConveyorPost } from "@/pages/blog/posts/FertilizerBagTelescopicConveyorPost";
import { DocOilCakeTruckLoaderConveyorsPost } from "@/pages/blog/posts/DocOilCakeTruckLoaderConveyorsPost";
import { OilTinTruckLoaderConveyorsPost } from "@/pages/blog/posts/OilTinTruckLoaderConveyorsPost";
import { PaintPuttiPuttyBagsTruckLoaderConveyorsPost } from "@/pages/blog/posts/PaintPuttiPuttyBagsTruckLoaderConveyorsPost";
import { RumBottleBoxesCarryingConveyorsPost } from "@/pages/blog/posts/RumBottleBoxesCarryingConveyorsPost";
import { FabricRollsLoadingConveyorPost } from "@/pages/blog/posts/FabricRollsLoadingConveyorPost";
import { WheatBagStackersConveyorPost } from "@/pages/blog/posts/WheatBagStackersConveyorPost";
import { CorrugatedBoxConveyorBagStackerPost } from "@/pages/blog/posts/CorrugatedBoxConveyorBagStackerPost";
import { SugarBagsStackerConveyorsPost } from "@/pages/blog/posts/SugarBagsStackerConveyorsPost";
import { GypsumPlasterBagStackerConveyorsPost } from "@/pages/blog/posts/GypsumPlasterBagStackerConveyorsPost";
import { OverbandMagneticSeparatorPost } from "@/pages/blog/posts/OverbandMagneticSeparatorPost";
import { FrpChutePost } from "@/pages/blog/posts/FrpChutePost";
import { MultiutilityConveyorPost } from "@/pages/blog/posts/MultiutilityConveyorPost";
import { ChuteConveyorPost } from "@/pages/blog/posts/ChuteConveyorPost";
import { CementBagLoadingConveyorPost } from "@/pages/blog/posts/CementBagLoadingConveyorPost";
import { BarbedWireBundleCarryingConveyorsPost } from "@/pages/blog/posts/BarbedWireBundleCarryingConveyorsPost";
import { PolymerBagCarryingConveyorsPost } from "@/pages/blog/posts/PolymerBagCarryingConveyorsPost";
import { MaizeFlourBagsTruckLoaderConveyorPost } from "@/pages/blog/posts/MaizeFlourBagsTruckLoaderConveyorPost";
import { WhiskeyBottleBoxTruckLoadingConveyorsPost } from "@/pages/blog/posts/WhiskeyBottleBoxTruckLoadingConveyorsPost";
import { BriquetteConveyorPost } from "@/pages/blog/posts/BriquetteConveyorPost";
import { ColdStorageConveyorPost } from "@/pages/blog/posts/ColdStorageConveyorPost";
import { WarehouseBagStackingDeStackingConveyorPost } from "@/pages/blog/posts/WarehouseBagStackingDeStackingConveyorPost";
import { WarehouseGroundToMezzanineConveyorPost } from "@/pages/blog/posts/WarehouseGroundToMezzanineConveyorPost";
import { WagonRailcarLoadingOrUnloadingConveyorPost } from "@/pages/blog/posts/WagonRailcarLoadingOrUnloadingConveyorPost";
import { TelescopicConveyorPost } from "@/pages/blog/posts/TelescopicConveyorPost";
import { BulkMaterialHandingConveyorMiningConveyorPost } from "@/pages/blog/posts/BulkMaterialHandingConveyorMiningConveyorPost";
import { IndiaIsMovingTowardsSemiMechanization2Post } from "@/pages/blog/posts/IndiaIsMovingTowardsSemiMechanization2Post";
import { HydraulicConveyorPost } from "@/pages/blog/posts/HydraulicConveyorPost";
import { CoalConveyorPost } from "@/pages/blog/posts/CoalConveyorPost";
import { CementConveyorPost } from "@/pages/blog/posts/CementConveyorPost";
import { BottleConveyorSystemRequirementsPost } from "@/pages/blog/posts/BottleConveyorSystemRequirementsPost";
import { GrainConveyorPost } from "@/pages/blog/posts/GrainConveyorPost";
import { WagonLoadingUnloadingCalculationPost } from "@/pages/blog/posts/WagonLoadingUnloadingCalculationPost";
import { WagonLoadingPost } from "@/pages/blog/posts/WagonLoadingPost";
import { BagConveyorPost } from "@/pages/blog/posts/BagConveyorPost";
import { KilnBrickConveyorPost } from "@/pages/blog/posts/KilnBrickConveyorPost";

export function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route
            path="/types-of-conveyors"
            element={<TypesOfConveyorsPage />}
          />
          <Route
            path="/special-purpose-conveyor"
            element={<SpecialPurposeConveyorPage />}
          />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />

          <Route
            path="/telescopic-conveyor"
            element={<TelescopicConveyorPage />}
          />
          <Route path="/mobile-conveyor" element={<MobileConveyorPage />} />
          <Route path="/truck-loader" element={<TruckLoaderPage />} />
          <Route path="/bag-stacker" element={<BagStackerPage />} />
          <Route path="/trough-conveyor" element={<TroughConveyorPage />} />
          <Route
            path="/multi-utility-conveyor"
            element={<MultiUtilityConveyorPage />}
          />
          <Route
            path="/incline-decline-conveyor"
            element={<InclineDeclineConveyorPage />}
          />
          <Route path="/vertical-conveyor" element={<VerticalConveyorPage />} />
          <Route path="/screw-conveyor" element={<ScrewConveyorPage />} />
          <Route
            path="/wagon-loading-unloading"
            element={<WagonLoadingPage />}
          />
          <Route path="/tractor-conveyor" element={<TractorConveyorPage />} />
          <Route path="/barge-conveyor" element={<BargeConveyorPage />} />
          <Route path="/bucket-elevator" element={<BucketElevatorPage />} />
          <Route path="/bag-diverter" element={<BagDiverterPage />} />
          <Route
            path="/spiral-gravity-chute"
            element={<SpiralGravityChutePage />}
          />
          <Route
            path="/crushing-screening-plant"
            element={<CrushingScreeningPlantPage />}
          />
          <Route
            path="/overband-magnetic-separator"
            element={<OverbandMagneticSeparatorPage />}
          />
          <Route
            path="/overhead-conveyors"
            element={<OverheadConveyorsPage />}
          />
          <Route
            path="/gravity-chute-conveyor"
            element={<GravityChuteConveyorPage />}
          />
          <Route path="/chain-conveyor" element={<ChainConveyorPage />} />
          <Route
            path="/butterfly-conveyor"
            element={<ButterflyConveyorPage />}
          />

          <Route path="/pricing" element={<PricingPage />} />
          <Route
            path="/telescopic-conveyor-price"
            element={<TelescopicConveyorPricePage />}
          />
          <Route
            path="/truck-loader-price"
            element={<TruckLoaderPricePage />}
          />
          <Route
            path="/mobile-conveyor-price"
            element={<MobileConveyorPricePage />}
          />
          <Route path="/bag-stacker-price" element={<BagStackerPricePage />} />
          <Route
            path="/multi-utility-conveyor-price"
            element={<MultiUtilityConveyorPricePage />}
          />

          <Route path="/blog" element={<BlogPage />} />
          <Route
            path="/2025/05/02/best-conveyor-manufacturers-in-pune"
            element={<BestConveyorManufacturersInPunePost />}
          />
          <Route
            path="/2025/04/09/truck-loader-conveyor"
            element={<TruckLoaderConveyorPost />}
          />
          <Route
            path="/2025/04/09/mobile-conveyors"
            element={<MobileConveyorsPost />}
          />
          <Route
            path="/2025/04/09/telescopic-conveyor-2"
            element={<TelescopicConveyor2Post />}
          />
          <Route
            path="/2025/02/11/paper-bundle-roll-truck-loading-conveyor"
            element={<PaperBundleRollTruckLoadingConveyorPost />}
          />
          <Route
            path="/2025/02/11/gas-cylinder-loading-conveyors"
            element={<GasCylinderLoadingConveyorsPost />}
          />
          <Route
            path="/2024/02/19/apple-boxes-bag-stacker-conveyors"
            element={<AppleBoxesBagStackerConveyorsPost />}
          />
          <Route
            path="/2024/02/19/rice-bran-bags-stacker-conveyors"
            element={<RiceBranBagsStackerConveyorsPost />}
          />
          <Route
            path="/2024/02/19/soybean-bags-stacker-conveyors"
            element={<SoybeanBagsStackerConveyorsPost />}
          />
          <Route
            path="/2024/02/19/gelatine-edible-bag-mobile-conveyors"
            element={<GelatineEdibleBagMobileConveyorsPost />}
          />
          <Route
            path="/2024/02/19/dal-besan-bags-mobile-conveyors"
            element={<DalBesanBagsMobileConveyorsPost />}
          />
          <Route
            path="/2024/02/19/spices-bag-mobile-conveyors"
            element={<SpicesBagMobileConveyorsPost />}
          />
          <Route
            path="/2024/02/19/detergent-bags-mobile-conveyors"
            element={<DetergentBagsMobileConveyorsPost />}
          />
          <Route
            path="/2024/02/19/maida-bags-telescopic-conveyor"
            element={<MaidaBagsTelescopicConveyorPost />}
          />
          <Route
            path="/2024/02/19/electronic-appliances-boxes-telescopic-conveyor"
            element={<ElectronicAppliancesBoxesTelescopicConveyorPost />}
          />
          <Route
            path="/2024/02/19/pharma-products-telescopic-conveyors"
            element={<PharmaProductsTelescopicConveyorsPost />}
          />
          <Route
            path="/2024/02/19/fish-feed-telescopic-conveyors"
            element={<FishFeedTelescopicConveyorsPost />}
          />
          <Route
            path="/2024/02/19/ice-cream-telescopic-conveyor"
            element={<IceCreamTelescopicConveyorPost />}
          />
          <Route
            path="/2024/02/19/soap-telescopic-conveyors"
            element={<SoapTelescopicConveyorsPost />}
          />
          <Route
            path="/2024/02/19/animal-feed-bags-telescopic-conveyor"
            element={<AnimalFeedBagsTelescopicConveyorPost />}
          />
          <Route
            path="/2024/02/19/fertilizer-bag-telescopic-conveyor"
            element={<FertilizerBagTelescopicConveyorPost />}
          />
          <Route
            path="/2024/02/19/doc-oil-cake-truck-loader-conveyors"
            element={<DocOilCakeTruckLoaderConveyorsPost />}
          />
          <Route
            path="/2024/02/19/oil-tin-truck-loader-conveyors"
            element={<OilTinTruckLoaderConveyorsPost />}
          />
          <Route
            path="/2024/02/19/paint-putti-putty-bags-truck-loader-conveyors"
            element={<PaintPuttiPuttyBagsTruckLoaderConveyorsPost />}
          />
          <Route
            path="/2024/02/16/rum-bottle-boxes-carrying-conveyors"
            element={<RumBottleBoxesCarryingConveyorsPost />}
          />
          <Route
            path="/2024/02/16/fabric-rolls-loading-conveyor"
            element={<FabricRollsLoadingConveyorPost />}
          />
          <Route
            path="/2024/02/19/wheat-bag-stackers-conveyor"
            element={<WheatBagStackersConveyorPost />}
          />
          <Route
            path="/2024/02/19/corrugated-box-conveyor-bag-stacker"
            element={<CorrugatedBoxConveyorBagStackerPost />}
          />
          <Route
            path="/2024/02/19/sugar-bags-stacker-conveyors"
            element={<SugarBagsStackerConveyorsPost />}
          />
          <Route
            path="/2024/02/19/gypsum-plaster-bag-stacker-conveyors"
            element={<GypsumPlasterBagStackerConveyorsPost />}
          />
          <Route
            path="/2025/01/16/overband-magnetic-separator"
            element={<OverbandMagneticSeparatorPost />}
          />
          <Route path="/2024/12/26/frp-chute" element={<FrpChutePost />} />
          <Route
            path="/2024/03/04/multiutility-conveyor"
            element={<MultiutilityConveyorPost />}
          />
          <Route
            path="/2024/03/04/chute-conveyor"
            element={<ChuteConveyorPost />}
          />
          <Route
            path="/2024/02/16/cement-bag-loading-conveyor"
            element={<CementBagLoadingConveyorPost />}
          />
          <Route
            path="/2024/02/16/barbed-wire-bundle-carrying-conveyors"
            element={<BarbedWireBundleCarryingConveyorsPost />}
          />
          <Route
            path="/2024/02/16/polymer-bag-carrying-conveyors"
            element={<PolymerBagCarryingConveyorsPost />}
          />
          <Route
            path="/2024/02/16/maize-flour-bags-truck-loader-conveyor"
            element={<MaizeFlourBagsTruckLoaderConveyorPost />}
          />
          <Route
            path="/2024/02/16/whiskey-bottle-box-truck-loading-conveyors"
            element={<WhiskeyBottleBoxTruckLoadingConveyorsPost />}
          />
          <Route
            path="/2023/09/04/briquette-conveyor"
            element={<BriquetteConveyorPost />}
          />
          <Route
            path="/2023/07/05/cold-storage-conveyor"
            element={<ColdStorageConveyorPost />}
          />
          <Route
            path="/2023/07/05/warehouse-bag-stacking-de-stacking-conveyor"
            element={<WarehouseBagStackingDeStackingConveyorPost />}
          />
          <Route
            path="/2023/07/05/warehouse-ground-to-mezzanine-conveyor"
            element={<WarehouseGroundToMezzanineConveyorPost />}
          />
          <Route
            path="/2023/07/05/wagon-railcar-loading-or-unloading-conveyor"
            element={<WagonRailcarLoadingOrUnloadingConveyorPost />}
          />
          <Route
            path="/2023/07/05/telescopic-conveyor"
            element={<TelescopicConveyorPost />}
          />
          <Route
            path="/2023/07/05/bulk-material-handing-conveyor-mining-conveyor"
            element={<BulkMaterialHandingConveyorMiningConveyorPost />}
          />
          <Route
            path="/2023/02/02/india-is-moving-towards-semi-mechanization-2"
            element={<IndiaIsMovingTowardsSemiMechanization2Post />}
          />
          <Route
            path="/2023/01/09/hydraulic-conveyor"
            element={<HydraulicConveyorPost />}
          />
          <Route
            path="/2023/01/09/coal-conveyor"
            element={<CoalConveyorPost />}
          />
          <Route
            path="/2023/01/09/cement-conveyor"
            element={<CementConveyorPost />}
          />
          <Route
            path="/2023/01/09/bottle-conveyor-system-requirements"
            element={<BottleConveyorSystemRequirementsPost />}
          />
          <Route
            path="/2023/01/09/grain-conveyor"
            element={<GrainConveyorPost />}
          />
          <Route
            path="/2022/12/18/wagon-loading-unloading-calculation"
            element={<WagonLoadingUnloadingCalculationPost />}
          />
          <Route
            path="/2022/12/18/wagon-loading"
            element={<WagonLoadingPost />}
          />
          <Route
            path="/2022/11/23/bag-conveyor"
            element={<BagConveyorPost />}
          />
          <Route
            path="/2025/09/02/kiln-brick-conveyor"
            element={<KilnBrickConveyorPost />}
          />
          <Route
            path="/2025/09/01/kiln-bricks-conveyor"
            element={<KilnBrickConveyorPost />}
          />
          <Route
            path="/blog/specifying-telescopic-reach-for-truck-and-container-loading"
            element={<BlogGuidePage guide={buyingGuides[0]} />}
          />
          <Route
            path="/blog/planning-a-truck-loading-conveyor-around-your-warehouse-floor"
            element={<BlogGuidePage guide={buyingGuides[1]} />}
          />
          <Route
            path="/blog/configuring-a-butterfly-conveyor-for-two-working-heights"
            element={<BlogGuidePage guide={buyingGuides[2]} />}
          />
          <Route
            path="/blog/loading-with-a-hydraulic-tractor-conveyor-where-mains-power-is-unavailable"
            element={<BlogGuidePage guide={buyingGuides[3]} />}
          />
          <Route
            path="/blog/planning-a-stainless-steel-spiral-chute-between-floors"
            element={<BlogGuidePage guide={buyingGuides[4]} />}
          />
          <Route
            path="/blog/designing-an-frp-gravity-chute-around-the-transfer-point"
            element={<BlogGuidePage guide={buyingGuides[5]} />}
          />
          <Route
            path="/blog/choosing-a-mobile-belt-conveyor-for-multiple-workstations"
            element={<BlogGuidePage guide={buyingGuides[6]} />}
          />
          <Route
            path="/blog/matching-an-incline-or-decline-conveyor-to-the-product"
            element={<BlogGuidePage guide={buyingGuides[7]} />}
          />
          <Route
            path="/blog/specifying-conveyors-for-rail-wagon-cargo-transfers"
            element={<BlogGuidePage guide={buyingGuides[8]} />}
          />
          <Route
            path="/blog/routing-material-through-a-crushing-and-screening-plant"
            element={<BlogGuidePage guide={buyingGuides[9]} />}
          />
          <Route
            path="/blog/evaluating-slat-chain-conveyors-for-wide-or-heavy-components"
            element={<BlogGuidePage guide={buyingGuides[10]} />}
          />
          <Route
            path="/blog/designing-a-vertical-transfer-for-goods-between-levels"
            element={<BlogGuidePage guide={buyingGuides[11]} />}
          />
          <Route
            path="/blog/planning-the-shore-and-vessel-interface-for-barge-conveyors"
            element={<BlogGuidePage guide={buyingGuides[12]} />}
          />
          <Route
            path="/blog/sizing-an-overband-magnet-for-the-operating-belt-load"
            element={<BlogGuidePage guide={buyingGuides[13]} />}
          />
          <Route
            path="/blog/designing-a-bag-diverter-for-multiple-destinations"
            element={<BlogGuidePage guide={buyingGuides[14]} />}
          />
          <Route
            path="/blog/specifying-a-bag-stacker-for-different-storage-heights"
            element={<BlogGuidePage guide={buyingGuides[15]} />}
          />
          <Route
            path="/blog/preparing-a-troughed-belt-conveyor-specification"
            element={<BlogGuidePage guide={buyingGuides[16]} />}
          />
          <Route
            path="/blog/selecting-a-screw-conveyor-for-a-defined-feed-duty"
            element={<BlogGuidePage guide={buyingGuides[17]} />}
          />
          <Route
            path="/blog/planning-a-bucket-elevator-from-feed-to-discharge"
            element={<BlogGuidePage guide={buyingGuides[18]} />}
          />
          <Route
            path="/blog/planning-an-overhead-conveyor-around-the-production-sequence"
            element={<BlogGuidePage guide={buyingGuides[19]} />}
          />

          <Route path="/:slug" element={<VideoGalleryPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
        <StickyContactWidget />
      </div>
    </BrowserRouter>
  );
}

export default App;
