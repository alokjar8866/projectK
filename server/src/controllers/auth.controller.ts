import type { RequestHandler } from "express";
import { UserModel } from "../models/User.js";
import bcrypt from "bcryptjs";
import { generateToken } from "../utils/generateToken.js";
import type { AuthRequest } from "../types/authRequest.js";

export const registerUser: RequestHandler = async (req, res) => {
    try {
        const { name, email, password, phone, role, vehicleInfo } = req.body;

        const existing = await UserModel.findOne({ email });
        if (existing)
            return res.status(400).json({ message: "Email already registered" });

        const hashed = await bcrypt.hash(password, 10);

        const user = await UserModel.create({
            name, email, phone, role,
            password: hashed,
            vehicleInfo: role === "user" ? vehicleInfo : undefined,
        });

        const token = generateToken(user);

        res.cookie("token", token);
        res.status(201).json({ token, user: { id: user._id, name, email, role } });
    } catch (err) {
        res.status(500).json({ message: "Server error", error: err });
    }
}

export const loginUser: RequestHandler = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await UserModel.findOne({ email });
        if (!user)
            return res.status(400).json({ message: "Invalid credentials" });

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch)
            return res.status(400).json({ message: "Invalid credentials" });

        const token = generateToken(user);
        res.json({
            token,
            user: {
                id: user._id,
                name: user.name,
                email,
                role: user.role
            }
        });
    } catch (err) {
        res.status(500).json({ message: "Server error", error: err });
    }
}

export const logoutUser: RequestHandler = async (req, res) => {
    res.clearCookie("token");
    res.status(200).json({
        msg: "User logged out successfully"
    });
}
