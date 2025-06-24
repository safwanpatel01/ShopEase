import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { categories } from '../data/products';

const Categories = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch('http://localhost:5000/api/products')
      .then(res => res.json())
      .then(data => setProducts(data));
  }, []);

  const getCategoryProductCount = (categoryId) => {
    return products.filter(product => product.category === categoryId).length;
  };

  const getFeaturedProduct = (categoryId) => {
    return products.find(product => product.category === categoryId);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Shop by Category</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover our wide range of products organized by category. Find exactly what you're  looking for.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category) => {
            const productCount = getCategoryProductCount(category.id);
            const featuredProduct = getFeaturedProduct(category.id);

            return (
              <Link
                key={category.id}
                to={`/products?category=${category.id}`}
                className="card-hover group overflow-hidden"
              >
                {/* Category Image */}
                <div className="aspect-[4/3] bg-gradient-to-br from-primary-100 to-secondary-100 relative overflow-hidden">
                  {featuredProduct ? (
                    <img
                      src={featuredProduct.image}
                      alt={category.name}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <span className="text-6xl">{category.icon}</span>
                    </div>
                  )}
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300" />
                  
                  {/* Category Icon */}
                  <div className="absolute top-4 left-4 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg">
                    <span className="text-2xl">{category.icon}</span>
                  </div>
                </div>

                {/* Category Info */}
                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xl font-semibold text-gray-900 group-hover:text-primary-600 transition-colors">
                      {category.name}
                    </h3>
                    <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-primary-600 transform group-hover:translate-x-1 transition-all duration-300" />
                  </div>
                  
                  <p className="text-gray-600 mb-4">
                    {productCount} products available
                  </p>

                  {/* Featured Products Preview */}
                  <div className="flex -space-x-2">
                    {products
                      .filter(p => p.category === category.id)
                      .slice(0, 3)
                      .map((product, index) => (
                        <img
                          key={product.id}
                          src={product.image}
                          alt=""
                          className="w-8 h-8 rounded-full border-2 border-white object-cover"
                          style={{ zIndex: 3 - index }}
                        />
                      ))}
                    {productCount > 3 && (
                      <div className="w-8 h-8 rounded-full border-2 border-white bg-gray-200 flex items-center justify-center text-xs font-medium text-gray-600">
                        +{productCount - 3}
                      </div>
                    )}
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Popular Categories */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Popular Categories</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {categories.map((category) => (
              <Link
                key={`popular-${category.id}`}
                to={`/products?category=${category.id}`}
                className="flex flex-col items-center p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow group"
              >
                <div className="text-3xl mb-3 group-hover:scale-110 transition-transform">
                  {category.icon}
                </div>
                <span className="text-sm font-medium text-gray-900 text-center group-hover:text-primary-600 transition-colors">
                  {category.name}
                </span>
                <span className="text-xs text-gray-500 mt-1">
                  {getCategoryProductCount(category.id)} items
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-16 bg-gradient-to-r from-primary-600 to-secondary-600 rounded-2xl p-8 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Can't Find What You're Looking For?</h2>
          <p className="text-xl mb-6 text-blue-100">
            Browse all our products or use our search feature to find exactly what you need.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/products" className="btn bg-white text-primary-600 hover:bg-gray-50">
              Browse All Products
            </Link>
            <Link to="/contact" className="btn bg-white/10 hover:bg-white/20 text-white border-white/20">
              Contact Support
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Categories;