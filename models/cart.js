import mongoose from "mongoose";
// import products from "./products";

const CartSchema = mongoose.Schema({
	id: { type: Number, required: true },
	name: { type: String, required: true },
	image: { type: String, required: true },
	category: { type: String, required: true },
	new_price: { type: Number, required: true },
	old_price: { type: Number, required: true },
	quantity: { type: Number, required: true },
	size: { type: String, required: true },
	color: { type: String },
	date: { type: Date, default: Date.now },
	RealId: {
		type: String,
		unique: true,
		required: true,
	},
	// ref: { products },
});

export default mongoose.model("Cart", CartSchema);
// module.exports = mongoose.model("Product", ProductSchema);
