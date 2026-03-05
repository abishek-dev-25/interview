import React, { useState, useEffect } from 'react';
import { ShoppingCart, Check } from 'lucide-react';
import ProductController from '../Controllers/ProductController';

const ProductList = ({ cartController, onCartUpdate }) => {
  const [products, setProducts] = useState([]);
  const [addedToCart, setAddedToCart] = useState({});
  const productController = new ProductController();

  useEffect(() => {
    setProducts(productController.getAllProducts());
  }, []);

  const handleAddToCart = (product) => {
    if (!addedToCart[product.id]) {
      cartController.addToCart(product);
      setAddedToCart({ ...addedToCart, [product.id]: true });
      onCartUpdate();
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
      {products.map(product => (
        <div key={product.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
          <img 
            src={product.image} 
            alt={product.name}
            className="w-full h-48 object-cover"
          />
          <div className="p-4">
            <h3 className="text-lg font-semibold text-gray-800">{product.name}</h3>
            <p className="text-sm text-gray-600 mt-1">{product.description}</p>
            <div className="flex items-center justify-between mt-3">
              <span className="text-sm text-gray-500">{product.category}</span>
              <span className="text-lg font-bold text-green-600">₹{product.price}</span>
            </div>
            <button 
              onClick={() => handleAddToCart(product)}
              disabled={addedToCart[product.id]}
              className={`w-full mt-4 py-2 px-4 rounded-md flex items-center justify-center gap-2 transition-colors ${
                addedToCart[product.id] 
                  ? 'bg-green-500 hover:bg-green-600 cursor-not-allowed' 
                  : 'bg-blue-500 hover:bg-blue-600'
              } text-white`}
            >
              {addedToCart[product.id] ? (
                <>
                  <Check size={18} />
                  Added to Cart
                </>
              ) : (
                <>
                  <ShoppingCart size={18} />
                  Add to Cart
                </>
              )}
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProductList;