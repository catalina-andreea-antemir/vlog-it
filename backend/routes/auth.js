const express = require("express");
const bcrypt = require("bcryptjs");
const User = require("../database/User");

const router = express.Router();
const jwt = require("jsonwebtoken");
const requireAuth = require("../middleware/auth");

router.post("/register", async (req, res) => {
    try {
        const {
            name,
            phone,
            email,
            password,
            confirmPassword
        } = req.body || {};

        if (!name || !phone || !email || !password || !confirmPassword) {
            return res.status(400).json({ message: "All fields are necessary" });
        }

        if (password !== confirmPassword) {
            return res.status(400).json({ message: "Passwords don't match" });
        }

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(409).json({ message: "An account with this email already exists" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await User.create({ name, phone, email, password: hashedPassword });

        res.status(201).json({
            message: "Account created successfuly",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                phone: user.phone,
                role: user.role
            },
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server Error" });
    }
});

router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body || {};

        if (!email || !password) {
            return res.status(400).json({ message: "Email and password are required" });
        }

        const user = await User.findOne({ email });

        //same message for "no user" and "wrong password", so we don't reveal which emails exist
        if (!user) {
            return res.status(401).json({ message: "Invalid email or password" });
        }

        //compares the plain password with the stored bcrypt hash
        const passwordOk = await bcrypt.compare(password, user.password);
        if (!passwordOk) {
            return res.status(401).json({ message: "Invalid email or password" });
        }

        //the token carries the user's id and role; nothing secret goes inside it
        const token = jwt.sign(
            { id: user._id, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: "7d" }
        );

        res.json({
            message: "Logged in successfully",
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                phone: user.phone,
                role: user.role
            }
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server Error" });
    }
});

//returns the logged-in user's data; requireAuth runs first and sets req.user
router.get("/me", requireAuth, async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select("-password");
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        res.json({ user });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server Error" });
    }
});

module.exports = router;