import mongoose from "mongoose";

const userSchema = mongoose.Schema({
	name: { type: String, required: true },
	email: { type: String, unique: true, required: true },
	password: { type: String, required: true },
	cartData: { type: Object },
	// cartObject: { type: mongoose.Schema.Types.ObjectId, ref: "Cart" },
	date: { type: Date, default: Date.now },
});

export default mongoose.model("User", userSchema);
