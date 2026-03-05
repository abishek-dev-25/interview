class ProductModel {
  constructor() {
    this.products = [
      {
        id: 1,
        name: "Wireless Headphones",
        price: 1999,
        description: "High quality wireless headphones with noise cancellation",
        image: "https://i.postimg.cc/jd4gn5GF/minimalist-architecture-space-(1).jpg",
        category: "Electronics"
      },
      {
        id: 2,
        name: "Smart Watch",
        price: 2999,
        description: "Fitness tracking smart watch with heart rate monitor",
        image: "https://i.postimg.cc/Xq3KnK79/beautiful_modern_building_modern_architecture.jpg",
        category: "Electronics"
      },
      {
        id: 3,
        name: "Laptop Backpack",
        price: 899,
        description: "Water-resistant laptop backpack with USB charging",
        image: "https://i.postimg.cc/FzmbhbsN/cool_staircase_with_lights_modern_building.jpg",
        category: "Accessories"
      },
      {
        id: 4,
        name: "LED Monitor 24-inch",
        price: 8499,
        description: "Full HD LED monitor with eye care technology",
        image: "https://i.postimg.cc/mrvN5fvN/dongdaemun_design_plaza_modern_architecture.jpg",
        category: "Electronics"
      },
      {
        id: 5,
        name: "Wireless Mouse",
        price: 399,
        description: "Ergonomic wireless mouse with long battery life",
        image: "https://i.postimg.cc/W306RYVX/futuristic_business_building_architecture.jpg",
        category: "Accessories"
      },
      {
        id: 6,
        name: "USB-C Hub",
        price: 1299,
        description: "7-in-1 USB-C hub with HDMI and card reader",
        image: "https://i.postimg.cc/76SMvtD8/low_angle_greyscale_building_with_modern_brutalist_architecture_sunlight.jpg",
        category: "Accessories"
      }
    ];
  }

  getAllProducts() {
    return this.products;
  }

  getProductById(id) {
    return this.products.find(product => product.id === parseInt(id));
  }
}

export default ProductModel;