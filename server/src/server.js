import express from "express";

const app = express();

const PORT = 7001;

app.use(express.json());

app.get("/form", (req, res) => {
    res.status(200).json({
        msg: "Doing great"
    })
})

app.listen(PORT, () => {
    console.log(`PORT is running on http://localhost:${PORT}`)
})