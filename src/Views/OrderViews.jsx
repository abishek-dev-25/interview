import React from 'react';
import { Package, Calendar, IndianRupee } from 'lucide-react';

const OrdersView = ({ orders }) => {
  if (!orders || orders.length === 0) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <div className="text-center py-12 bg-white rounded-lg shadow">
          <Package size={64} className="mx-auto text-gray-400 mb-4" />
          <h2 className="text-2xl font-semibold text-gray-700 mb-2">No orders yet</h2>
          <p className="text-gray-500">Start shopping to place your first order!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">My Orders</h2>
      <div className="space-y-4">
        {orders.map(order => (
          <div key={order.id} className="bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="bg-gray-50 px-6 py-3 border-b flex flex-wrap justify-between items-center">
              <div className="flex items-center gap-4">
                <span className="text-sm text-gray-600">Order #{order.id}</span>
                <span className="text-sm text-gray-600 flex items-center gap-1">
                  <Calendar size={14} />
                  {order.date}
                </span>
              </div>
              <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">
                {order.status}
              </span>
            </div>
            
            <div className="p-6">
              {order.items.map(item => (
                <div key={item.product.id} className="flex items-center gap-4 py-2">
                  <img 
                    src={item.product.image} 
                    alt={item.product.name}
                    className="w-16 h-16 object-cover rounded"
                  />
                  <div className="flex-1">
                    <h4 className="font-semibold">{item.product.name}</h4>
                    <p className="text-sm text-gray-600">Quantity: {item.quantity}</p>
                  </div>
                  <div className="font-semibold text-green-600">
                    ₹{item.product.price * item.quantity}
                  </div>
                </div>
              ))}
              
              <div className="border-t mt-4 pt-4 flex justify-between items-center">
                <span className="font-bold">Total</span>
                <span className="font-bold text-green-600 text-lg">₹{order.totalPrice}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OrdersView;