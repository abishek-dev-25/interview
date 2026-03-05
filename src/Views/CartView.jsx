import React from 'react';
import { Trash2, Plus, Minus, ShoppingBag } from 'lucide-react';

const CartView = ({ cartState, cartController, onCartUpdate, onCheckout }) => {
  const handleQuantityChange = (item, change) => {
    const newQuantity = item.quantity + change;
    cartController.updateQuantity(item.product.id, newQuantity);
    onCartUpdate();
  };

  const handleRemove = (productId) => {
    cartController.removeFromCart(productId);
    onCartUpdate();
  };

  if (!cartState.items || cartState.items.length === 0) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <div className="text-center py-12 bg-white rounded-lg shadow">
          <ShoppingBag size={64} className="mx-auto text-gray-400 mb-4" />
          <h2 className="text-2xl font-semibold text-gray-700 mb-2">Your cart is empty</h2>
          <p className="text-gray-500">Add some products to your cart</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="p-6 border-b">
          <h2 className="text-2xl font-bold text-gray-800">Shopping Cart</h2>
          <p className="text-gray-600 mt-1">{cartState.totalItems} items in your cart</p>
        </div>

        <div className="divide-y">
          {cartState.items.map(item => (
            <div key={item.product.id} className="p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <img 
                src={item.product.image} 
                alt={item.product.name}
                className="w-20 h-20 object-cover rounded"
              />
              
              <div className="flex-1">
                <h3 className="font-semibold text-gray-800">{item.product.name}</h3>
                <p className="text-sm text-gray-600">₹{item.product.price} each</p>
              </div>

              <div className="flex items-center gap-3">
                <button 
                  onClick={() => handleQuantityChange(item, -1)}
                  className="p-1 rounded-md bg-gray-100 hover:bg-gray-200 transition-colors"
                >
                  <Minus size={18} />
                </button>
                <span className="w-8 text-center font-semibold">{item.quantity}</span>
                <button 
                  onClick={() => handleQuantityChange(item, 1)}
                  className="p-1 rounded-md bg-gray-100 hover:bg-gray-200 transition-colors"
                >
                  <Plus size={18} />
                </button>
              </div>

              <div className="text-right min-w-[100px]">
                <div className="font-bold text-green-600">₹{item.product.price * item.quantity}</div>
                <button 
                  onClick={() => handleRemove(item.product.id)}
                  className="text-red-500 hover:text-red-700 mt-1 flex items-center gap-1 text-sm"
                >
                  <Trash2 size={16} />
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="p-6 bg-gray-50">
          <div className="flex justify-between items-center mb-3">
            <span className="text-gray-600">Subtotal</span>
            <span className="font-semibold">₹{cartState.totalPrice}</span>
          </div>
          <div className="flex justify-between items-center mb-3">
            <span className="text-gray-600">Shipping</span>
            <span className="text-green-600">Free</span>
          </div>
          <div className="flex justify-between items-center text-lg font-bold pt-3 border-t">
            <span>Total</span>
            <span className="text-green-600">₹{cartState.totalPrice}</span>
          </div>
          
          <button 
            onClick={onCheckout}
            className="w-full mt-6 bg-green-500 hover:bg-green-600 text-white py-3 px-4 rounded-md font-semibold transition-colors"
          >
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartView;