
const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json({ limit: "2mb" }));

const corrections = {
    "ពាក្យខុសទី១": "ពាក្យត្រូវទី១",
    "ពាក្យខុសទី២": "ពាក្យត្រូវទី២",
    "រាល": "រាល់",
    "ពាក្យខុសទី៣": "ពាក្យត្រូវទី៣",
  "វ័យ្យាករណ៍": "វេយ្យាករណ៍",
  "អក្ខរាវិរទ្ធ": "អក្ខរាវិរុទ្ធ",
  "សូមអគុណ": "សូមអរគុណ",
  "អក្សរខាងលើ": "អក្សរខាងលើ",
};

function correctKhmer(text, formal = false) {
  let corrected = text;

  for (const [wrong, right] of Object.entries(corrections)) {
    corrected = corrected.split(wrong).join(right);
  }

  corrected = corrected
    .replace(/[ \t]+/g, " ")
    .replace(/ +([។,៖៕])/g, "$1")
    .replace(/([។៕])(?=[^\s])/g, "$1 ");

  if (formal) {
    corrected = corrected
      .replace(/សូមជួយផង/g, "សូមមេត្តាជួយ")
      .replace(/អរគុណ/g, "សូមអរគុណ");
  }

  return corrected.trim();
}

app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "Khmer Smart Corrector is running"
  });
});

app.post("/api/correct", (req, res) => {
  try {
    const { text, formal = false } = req.body || {};

    if (typeof text !== "string" || !text.trim()) {
      return res.status(400).json({
        error: "សូមបញ្ចូលអត្ថបទជាមុនសិន។"
      });
    }

    if (text.length > 50000) {
      return res.status(400).json({
        error: "អត្ថបទវែងពេក។ សូមបញ្ចូលអត្ថបទក្រោម ៥០,០០០ តួអក្សរ។"
      });
    }

    const corrected = correctKhmer(text, Boolean(formal));

    res.json({
      success: true,
      original: text,
      corrected,
      engine: "Khmer Smart Corrector - Basic",
      message: "បានពិនិត្យអត្ថបទរួចរាល់"
    });

  } catch (error) {
    console.error("Correction error:", error);

    res.status(500).json({
      error: "មានបញ្ហាក្នុងការកែតម្រូវអត្ថបទ។"
    });
  }
});

const PORT = process.env.PORT || 3001;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Khmer Smart Corrector server running on port ${PORT}`);
});

module.exports = app;
