require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");

const app = express();

connectDB();

app.use(cors());

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

// Handle invalid JSON from client requests
app.use((error, req, res, next) => {
    if (error instanceof SyntaxError && error.status === 400 && "body" in error) {
        return res.status(400).json({
            success: false,
            message: "Invalid JSON payload",
            error: error.message,
        });
    }
    next(error);
});

app.use("/api/users", require("./routes/users"));
app.use("/api/rooms", require("./routes/rooms"));
app.use("/api/bookings", require("./routes/booking"));
app.use("/api/ratings", require("./routes/rating"));
app.use("/api/parking", require("./routes/parking"));
app.use("/api/mediagallery", require("./routes/mediagallery"));
app.use("/api/hotellocation", require("./routes/hotellocation"));
app.use("/api/guests", require("./routes/guest"));
app.use("/api/gamezone", require("./routes/game"));
app.use("/api/contact", require("./routes/contact"));
app.use("/api/cctv", require("./routes/cctv"));
app.use("/api/rooftopclub", require("./routes/rooftopclub"));
app.use("/api/bathroomsuite", require("./routes/bathroomsuite"));
app.use("/api/pickdrop", require("./routes/pickdrop"));
app.use("/api/auth", require("./routes/auth"));

app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Hotel Management API Running Successfully"
    });
});

app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route Not Found"
    });
});

const requestedPort = Number(process.env.PORT) || 5000;

const startServer = (port) => {
    const server = app.listen(port, () => {
        console.log(`🚀 Server Running On Port ${port}`);
    });

    server.on("error", (error) => {
        if (error.code === "EADDRINUSE") {
            const nextPort = port + 1;
            console.log(`Port ${port} is busy. Trying ${nextPort}...`);
            startServer(nextPort);
            return;
        }

        console.error(error);
        process.exit(1);
    });
};

startServer(requestedPort);