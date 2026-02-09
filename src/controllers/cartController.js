const express = require('express');
const cart = require('../models/Cart');
const product = require('../models/Product');

const addToCartController = async (req, res) => {
    try {
        const { productId, quantity } = req.body;
        const userId = req.user.id;
        // Check if the product exists
        const productExists = await product.findById(productId);
        if (!productExists) {
            return res.status(404).json({ message: "Product not found" });
        }
        // Check if the user already has a cart
        let userCart = await cart.findOne({ user: userId });
        if (!userCart) {
            userCart = new cart({ user: userId, items: [] });
        }
        // Check if the product is already in the cart
        const itemIndex = userCart.items.findIndex(item => item.product.toString() === productId);
        if (itemIndex > -1) {
            userCart.items[itemIndex].quantity += quantity;
        } else {
            userCart.items.push({ product: productId, quantity });
        }
        await userCart.save();
        res.status(200).json({ message: "Product added to cart", cart: userCart });
    } catch (err) {
        res.status(500).json({ message: "Error adding to cart", error: err.message });
    }
};

const getCartController = async (req, res) => {
    try {
        const userId = req.user.id;
        const userCart = await cart.findOne({ user: userId }).populate('items.product');
        if (!userCart) {
            return res.status(404).json({ message: "Cart not found" });
        }
        res.status(200).json(userCart);
    } catch (err) {
        res.status(500).json({ message: "Error fetching cart", error: err.message });
    }
};

const removeFromCartController = async (req, res) => {
    try {
        const userId = req.user.id;
        const { productId } = req.params;
        const userCart = await cart.findOne({ user: userId });
        if (!userCart) {
            return res.status(404).json({ message: "Cart not found" });
        }
        userCart.items = userCart.items.filter(item => item.product.toString() !== productId);
        await userCart.save();
        res.status(200).json(userCart);
    } catch (err) {
        res.status(500).json({ message: "Error removing from cart", error: err.message });
    }
};

module.exports = {
    addToCartController,
    getCartController,
    removeFromCartController
};