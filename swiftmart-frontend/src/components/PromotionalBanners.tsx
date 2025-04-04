"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import Link from "next/link";
import "swiper/css";
import "swiper/css/autoplay";

const ads = [
  {
    image: "/images/promo1.jpg",
    title: "Buy One Get One Free",
    subtitle: "Limited time offer on selected items.",
    link: "/promotions/bogo",
  },
  {
    image: "/images/promo2.jpg",
    title: "Up to 50% Off",
    subtitle: "Save big on electronics and more.",
    link: "/promotions/electronics",
  },
  {
    image: "/images/promo3.jpg",
    title: "New Arrivals",
    subtitle: "Discover our latest collections.",
    link: "/promotions/new-arrivals",
  },
];

export default function PromotionalBanners() {
  return (
    <section className="bg-white py-8">
      <div className="container mx-auto px-4">
        <Swiper
          modules={[Autoplay]}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          loop
          className="rounded-lg overflow-hidden"
        >
          {ads.map((ad, index) => (
            <SwiperSlide key={index}>
              <div className="relative w-full h-64">
                <img
                  src={ad.image}
                  alt={ad.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black bg-opacity-40 flex flex-col items-center justify-center text-white p-4">
                  <h3 className="text-2xl font-bold mb-2">{ad.title}</h3>
                  <p className="text-lg mb-4">{ad.subtitle}</p>
                  <Link
                    href={ad.link}
                    className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded transition"
                  >
                    Learn More
                  </Link>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
