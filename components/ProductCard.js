import Link from "next/link";

const ProductCard = ({ product }) => {
  return (
    <Link
      href={`/shop/${product.id}`}
      className="block bg-gray-800 rounded-lg overflow-hidden shadow-lg hover:shadow-accent/50 transition duration-300 transform hover:-translate-y-1"
    >
      <div className="h-40 bg-gray-700">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="p-4">
        <p className="text-xs text-gray-400 uppercase">{product.category}</p>
        <h3 className="text-lg font-semibold h-12 mt-1 line-clamp-2">
          {product.name}
        </h3>
        <p className="text-accent font-bold mt-2 ">
          ${product.price.toFixed(2)}
        </p>
      </div>
    </Link>
  );
};

export default ProductCard;
