import { header } from "express-validator";
import Product from "../../models/products.js";
// const Product = require('../../models/products');

export const postAddProduct = async (req, res, next) => {
	try {
		console.log("Request body:");
		console.log(req.body);
		const { formData } = req.body;

		const name = formData.productName;
		const old_price = Number(formData.productPrice).toFixed(2);
		const offer = Number(formData.productOffer).toFixed(2);
		const image = formData.image;
		const category = formData.category;

		console.log(image, name, old_price, offer);
		if (offer == "") {
			offer = 0;
		}

		const id = Math.floor(Math.random() * 1000000000000); // Random id for the product
		const new_price = Number(old_price - (old_price * offer) / 100).toFixed(2);
		const product = new Product({
			id,
			name,
			image,
			category,
			new_price,
			old_price,
		});

		console.log("Product:", product);
		await product.save();
		console.log("Product added successfully!", product);

		res.json({
			success: true,
			name: name,
		});
	} catch (error) {
		console.error("Error adding product:", error);
		res.status(500).json({
			success: false,
			message: error.message || "An error occurred while adding the product",
		});
		next(error);
	}
};

export const getProducts = async (req, res, next) => {
	const productsList = await Product.find();
	// console.log(productsList);
	res.json({
		success: true,
		products: productsList,
	});
};

export const postRemoveProduct = async (req, res, next) => {
	try {
		const { id } = req.body;
		console.log("Product id to remove:", id);
		const productToRemove = await Product.findOneAndDelete({ id: id });
		if (!productToRemove) {
			return res.status(404).json({
				success: false,
				message: "Product not found",
			});
		}
		res.json({
			success: true,
			message: "Product removed successfully",
		});
	} catch (error) {
		console.error("Error removing product:", error);
		res.status(500).json({
			success: false,
			message: error.message || "An error occurred while removing the product",
		});
		next(error);
	}
};
