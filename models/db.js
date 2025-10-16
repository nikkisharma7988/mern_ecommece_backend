import mongoose from "mongoose";
// import * as dotenv from "dotenv";
// dotenv.config();

const mongo_url = process.env.MONGO_CONN;
console.log(mongo_url);

mongoose
	.connect(mongo_url)
	.then(() => {
		console.log("database connected");
	})
	.catch((err) => {
		console.log("error while connecting database", err);
	});
