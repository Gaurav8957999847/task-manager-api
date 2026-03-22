import User from "../models/User.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";


const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    //1. if the inputs are invalid
    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "The credential are not completed" });
    }

    const emailNormalized = String(email).trim().toLowerCase();
    const user = await User.findOne({ email: emailNormalized }).select("password");

    //checking of the user exist or not
    if (!user) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    //matching the password
    const isMatch = await bcrypt.compare(password, user.password);

    //if the password is not matched
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credential" });
    }

    //Generating the token
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    //login successful
    res.status(200).json({
      message: "Login successful",
      token,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
};
const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    //this will be the first check if the data is empty
    if (!name || !email || !password) {
      return res.status(400).json({ message: "All the fields are required" });
    }

    const emailNormalized = String(email).trim().toLowerCase();

    //checking if the user already exist
    const existUser = await User.findOne({ email: emailNormalized });

    if (existUser) {
      return res.status(400).json({ message: "User already exist" });
    }

    //creating the new user and then storing the data in the database

    const newUser = new User({
      name: String(name).trim(),
      email: emailNormalized,
      password,
    });

    await newUser.save();

    res.status(201).json({ message: "User Registerd" });
  } catch (error) {
    console.log(error);
    if (error.code === 11000) {
      return res
        .status(400)
        .json({ message: "An account with this email already exists" });
    }
    res.status(500).json({ message: "Server Error" });
  }
};

const getMe = async (req, res) => {
  res.status(200).json(req.user);
};

export { registerUser, loginUser, getMe };
