class StorageService {
  static saveCart(items) {
    localStorage.setItem('cart', JSON.stringify(items));
  }

  static loadCart() {
    const savedCart = localStorage.getItem('cart');
    return savedCart ? JSON.parse(savedCart) : [];
  }

  static saveOrders(orders) {
    localStorage.setItem('orders', JSON.stringify(orders));
  }

  static loadOrders() {
    const savedOrders = localStorage.getItem('orders');
    return savedOrders ? JSON.parse(savedOrders) : [];
  }

  static clearCart() {
    localStorage.removeItem('cart');
  }
}

export default StorageService;