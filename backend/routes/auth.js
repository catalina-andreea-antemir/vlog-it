const express = require("express");
const bcrypt = require("bcryptjs");
const User = require("../database/User");

const router = express.Router();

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

module.exports = router;