const express = require("express");
const mongoose = require("mongoose");
const rideRoutes = require("./routes/rideRoutes");

const app = express();
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/rideshare")
.then(() => console.log("MongoDB Connected"));

app.use("/ride", rideRoutes);

app.listen(3000, () => {
    console.log("Server running on port 3000");
});