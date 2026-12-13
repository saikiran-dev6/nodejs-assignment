
const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 5000;

const appointmentsFile = path.join(
    __dirname, "appointments.json"
);

app.use(express.json());

const doctors = [
    "Dr. Anjali Rao (Cardiology)",
    "Dr. Ravi Kumar (General)"
];

const slots = [
    "15 Dec, 10:00 AM",
    "15 Dec, 11:00 AM",
    "15 Dec, 12:00 PM"
];

// Read saved appointments
function readAppointments() {

    if (fs.existsSync(appointmentsFile)) {

        return JSON.parse(
            fs.readFileSync(appointmentsFile, "utf8")
        );

    }

    return [];
}

// Display appointment booking form
app.get("/", (req, res) => {

    res.sendFile(
        path.join(__dirname, "index.html")
    );

});

// GET API - Retrieve all appointments
app.get("/api/appointments", (req, res) => {

    const appointments = readAppointments();

    res.status(200).json(appointments);

});

// POST API - Book appointment
app.post("/api/appointments", (req, res) => {

    const { patient, phone, doctor, slot } = req.body || {};

    // Validate required fields
    if (
        typeof patient !== "string" ||
        !patient.trim() ||
        !phone || !doctor || !slot
    ) {

        return res.status(400).json({
            message: "All fields are required"
        });

    }

    // Validate phone number
    if (typeof phone !== "string" ||
        !/^\d{10}$/.test(phone)) {

        return res.status(400).json({
            message: "Phone must be 10 digits"
        });

    }

    // Validate doctor and slot
    if (!doctors.includes(doctor) ||
        !slots.includes(slot)) {

        return res.status(400).json({
            message: "Invalid doctor or appointment slot"
        });

    }

    const appointments = readAppointments();

    // Check duplicate appointment
    const alreadyBooked = appointments.some(
        appointment =>
            appointment.doctor === doctor &&
            appointment.slot === slot
    );

    if (alreadyBooked) {

        return res.status(409).json({
            message: "Slot already booked"
        });

    }

    // Generate appointment ID
    const id = "APT" + (1001 + appointments.length);

    const appointment = {
        id,
        patient: patient.trim(),
        phone,
        doctor,
        slot,
        bookedAt: new Date().toISOString()
    };

    // Save appointment
    appointments.push(appointment);

    fs.writeFileSync(
        appointmentsFile,
        JSON.stringify(appointments, null, 2)
    );

    // Successful response
    res.status(201).json({
        message: "Appointment booked successfully",
        appointment
    });

});

// Error handling
app.use((err, req, res, next) => {

    if (err.type === "entity.parse.failed") {
        return res.status(400).json({
            message: "Invalid JSON request"
        });
    }

    console.error(err);

    res.status(500).json({
        message: "Internal server error"
    });

});

// Start server
app.listen(PORT, () => {

    console.log(
        `Server running at http://localhost:${PORT}`
    );

});
