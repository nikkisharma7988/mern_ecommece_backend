import Stripe from "stripe";

export const PaymentIntegration = async (req, res, next) => {
	try {
		const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

		// console.log("req.body", req.body);

		const { products } = req.body;
		// console.log(products);

		const lineItems = products.map((product) => ({
			price_data: {
				currency: "usd",
				product_data: {
					name: product.name,
					// image: product.image,
				},
				unit_amount: product.price || product.new_price * 100,
			},
			quantity: product.quantity,
		}));

		const session = await stripe.checkout.sessions.create({
			payment_method_types: ["card"],
			line_items: lineItems,
			mode: "payment",
			success_url: `${process.env.CLIENT_URL}/success`,
			cancel_url: `${process.env.CLIENT_URL}/cancel`,
		});

		res.json({ succes: true, url: session.url });
	} catch (error) {
		res.status(500).json({ error: error.message });
	}
};
