const Product = require('../models/Product');


const createProductController = async (req, res) => {
  try {
    const { name, description, price, images, inStock } = req.body;

    const product = await Product.create({
      name,
      description,
      price,
      images,
      inStock,
    });

    res.status(201).json({
      success: true,
      message: 'Product created successfully',
      product,
    });
  } catch (error) {
    res.status(500).json({
        success: false,
        message: 'Error creating product',
        error: error.message
    });
  }

};

/**
 * Get all products
 */
const getProductsController = async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: products.length,
      products,
    });
  } catch (error) {
    res.status(500).json({
        success: false,
        message: 'Error fetching products',
        error: error.message
    });
  }
};

/**
 * Get product by ID
 */
const getProductByIdController = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.status(200).json({
      success: true,
      product,
    });
  } catch (error) {
    next(error);
  }
};

const updateProductController = async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.status(200).json({
      success: true,
      message: 'Product updated successfully',
      product,
    });
  } catch (error) {
    res.status(500).json({
        success: false,
        message: 'Error updating product',
        error: error.message
    });
  }
};


const deleteProductController = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    await product.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Product deleted successfully',
    });
  } catch (error) {
    res.status(500).json({
        success: false,
        message: 'Error deleting product',
        error: error.message
    });
  }
};

module.exports = {
  createProductController,
  getProductsController,
  getProductByIdController,
  updateProductController,
  deleteProductController,
};
