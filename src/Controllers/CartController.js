import CartModel from '../models/CartModel';
import StorageService from '../Services/StoreServices';


class CartController {
  constructor() {
    this.cartModel = new CartModel();
    this.loadCartFromStorage();
  }

  loadCartFromStorage() {
    const savedItems = StorageService.loadCart();
    this.cartModel.items = savedItems;
  }

  addToCart(product) {
    const updatedItems = this.cartModel.addItem(product);
    StorageService.saveCart(updatedItems);
    return this.getCartState();
  }

  removeFromCart(productId) {
    const updatedItems = this.cartModel.removeItem(productId);
    StorageService.saveCart(updatedItems);
    return this.getCartState();
  }

  updateQuantity(productId, quantity) {
    const updatedItems = this.cartModel.updateQuantity(productId, quantity);
    StorageService.saveCart(updatedItems);
    return this.getCartState();
  }

  getCartState() {
    return {
      items: this.cartModel.getItems(),
      totalItems: this.cartModel.getTotalItems(),
      totalPrice: this.cartModel.getTotalPrice()
    };
  }

  checkout() {
    const order = {
      id: Date.now(),
      items: this.cartModel.getItems(),
      totalPrice: this.cartModel.getTotalPrice(),
      date: new Date().toLocaleString(),
      status: 'Order Placed'
    };

    const existingOrders = StorageService.loadOrders();
    const updatedOrders = [order, ...existingOrders];
    StorageService.saveOrders(updatedOrders);
    
    this.cartModel.clearCart();
    StorageService.clearCart();
    
    return order;
  }

  getOrders() {
    return StorageService.loadOrders();
  }
}

export default CartController;  