const express = require("express");
const logger = require("./middleware/logger");
const userRoutes = require("./routes/userRoutes");

const app = express();

// Middleware
app.use(express.json());
app.use(logger);

// Routes
app.use("/users", userRoutes);

// Home route
app.get("/", (req, res) => {
    res.send("Middleware working!");
});

// Start server
app.listen(3000, () => {
    console.log("Server running on port 3000");
});