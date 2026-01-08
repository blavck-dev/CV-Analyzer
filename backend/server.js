const express = require("express");
const multer = require("multer");
const cors = require("cors");

const app = express();
const port = 5000;

app.use(cors());

const storage = multer.memoryStorage();
const upload = multer({ storage: storage });

app.post("/upload", upload.single("resume"), (req, res) => {
    if (!req.file) {
        return res.status(400).json({ message: "No file uploaded" });
    }

    // حساب Score عشوائي بين 50% و 100%
    const score = Math.floor(Math.random() * 51) + 50;

    // تصنيف السيرة الذاتية بناءً على النتيجة
    let category;
    if (score <= 65) {
        category = "Needs Improvement";
    } else if (score <= 80) {
        category = "Good";
    } else {
        category = "Excellent";
    }

    res.json({
        filename: req.file.originalname,
        score: score,
        category: category,  // ✅ إضافة التصنيف
        message: "File uploaded and analyzed successfully"
    });
});

app.listen(port, () => {
    console.log(`Server running on http://127.0.0.1:${port}`);
});
