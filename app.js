const express = require("express");
const config = require("./config/config");
const sampleRoutes = require("./routes/sampleRoutes");

const app = express();

app.use(express.json());

app.use("/sample", sampleRoutes);

app.get("/health", (req, res) => {
    res.status(200).json({
        status: "Server is healthy!"
    });
});

app.listen(config.port, () => {
    console.log(`Server is running on port ${config.port}`);
});