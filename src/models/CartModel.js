class CartModel {
  constructor() {
    this.items = [];
  }

  addItem(product, quantity = 1) {
    const existingItem = this.items.find(item => item.product.id === product.id);
    
    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      this.items.push({
        product,
        quantity
      });
    }
    
    return this.items;
  }

  removeItem(productId) {
    this.items = this.items.filter(item => item.product.id !== parseInt(productId));
    return this.items;
  }

  updateQuantity(productId, newQuantity) {
    const item = this.items.find(item => item.product.id === parseInt(productId));
    if (item) {
      item.quantity = newQuantity;
      if (item.quantity <= 0) {
        this.removeItem(productId);
      }
    }
    return this.items;
  }

  getTotalItems() {
    return this.items.reduce((total, item) => total + item.quantity, 0);
  }

  getTotalPrice() {
    return this.items.reduce((total, item) => total + (item.product.price * item.quantity), 0);
  }

  clearCart() {
    this.items = [];
    return this.items;
  }

  getItems() {
    return this.items;
  }
}

export default CartModel;