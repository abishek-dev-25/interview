import React, { useState, useEffect } from 'react';
import { ShoppingCart, Package, Home } from 'lucide-react';
import CartController from './Controllers/CartController';
import ProductList from './Views/ProductList';
import CartView from './Views/CartView';
import CheckoutView from './Views/CheckoutView';
import OrdersView from './Views/OrderViews';



function App() {
  const [cartController] = useState(new CartController());
  const [cartState, setCartState] = useState(cartController.getCartState());
  const [currentView, setCurrentView] = useState('products');
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    loadOrders();
  }, []);

  const updateCart = () => {
    setCartState(cartController.getCartState());
  };

  const loadOrders = () => {
    setOrders(cartController.getOrders());
  };

  const handleCheckout = () => {
    setCurrentView('checkout');
  };

  const handlePlaceOrder = (orderData) => {
    cartController.checkout(orderData);
    loadOrders();
    setCurrentView('orders');
  };

  const handleCancelCheckout = () => {
    setCurrentView('products');
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Navigation */}
      <nav className="bg-gray-900 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center h-16">
            <div 
              onClick={() => setCurrentView('products')}
              className="text-xl font-bold cursor-pointer hover:text-gray-300 transition-colors"
            >
              🛍️ ShopEasy
            </div>
            
            <div className="flex gap-4">
              <button
                onClick={() => setCurrentView('products')}
                className={`px-3 py-2 rounded-md text-sm font-medium flex items-center gap-2 transition-colors ${
                  currentView === 'products' ? 'bg-gray-700' : 'hover:bg-gray-700'
                }`}
              >
                <Home size={18} />
                Products
              </button>
              
              <button
                onClick={() => setCurrentView('cart')}
                className={`px-3 py-2 rounded-md text-sm font-medium flex items-center gap-2 transition-colors relative ${
                  currentView === 'cart' ? 'bg-gray-700' : 'hover:bg-gray-700'
                }`}
              >
                <ShoppingCart size={18} />
                Cart
                {cartState.totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {cartState.totalItems}
                  </span>
                )}
              </button>
              
              <button
                onClick={() => {
                  loadOrders();
                  setCurrentView('orders');
                }}
                className={`px-3 py-2 rounded-md text-sm font-medium flex items-center gap-2 transition-colors ${
                  currentView === 'orders' ? 'bg-gray-700' : 'hover:bg-gray-700'
                }`}
              >
                <Package size={18} />
                Orders
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="py-8">
        {currentView === 'products' && (
          <ProductList 
            cartController={cartController}
            onCartUpdate={updateCart}
          />
        )}
        
        {currentView === 'cart' && (
          <CartView 
            cartState={cartState}
            cartController={cartController}
            onCartUpdate={updateCart}
            onCheckout={handleCheckout}
          />
        )}
        
        {currentView === 'checkout' && (
          <CheckoutView 
            cartState={cartState}
            onPlaceOrder={handlePlaceOrder}
            onCancel={handleCancelCheckout}
          />
        )}
        
        {currentView === 'orders' && (
          <OrdersView orders={orders} />
        )}
      </main>
    </div>
  );
}

export default App;