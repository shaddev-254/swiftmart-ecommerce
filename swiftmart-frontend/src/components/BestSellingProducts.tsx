"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import Image from "next/image";
import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/autoplay";

const products = [
  {
    id: 1,
    name: "Wireless Earbuds",
    image: "/images/earbuds.jpg",
    price: "$29.99",
  },
  {
    id: 2,
    name: "Smart Watch",
    image: "/images/smartwatch.jpg",
    price: "$59.99",
  },
  {
    id: 3,
    name: "Gaming Headset",
    image: "/images/headset.jpg",
    price: "$39.99",
  },
  {
    id: 4,
    name: "Bluetooth Speaker",
    image: "/images/speaker.jpg",
    price: "$25.99",
  },
  {
    id: 5,
    name: "Laptop",
    image: "/images/laptop.jpg",
    price: "$799.99",
  },
  {
    id: 6,
    name: "Smartphone",
    image: "/images/smartphone.jpg",
    price: "$499.99",
  },
];

export default function BestSellingProducts() {
  return (
    <section className="bg-white py-8">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">
            Best Selling & Trending Products
          </h2>
          <Link
            href="/products"
            className="text-teal-600 font-semibold hover:underline"
          >
            See All
          </Link>
        </div>
        <Swiper
          modules={[Autoplay, Navigation]}
          spaceBetween={20}
          slidesPerView={1}
          navigation
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          breakpoints={{
            640: { slidesPerView: 2 },
            768: { slidesPerView: 3 },
            1024: { slidesPerView: 4 },
          }}
          className="pb-8"
        >
          {products.map((product) => (
            <SwiperSlide key={product.id}>
              <div className="bg-gray-100 p-4 rounded-lg shadow-md hover:shadow-lg transition h-full flex flex-col">
                <div className="relative h-40 w-full mb-4">
                  <Image
                    src={product.image}
                    alt={product.name}
                    layout="fill"
                    objectFit="cover"
                    className="rounded-lg"
                  />
                </div>
                <h3 className="text-lg font-medium text-gray-700 mb-2">
                  {product.name}
                </h3>
                <p className="text-orange-600 font-bold mb-2">
                  {product.price}
                </p>
                <button className="mt-auto w-full bg-teal-600 text-white py-2 rounded-md flex items-center justify-center gap-2 hover:bg-teal-700 transition">
                  <ShoppingCart size={18} /> Add to Cart
                </button>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
