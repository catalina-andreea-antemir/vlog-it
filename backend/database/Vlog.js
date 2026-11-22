const mongoose = require("mongoose");

const vlogSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },

    description: {
        type: String,
        required: true,
        trim: true
    },

    views: {
        type: Number,
        default: 0
    },

    likes: {
        type: Number,
        default: 0
    },

    author: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    tags: {
        type: [String],
        default: []
    },

    likedBy: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    }]
},
    {timestamps: true}
);

module.exports = mongoose.model("Vlog", vlogSchema);