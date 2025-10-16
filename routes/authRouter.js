//External Module:-
import express from "express";
export const authRout = express.Router();

//local module:
import { postSignUp } from "../controlers/auth/home.js";
import { postLogin } from "../controlers/auth/home.js";

authRout.post("/login", postLogin);
authRout.post("/signUp", postSignUp);
