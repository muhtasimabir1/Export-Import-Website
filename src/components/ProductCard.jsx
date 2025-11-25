import React from 'react';
import { Link } from 'react-router-dom';
import { FaStar } from 'react-icons/fa';

const ProductCard = ({ product }) => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow">
      <img
        src={product.productImage}
        alt={product.productName}
        className="w-full h-48 object-cover"
      />
      <div className="p-4">
        <h3 className="text-xl font-semibold mb-2 dark:text-white">{product.productName}</h3>
        <div className="space-y-2 text-gray-700 dark:text-gray-300">
          <p className="text-lg font-bold text-blue-600 dark:text-blue-400">${product.price}</p>
          <p className="text-sm">Origin: {product.originCountry}</p>
          <div className="flex items-center gap-1">
            <FaStar className="text-yellow-400" />
            <span>{product.rating}</span>
          </div>
          <p className="text-sm">Available: {product.availableQuantity} units</p>
        </div>
        <Link
          to={`/products/${product._id}`}
          className="mt-4 block w-full text-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
        >
          See Details
        </Link>
      </div>
    </div>
  );
};

export default ProductCard;
