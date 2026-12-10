import userModel from "../models/user.js";
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
import {v2 as cloudinary} from 'cloudinary';
import fs from 'fs';
dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET; // Ensure it's defined

export const Register = async (req, res) => {
    const { name, email, password } = req.body;

    try {
        const checkEmail = await userModel.findOne({ email });
        if (checkEmail) {
            return res.json({ success: false, message: 'Already Registered, Please Login' });
        }

        const hashPassword = bcrypt.hashSync(password, 10);

        const newUser = new userModel({
            name,
            email,
            password: hashPassword,
        });

        await newUser.save();

        return res.json({ success: true, message: 'User registered successfully' });
        
    } catch (error) {
        console.error('Register Error:', error);
        return res.status(500).json({ success: false, message: 'Server Error' });
    }
};

export const Login = async (req, res) => {
        const { email, password } = req.body;
        
        try {
            const user = await userModel.findOne({ email });
            if (!user) {
                return res.status(401).json({ success: false, message: 'User not found' });
            }
    
            const comparePassword = await bcrypt.compare(password, user.password);
            if (!comparePassword) {
                return res.status(401).json({ success: false, message: 'Invalid Credentials' });
            }
    
            const token = jwt.sign({ _id: user._id },JWT_SECRET, { expiresIn: '7d' });
    
            // 🔹 Make sure cookies work in cross-origin requests
            res.cookie("access_token", token, {
                httpOnly: true,
                secure: process.env.NODE_ENV === "production", // Set secure in production
                sameSite: "None", // 🔹 Allows cross-origin cookies
                path: "/", // Ensure cookie is accessible globally
            });
    
            return res.json({ success: true, message: 'User Login Successful', token, user });
        } catch (error) {
            console.error('Login Error:', error);
            return res.status(500).json({ success: false, message: 'Server Error' });
        }
    };
    
export const Logout = async (req, res) => {
    try {
        res.clearCookie("access_token", { httpOnly: true, secure: true, sameSite: 'Strict' });
        return res.json({ success: true, message: "User logged out successfully" });
    } catch (error) {
        console.error('Logout Error:', error);
        return res.status(500).json({ success: false, message: 'Server Error' });
    }
};
export const UpdateUser = async (req, res) => {
  const { name, email, userId } = req.body;
  const image = req.file; 

  try {
    // Find the user by ID
    const user = await userModel.findById(userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    if (name) user.name = name;
    if (email) user.email = email;

    if (image) {
      // Upload image to Cloudinary
      const result = await cloudinary.uploader.upload(image.path, {
        folder: 'user_profiles', 
      });

      fs.unlinkSync(image.path);

      user.image = result.secure_url;
    }

    await user.save();
    res.status(200).json({
      message: 'User updated successfully',
      user,
    });
  } catch (error) {
    console.error('Error updating user:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};
