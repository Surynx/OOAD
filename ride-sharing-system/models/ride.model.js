const mongoose = require("mongoose");

const rideSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    driver: { type: mongoose.Schema.Types.ObjectId, ref: "Driver" },
    pickup: String,
    drop: String,
    fare: Number,
    status: { type: String, default: "Booked" }
});

module.exports = mongoose.model("Ride", rideSchema);