// import Product from "../../models/products.js";
import Cart from "../../models/cart.js";
import Product from "../../models/products.js";

export const postAddToCart = async (req, res, next) => {
	try {
		console.log("Request body:");
		console.log(req.body);

		const {
			id,
			name,
			image,
			category,
			new_price,
			old_price,
			quantity,
			size,
			color,
		} = req.body;

		const RealId = `${id}_${name}_${quantity}_${size}_${color}`;

		// if (!req.file) {
		// 	return res.status(400).json({
		// 		success: false,
		// 		message: "Image file is required",
		// 	});
		// }

		// const image = req.file.path;

		const cartProduct = new Cart({
			id,
			name,
			image,
			category,
			new_price,
			old_price,
			quantity,
			size,
			color,
			RealId,
		});

		console.log("Product:", cartProduct);
		await cartProduct.save();
		console.log("Product added successfully!", cartProduct);

		res.json({
			success: true,
			name: name,
		});
	} catch (error) {
		console.error("Error adding cartProduct:", error);
		res.status(500).json({
			success: false,
			message: error.message || "An error occurred while adding the product",
		});
		next(error);
	}
};

export const postRemoveFromCart = async (req, res, next) => {
	try {
		const RealId = req.params.RealId;
		await Cart.findOneAndDelete({ RealId: RealId });

		res.json({
			success: true,
			RealId: RealId,
		});
	} catch (error) {
		console.error("Error adding cartProduct:", error);
		res.status(500).json({
			success: false,
			message: error.message || "An error occurred while adding the product",
		});
		next(error);
	}
};

export const getCartProducts = async (req, res, next) => {
	try {
		const cartProductsList = await Cart.find();
		res.json({
			success: true,
			products: cartProductsList,
		});
	} catch (error) {
		console.error("Error getting cartProducts:", error);
		res.status(500).json({
			success: false,
			message: error.message || "An error occurred while getting the products",
		});
		next(error);
	}
};
