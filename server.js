const express = require("express");
const path = require("path");

const questions = require("./data/questions");
const damages = require("./data/damages");
const forwardChaining = require("./inference/forwardChaining");

const app = express();
app.use(express.json());

// =======================
// STATIC FILE (GAMBAR, CSS, JS)
// =======================
app.use(express.static(path.join(__dirname, "public")));

// =======================
// HALAMAN (VIEW)
// =======================

// halaman awal (landing page)
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "index.html"));
});

// halaman diagnosa
app.get("/diagnosa", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "diagnosa.html"));
});

// =======================
// API
// =======================

// kirim daftar pertanyaan
app.get("/questions", (req, res) => {
  res.json(questions);
});

// proses diagnosa (Forward Chaining + Certainty Factor)
app.post("/diagnosa", (req, res) => {
  const facts = req.body.facts || [];
  const hasil = forwardChaining(facts);

  const diagnosis = damages
    .filter(d => hasil[d.id])
    .map(d => ({
      name: d.name,
      cf: (hasil[d.id] * 100).toFixed(2)
    }));

  res.json(diagnosis);
});

// =======================
// SERVER
// =======================

app.listen(3000, () => {
  console.log("Server berjalan di http://localhost:3000");
});
