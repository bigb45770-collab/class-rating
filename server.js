const express = require("express");
const fs = require("fs");

const app = express();
const PORT = process.env.PORT || 3000;;

app.use(express.json());
app.use(express.static("public"));

// Submit rating
app.post("/submit", (req, res) => {
    const newRating = req.body;

    let ratings = [];

    if (fs.existsSync("ratings.json")) {
        ratings = JSON.parse(fs.readFileSync("ratings.json"));
    }

    ratings.push(newRating);

    fs.writeFileSync("ratings.json", JSON.stringify(ratings, null, 2));

    res.json({ message: "Rating saved successfully!" });
});

// Get all ratings
app.get("/ratings", (req, res) => {
    if (fs.existsSync("ratings.json")) {
        const ratings = JSON.parse(fs.readFileSync("ratings.json"));
        res.json(ratings);
    } else {
        res.json([]);
    }
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});