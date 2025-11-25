import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../contexts/AuthContext';
import toast from 'react-hot-toast';
import { FaStar, FaTimes } from 'react-icons/fa';
import { API_BASE_URL } from '../config/api';

const ProductDetails = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [importQuantity, setImportQuantity] = useState(1);

  useEffect(() => {
    fetchProduct();
  }, [id]);

  useEffect(() => {
    if (product) {
      document.title = `${product.productName} - ImportExport Hub`;
    }
  }, [product]);

  const fetchProduct = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/api/products/${id}`);
      setProduct(response.data);
    } catch (error) {
      toast.error('Failed to load product details');
    } finally {
      setLoading(false);
    }
  };

  const handleImport = async () => {
    if (!user) {
      toast.error('Please login to import products');
      return;
    }

    try {
      await axios.post(`${API_BASE_URL}/api/imports`, {
        productId: product._id,
        productName: product.productName,
        productImage: product.productImage,
        price: product.price,
        rating: product.rating,
        originCountry: product.originCountry,
        importedQuantity: importQuantity,
        userEmail: user.email
      });
      
      toast.success('Product imported successfully!');
      setShowModal(false);
      setImportQuantity(1);
      fetchProduct();
    } catch (error) {
      toast.error('Failed to import product');
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <h2 className="text-2xl font-bold text-red-500">Product not found</h2>
      </div>
    );
  }

  const isQuantityValid = importQuantity > 0 && importQuantity <= product.availableQuantity;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <img
            src={product.productImage}
            alt={product.productName}
            className="w-full h-96 object-cover"
          />
          <div className="p-6">
            <h1 className="text-3xl font-bold mb-4 dark:text-white">{product.productName}</h1>
            <div className="space-y-4 text-gray-700 dark:text-gray-300">
              <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                ${product.price}
              </p>
              <div className="flex items-center gap-2">
                <FaStar className="text-yellow-400" />
                <span className="text-lg">Rating: {product.rating}</span>
              </div>
              <p className="text-lg">
                <strong>Origin:</strong> {product.originCountry}
              </p>
              <p className="text-lg">
                <strong>Available Quantity:</strong> {product.availableQuantity} units
              </p>
              <p className="text-gray-600 dark:text-gray-400">
                High quality product available for import. Contact seller for bulk orders and custom requirements.
              </p>
            </div>
            <button
              onClick={() => setShowModal(true)}
              className="mt-6 w-full px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold"
            >
              Import Now
            </button>
          </div>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg p-8 max-w-md w-full">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold dark:text-white">Import Product</h2>
              <button
                onClick={() => setShowModal(false)}
                className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
              >
                <FaTimes size={24} />
              </button>
            </div>
            <div className="mb-6">
              <label className="block text-sm font-medium mb-2 dark:text-gray-300">
                Quantity (Available: {product.availableQuantity})
              </label>
              <input
                type="number"
                min="1"
                max={product.availableQuantity}
                value={importQuantity}
                onChange={(e) => setImportQuantity(parseInt(e.target.value) || 1)}
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
              />
              {!isQuantityValid && (
                <p className="mt-2 text-red-500 text-sm">
                  Quantity must be between 1 and {product.availableQuantity}
                </p>
              )}
            </div>
            <button
              onClick={handleImport}
              disabled={!isQuantityValid}
              className={`w-full px-6 py-3 rounded-lg font-semibold transition-colors ${
                isQuantityValid
                  ? 'bg-blue-600 text-white hover:bg-blue-700'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              Submit
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetails;
