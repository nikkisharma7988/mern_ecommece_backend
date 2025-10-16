//External Module:-
import express from "express";
export const hostRout = express.Router();

//local module:
import { postAddProduct, postRemoveProduct } from "../controlers/host/home.js";
import { getProducts } from "../controlers/host/home.js";

import { get } from "mongoose";

hostRout.get("/getProducts", getProducts);
hostRout.post("/addProduct", postAddProduct);
hostRout.post("/deleteProduct", postRemoveProduct);
