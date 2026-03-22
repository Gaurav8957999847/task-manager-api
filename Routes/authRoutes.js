import express from "express";

import {
  registerUser,
  loginUser,
  getMe,
} from "../controllers/authControllers.js";
import { protect } from "../middleware/authmiddleware.js";


//initializing the instance
const router = express.Router();
//this is for the register route
router.post("/register", registerUser);
//this is for the login route
router.post("/login", loginUser);

router.get("/me", protect, getMe);


export default router;