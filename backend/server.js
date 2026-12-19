const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());

app.get("/message", async (req, res) => {

    try {
        const response = await fetch("https://zenquotes.io/api/random");

        if (!response.ok) {
            throw new Error("Quote API request failed");
        }

        const data = await response.json();

        if (!Array.isArray(data) || !data[0]?.q) {
            throw new Error("Invalid quote response");
        }

        res.json({
            quote: data[0].q,
            author: data[0].a || "Unknown"
        });

    } catch (error) {
        console.error(error.message);

        res.status(500).json({
            error: "Unable to fetch motivational quote"
        });
    }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Backend running on port ${PORT}`);
});