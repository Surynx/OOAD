const express = require("express");
const Ride = require("../models/Ride");
const Driver = require("../models/Driver");

const router = express.Router();


function calculateFare() {
    return Math.floor(Math.random() * 500) + 100;
}


router.post("/book", async (req, res) => {

    const { userId, pickup, drop } = req.body;

    const driver = await Driver.findOne({ isAvailable: true });

    if (!driver) {
        return res.json({ message: "No drivers available" });
    }

    const fare = calculateFare();

    const ride = new Ride({
        user: userId,
        driver: driver._id,
        pickup,
        drop,
        fare
    });

    driver.isAvailable = false;
    await driver.save();

    await ride.save();

    res.json({
        message: "Ride booked successfully",
        ride
    });
});

module.exports = router;