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
            return res.status(400).json({ message: "Toate câmpurile sunt obligatorii" });
        }

        if (password !== confirmPassword) {
            return res.status(400).json({ message: "Parolele nu coincid" });
        }

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(409).json({ message: "Există deja un cont cu acest email" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await User.create({ name, phone, email, password: hashedPassword });

        res.status(201).json({
            message: "Cont creat cu succes",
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