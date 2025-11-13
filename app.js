const express = require("express");
const app = express();
const cors = require("cors");
const path = require("path");

const Appointment = require("./models/Appointment");

app.use(cors());
app.use(express.json());

// Serve frontend
app.use(express.static("public"));

// API → Book Appointment
app.post("/api/book", async (req, res) => {
    try {
        await Appointment.create(req.body);
        res.send("✅ Appointment booked successfully!");
    } catch (err) {
        res.status(500).send("❌ Error booking appointment");
    }
});

// API → Fetch all appointments
app.get("/api/appointments", async (req, res) => {
    try {
        const appointments = await Appointment.findAll({
            order: [["date", "ASC"], ["time", "ASC"]]
        });
        res.json(appointments);
    } catch (err) {
        res.status(500).json({ error: "Database error" });
    }
});

// Start server
app.listen(3000, () => {
    console.log("🚀 Server running on http://localhost:3000");
});
