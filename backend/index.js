require("dotenv").config();

const express = require("express");
const connectDB = require("./database/db");
require("./database/User");
require("./database/Vlog");
const cors = require("cors"); 
const authRoutes = require("./routes/auth");
const vlogRoutes = require("./routes/vlogs");

const app = express();
app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/vlogs", vlogRoutes);

app.get("/", (req, res) => {
    res.send("Server works");
});

const PORT = process.env.PORT || 5005;

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server runs on port ${PORT}`);
    });
});