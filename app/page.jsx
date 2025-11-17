"use client";

import products from "../data/products.json";
import ProductCard from "../components/ProductCard";
import { useState } from "react";

export default function Home() {
  const [showAll, setShowAll] = useState(false);
  const Products = showAll ? products : products.slice(0, 4);
  const handleViewAllClick = (e) => {
    e.preventDefault();
    setShowAll(true);
  };

  return (
    <div>
      <section className="text-center py-24 sm:py-32 px-4">
        <h1 className="text-5xl sm:text-6xl font-extrabold mb-6">
          <span className=" text-teal-600">All Your Digital Products</span>
          <br></br>
          <span className=" text-teal-600"> Is One Click Away.</span>
        </h1>
        <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
          Start Exploring State of Art Assets Now!
        </p>
        <div className="flex justify-center space-x-4">
          <button className="bg-accent hover:bg-teal-600 text-white font-bold py-3 px-8 rounded-lg transition duration-300">
            Get Started
          </button>
          <button className="border border-accent text-accent hover:bg-accent hover:text-white font-bold py-3 px-8 rounded-lg transition duration-300">
            Learn More
          </button>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 pb-16">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-bold">Brand New</h2>
          {!showAll && (
            <a
              href="#"
              onClick={handleViewAllClick}
              className="text-accent hover:underline flex items-center cursor-pointer"
            >
              View All Collection →
            </a>
          )}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {Products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
