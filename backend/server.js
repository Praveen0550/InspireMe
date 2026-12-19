const express = require("express");
const cors = require("cors");

const app = express();
const { google } = require("googleapis");

app.use(cors());
app.use(express.json());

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

app.post("/review", async (req, res) => {
    try {
        const { name, rating, review } = req.body;

        if (
            typeof name !== "string" ||
            typeof review !== "string" ||
            !name.trim() ||
            !review.trim()
        ) {
            return res.status(400).json({
                message: "Please fill in all fields."
            });
        }

        const numericRating = Number(rating);

        if (
            !Number.isInteger(numericRating) ||
            numericRating < 1 ||
            numericRating > 5
        ) {
            return res.status(400).json({
                message: "Rating must be between 1 and 5."
            });
        }

        if (
            name.trim().length > 80 ||
            review.trim().length > 1000
        ) {
            return res.status(400).json({
                message: "Input is too long."
            });
        }

        const email = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
        const privateKey = process.env.GOOGLE_PRIVATE_KEY;
        const spreadsheetId = process.env.GOOGLE_SHEET_ID;

        if (!email || !privateKey || !spreadsheetId) {
            throw new Error("Google Sheets credentials are missing.");
        }

        const auth = new google.auth.GoogleAuth({
            credentials: {
                client_email: email,
                private_key: privateKey.replace(/\\n/g, "\n")
            },
            scopes: [
                "https://www.googleapis.com/auth/spreadsheets"
            ]
        });

        const sheets = google.sheets({
            version: "v4",
            auth
        });

        await sheets.spreadsheets.values.append({
            spreadsheetId: spreadsheetId,
            range: "Reviews!A:D",
            valueInputOption: "RAW",
            insertDataOption: "INSERT_ROWS",
            requestBody: {
                values: [[
                    new Date().toISOString(),
                    name.trim(),
                    numericRating,
                    review.trim()
                ]]
            }
        });

        res.status(200).json({
            message: "Review saved successfully!"
        });

    } catch (error) {
        console.error("Review saving error:", error);

        res.status(500).json({
            message: "Unable to save review. Please try again."
        });
    }
});


const PORT = process.env.PORT || 5000;

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Backend running on port ${PORT}`);
});