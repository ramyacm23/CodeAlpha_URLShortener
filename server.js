const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");
const { nanoid } = require("nanoid");
const Url = require("./models/Url");

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((error) => console.log(error));

app.get("/", (req, res) => {
  res.send("URL Shortener API is running");
});

app.post("/api/shorten", async (req, res) => {
  try {
    const { longUrl } = req.body;

    if (!longUrl) {
      return res.status(400).json({ message: "Long URL is required" });
    }

    const shortCode = nanoid(6);
    const shortUrl = `${process.env.BASE_URL}/${shortCode}`;

    const newUrl = new Url({
      longUrl,
      shortCode,
      shortUrl,
    });

    await newUrl.save();

    res.status(201).json({
      message: "Short URL created successfully",
      shortUrl,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

app.get("/:shortCode", async (req, res) => {
  try {
    const { shortCode } = req.params;

    const urlData = await Url.findOne({ shortCode });

    if (!urlData) {
      return res.status(404).json({ message: "Short URL not found" });
    }

    res.redirect(urlData.longUrl);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
