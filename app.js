const express = require("express");
const config = require("./config/config");
const userRoutes = require("./routes/userRoutes");

const app = express();

app.use(express.json());

app.use("/api/users", userRoutes);

app.get("/health", (req, res) => {
    res.status(200).json({
        status: "Server is healthy!"
    });
});

app.listen(config.port, () => {
    console.log(`Server is running on port ${config.port}`);
});