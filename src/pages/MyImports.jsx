import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import axios from 'axios';
import toast from 'react-hot-toast';
import { FaStar } from 'react-icons/fa';
import { API_BASE_URL } from '../config/api';

const MyImports = () => {
  const { user } = useAuth();
  const [imports, setImports] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.title = 'My Imports - ImportExport Hub';
    if (user) {
      fetchImports();
    }
  }, [user]);

  const fetchImports = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/api/imports/${user.email}`);
      setImports(response.data);
    } catch (error) {
      toast.error('Failed to load imports');
    } finally {
      setLoading(false);
    }
  };

  const handleRemove = async (id) => {
    if (window.confirm('Are you sure you want to remove this import?')) {
      try {
        await axios.delete(`${API_BASE_URL}/api/imports/${id}`);
        toast.success('Import removed successfully');
        fetchImports();
      } catch (error) {
        toast.error('Failed to remove import');
      }
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-center mb-8 dark:text-white">My Imports</h1>
      {imports.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {imports.map((item) => (
            <div key={item._id} className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
              <img
                src={item.productImage}
                alt={item.productName}
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h3 className="text-xl font-semibold mb-2 dark:text-white">{item.productName}</h3>
                <div className="space-y-2 text-gray-700 dark:text-gray-300">
                  <p className="text-lg font-bold text-blue-600 dark:text-blue-400">${item.price}</p>
                  <p className="text-sm">Origin: {item.originCountry}</p>
                  <div className="flex items-center gap-1">
                    <FaStar className="text-yellow-400" />
                    <span>{item.rating}</span>
                  </div>
                  <p className="text-sm font-semibold">Imported: {item.importedQuantity} units</p>
                </div>
                <div className="mt-4 flex gap-2">
                  <Link
                    to={`/products/${item.productId}`}
                    className="flex-1 text-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
                  >
                    See Details
                  </Link>
                  <button
                    onClick={() => handleRemove(item._id)}
                    className="flex-1 px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition-colors"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-600 dark:text-gray-400 text-lg">
          You haven't imported any products yet. Start exploring!
        </p>
      )}
    </div>
  );
};

export default MyImports;
