const express = require("express");
const mongoose = require("mongoose");
const Vlog = require("../database/Vlog");
const requireAuth = require("../middleware/auth");

const router = express.Router();

// turns "Travel, gaming ,travel" or ["Travel", "gaming"] into ["travel", "gaming"]
function normalizeTags(tags) {
    const list = Array.isArray(tags) ? tags : String(tags || "").split(",");
    const cleaned = list
        .map((tag) => String(tag).trim().toLowerCase())
        .filter((tag) => tag.length > 0);
    return [...new Set(cleaned)];
}

//all vlogs, or only those with at least one of the tags
router.get("/", async (req, res) => {
    try {
        const tags = normalizeTags(req.query.tags);
        const filter = tags.length > 0 ? { tags: { $in: tags } } : {};

        const vlogs = await Vlog.find(filter)
            .sort({ createdAt: -1 })
            .populate("author", "name");

        res.json({ vlogs });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server Error" });
    }
});

//leaderboard, most liked first
router.get("/top", async (req, res) => {
    try {
        const limit = Math.min(Number(req.query.limit) || 3, 20);
        const vlogs = await Vlog.find()
            .sort({ likes: -1, createdAt: -1 })
            .limit(limit)
            .populate("author", "name");

        res.json({ vlogs });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server Error" });
    }
});

//vlogs of the logged in user (for the Profile page)
router.get("/mine", requireAuth, async (req, res) => {
    try {
        const vlogs = await Vlog.find({ author: req.user.id })
            .sort({ createdAt: -1 })
            .populate("author", "name");

        res.json({ vlogs });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server Error" });
    }
});

//every tag used by at least one vlog, filtered by name
router.get("/tags", async (req, res) => {
    try {
        const search = String(req.query.search || "").trim().toLowerCase();
        const allTags = await Vlog.distinct("tags"); // unique values of the tags field
        const tags = allTags.filter((tag) => tag.includes(search)).sort();

        res.json({ tags });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server Error" });
    }
});

//one vlog; every request counts as a view
router.get("/:id", async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({ message: "Invalid vlog id" });
        }

        const vlog = await Vlog.findByIdAndUpdate(
            req.params.id,
            { $inc: { views: 1 } },
            { returnDocument: "after" }
        ).populate("author", "name");

        if (!vlog) {
            return res.status(404).json({ message: "Vlog not found" });
        }
        res.json({ vlog });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server Error" });
    }
});

//create a vlog (logged in only)
router.post("/", requireAuth, async (req, res) => {
    try {
        const { title, description, tags } = req.body || {};

        if (!title || !description) {
            return res.status(400).json({ message: "Title and description are required" });
        }

        const vlog = await Vlog.create({
            title,
            description,
            tags: normalizeTags(tags),
            author: req.user.id
        });
        await vlog.populate("author", "name");

        res.status(201).json({ message: "Vlog posted successfully", vlog });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server Error" });
    }
});

//like if not liked yet, unlike otherwise
router.post("/:id/like", requireAuth, async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({ message: "Invalid vlog id" });
        }

        const vlog = await Vlog.findById(req.params.id);
        if (!vlog) {
            return res.status(404).json({ message: "Vlog not found" });
        }

        const userId = req.user.id;
        const alreadyLiked = vlog.likedBy.some((id) => id.toString() === userId);

        if (alreadyLiked) {
            vlog.likedBy.pull(userId);
        } else {
            vlog.likedBy.push(userId);
        }
        vlog.likes = vlog.likedBy.length;
        await vlog.save();

        res.json({ likes: vlog.likes, likedBy: vlog.likedBy, liked: !alreadyLiked });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server Error" });
    }
});

module.exports = router;