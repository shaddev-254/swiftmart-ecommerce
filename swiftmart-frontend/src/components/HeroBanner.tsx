"use client";

import { useRouter } from "next/navigation";
import Image from "next/image";
import { ChevronRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/autoplay";

const heroImages = ["/hero1.jpg", "/hero2.jpg", "/hero3.jpg"];

export default function HeroBanner() {
  const router = useRouter();

  return (
    <div className="relative w-full h-[400px] bg-[#0D9488]">
      {/* 🔥 Fixed Overlay Text */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center px-4 z-20">
        <h1 className="text-4xl font-bold mb-4 drop-shadow-lg">Welcome to SwiftMart</h1>
        <button
          onClick={() => router.push("/products")}
          className="bg-orange-500 text-white px-6 py-3 rounded-md flex items-center gap-2 hover:bg-orange-600 transition shadow-lg"
        >
          Shop Now <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* 🚀 Swiper Slider */}
      <Swiper
        modules={[Autoplay]}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        loop
        className="relative w-full h-full z-10"
      >
        {heroImages.map((src, index) => (
          <SwiperSlide key={index} className="relative w-full h-full">
            <Image src={src} alt={`Hero ${index + 1}`} layout="fill" objectFit="cover" priority />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
