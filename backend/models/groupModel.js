const mongoose = require("mongoose");

const groupSchema = mongoose.Schema(
    {
        name: {
            type: String,
            required: true
        },
        admin: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: "User",
                required: true
            }
        ],
        users: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: "User",
                required: true
            }
        ]
    },
    { timestamps: true }
);

const Group = mongoose.model("Group", groupSchema);

module.exports = Group;
