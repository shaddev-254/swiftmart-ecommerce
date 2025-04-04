"use client";

import Link from "next/link";

const sections = [
  { name: "Customer Reviews & Testimonials", link: "/reviews", color: "from-purple-500 to-purple-700" },
  { name: "Partner & Brand Logos", link: "/partners", color: "from-blue-500 to-blue-700" },
  { name: "Newsletter Subscription", link: "/newsletter", color: "from-green-500 to-green-700" },
  { name: "Latest Blog Posts", link: "/blog", color: "from-orange-500 to-orange-700" },
  { name: "Store Policies & Information", link: "/policies", color: "from-red-500 to-red-700" },
  { name: "Social Media", link: "/social", color: "from-pink-500 to-pink-700" },
  { name: "Special Offers & Deals", link: "/special-offers", color: "from-yellow-500 to-yellow-700" },
  { name: "Live Chat Support", link: "/support", color: "from-teal-500 to-teal-700" },
];

export default function AdditionalSectionsLinks() {
  return (
    <section className="bg-white py-10">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          Explore More
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {sections.map((section, index) => (
            <Link
              key={index}
              href={section.link}
              className={`block rounded-lg p-6 text-center text-white font-semibold text-lg 
                          bg-gradient-to-r ${section.color} shadow-lg hover:scale-105 transition-transform`}
            >
              {section.name}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
