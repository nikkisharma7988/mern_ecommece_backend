import express from "express";
import mongoose from "mongoose";
import jwt from "jsonwebtoken";
import multer from "multer";
import path from "path";
import cors from "cors";
import { hostRout } from "./routes/hostRouter.js";
import { storeRout } from "./routes/storeRouter.js";
import { authRout } from "./routes/authRouter.js";
import bodyParser from "body-parser";

// import * as dotenv from "dotenv";
// dotenv.config();

import "dotenv/config";

// database connection with mongodb
import "./models/db.js";
import { paymentRout } from "./routes/paymentRouter.js";

const app = express();
const port = process.env.PORT || 4000;

app.use(
	cors({
		origin: process.env.CLIENT_URL,
	})
);

app.use(express.json());

// Use body-parser middleware to parse incoming request bodies
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json()); // For handling JSON data if neede

// api creation

app.get("/", (req, res) => {
	res.send("Hello World!");
});

// image storage setup
const storage = multer.diskStorage({
	destination: "./uploads/images/",
	filename: (req, file, cb) => {
		cb(
			null,
			`${file.fieldname}_${Date.now()}${path.extname(file.originalname)}`
		);
	},
});

app.use("/images", express.static("uploads/images"));

const upload = multer({ storage: storage });
app.post("/upload", upload.single("product"), (req, res) => {
	res.json({
		success: 1,
		image_url: `http://localhost:${port}/images/${req.file.filename}`,
	});
});

// Api for payment integration
app.use(paymentRout);

// api for host
app.use(hostRout);

// api for store
app.use(storeRout);

// api for authentication
app.use(authRout);

app.listen(port, (error) => {
	if (!error) {
		console.log(`Server running on port ${port}`);
	} else {
		console.log("Error connecting to the database", error);
	}
});
