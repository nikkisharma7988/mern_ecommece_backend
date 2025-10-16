import jwt from "jsonwebtoken";
import User from "../../models/user.js";
import bcrypt from "bcryptjs";
// import * as dotenv from "dotenv";
// dotenv.config();

export const postSignUp = async (req, res, next) => {
	const { formData } = req.body;

	let check = await User.findOne({ email: formData.email });
	if (check) {
		return res
			.status(400)
			.json({ success: false, message: "Email already exists" });
	}
	let cart = {};

	for (let i = 0; i < 300; i++) {
		cart[i] = 0;
	}

	let user = new User({
		name: formData.name,
		email: formData.email,
		password: formData.password,
		cartData: cart,
	});
	//checkig...
	console.log(user.id);

	user.password = await bcrypt.hash(formData.password, 10);
	try {
		let result = await user.save();

		const data = {
			user: {
				id: user.id,
			},
		};
		const token = jwt.sign(data, process.env.JWT_SECRET, {
			expiresIn: "24h",
		});

		res.json({ success: true, message: "User created successfully", token });
	} catch (error) {
		console.error("Error creating user:", error);
		res.status(500).json({ success: false, message: error.message });
		next(error);
	}
};

export const postLogin = async (req, res, next) => {
	try {
		const { formData } = req.body;
		console.log(formData);

		let user = await User.findOne({ email: formData.email });

		if (user) {
			// console.log("step 1 passed");

			const passCompare = await bcrypt.compare(
				formData.password,
				user.password
			);

			//checking...
			// if (passCompare) {
			// 	console.log("password matched");
			// }

			if (passCompare) {
				const data = {
					user: {
						id: user.id,
					},
				};
				const token = jwt.sign(data, process.env.JWT_SECRET, {
					expiresIn: "24h",
				});

				res.json({ success: true, message: "Logged in successfully", token });
			} else {
				return res
					.status(400)
					.json({ success: false, message: "Wrong password" });
			}
		} else {
			return res
				.status(404)
				.json({ success: false, message: "Wrong Email Id" });
		}
	} catch (error) {
		console.error("Error logging in user:", error);
		res.status(500).json({ success: false, message: error.message });
		next(error);
	}
};
