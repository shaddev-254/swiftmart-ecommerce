// app/page.tsx

import HeroBanner from "@/components/HeroBanner";
import FlashSales from "@/components/FlashSales";
import BestSelling from "@/components/BestSellingProducts";
import PromotionalBanners from "@/components/PromotionalBanners";
import AdditionalSectionsLinks from "@/components/AdditionalSectionsLinks";
import Footer from "@/components/Footer"; // Import the Footer component

export default function Home() {
  return (
    <div className="bg-[#F9FAFB] min-h-screen">
      {/* Hero Banner */}
      <HeroBanner />

      {/* Flash Sales */}
      <div className="container mx-auto mt-6 overflow-hidden">
        <FlashSales />
      </div>

      {/* Best Selling & Trending Products */}
      <div className="container mx-auto mt-6">
        <BestSelling />
      </div>

      {/* Promotional Banners & Ads */}
      <div className="container mx-auto mt-6">
        <PromotionalBanners />
      </div>

      {/* Additional Sections (Explore More) */}
      <div className="container mx-auto mt-6">
        <AdditionalSectionsLinks />
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}
