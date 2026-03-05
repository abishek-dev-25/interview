import ProductModel from '../models/ProductModel';

class ProductController {
  constructor() {
    this.productModel = new ProductModel();
  }

  getAllProducts() {
    return this.productModel.getAllProducts();
  }

  getProduct(id) {
    return this.productModel.getProductById(id);
  }
}

export default ProductController;