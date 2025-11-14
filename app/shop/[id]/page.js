import { notFound } from "next/navigation";
import React from "react";
import AddToCartButton from "./addToCartButton";
import productsData from "../../../data/products.json";
import ProductCard from "../../../components/ProductCard";
import Link from "next/link";
const products = productsData;

export default function ProductDetailsPage({ params }) {
  const resolvedParams = React.use(params);
  const productId = resolvedParams?.id;
  if (!productId) {
    return notFound();
  }

  const product = products.find((p) => String(p.id) === String(productId));

  if (!product) {
    return notFound();
  }

  const similarProducts = products
    .filter((p) => String(p.id) !== String(productId))
    .slice(0, 4);

  return (
    <div className="container mx-auto p-4">
      <div className="flex rounded-md overflow-hidden shadow-lg w-fit mb-6">
        <Link href="/">
          <button
            className="flex items-center space-x-2 px-4 py-2 text-white text-sm font-medium 
                     bg-[#1E293B] hover:bg-[#15202e] border-1 border-gray-800 transition duration-150 
                     border-r border-gray-700/50 
                     rounded-tl-md rounded-bl-md"
            aria-label="Go to Home Page"
          >
            <span>Home</span>
          </button>
        </Link>

        <button
          className="px-4 py-2 bg-[#161728] border-1 border-gray-800 text-white text-sm font-medium  
                   rounded-tr-md rounded-br-md"
          aria-label="Stay on current Product Page"
        >
          Product
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        <div className="bg-gray-200 h-96 rounded-lg flex items-center justify-center text-gray-500">
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </div>

        <div>
          <h1 className="text-4xl font-extrabold mb-4">{product.name}</h1>
          <div className="mb-8">
            <span className="">{product.category}</span>
          </div>
          <p className="text-2xl font-bold text-teal-600 mb-6">
            $ {product.price.toLocaleString()}  
          </p>

          <p className="text-gray-600 mb-8 leading-relaxed">
            {product.description}
          </p>
          <AddToCartButton product={product} />
        </div>
      </div>
      <hr className="my-12" />
      <h2 className="text-3xl font-bold mb-6">Similar Products</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {similarProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
