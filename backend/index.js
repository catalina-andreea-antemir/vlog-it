require("dotenv").config();

const express = require("express");
const connectDB = require("./database/db");
require("./database/User");
require("./database/Vlog");

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Server works");
});

const PORT = process.env.PORT || 5005;

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server runs on port ${PORT}`);
    });
});