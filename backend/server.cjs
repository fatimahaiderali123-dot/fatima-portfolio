
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const db = require("./db.cjs");
const adminRoutes = require("./admin.cjs");

const app = express();

app.use(cors());
app.use(express.json());


// SAVE CONTACT FORM MESSAGES
app.post("/api/contact", (req, res) => {
  const { name, email, subject, message } = req.body;

  if (!name || !email || !subject || !message) {
    return res.status(400).json({
      message: "Please fill in all fields."
    });
  }

  const sql = `
    INSERT INTO messages (name, email, subject, message)
    VALUES (?, ?, ?, ?)
  `;

  db.query(sql, [name, email, subject, message], (err, result) => {
    if (err) {
      console.error("Contact message error:", err);
      return res.status(500).json({
        message: "Could not save your message."
      });
    }

    res.status(201).json({
      message: "Your message has been sent successfully!"
    });
  });
});


app.get("/", (req, res) => {
  res.send("Fatima Portfolio Backend is running!");
});

app.use("/api/admin", adminRoutes);

// PUBLIC API: GET ALL PROJECTS
app.get("/api/projects", (req, res) => {
  db.query(
    "SELECT * FROM projects ORDER BY id DESC",
    (err, results) => {
      if (err) {
        console.error("Projects error:", err);
        return res.status(500).json({
          message: "Could not load projects."
        });
      }

      res.json(results);
    }
  );
});

// PUBLIC API: GET ALL SKILLS
app.get("/api/skills", (req, res) => {
  db.query(
    "SELECT * FROM skills ORDER BY id DESC",
    (err, results) => {
      if (err) {
        console.error("Skills error:", err);
        return res.status(500).json({
          message: "Could not load skills."
        });
      }

      res.json(results);
    }
  );
});

// PUBLIC API: GET ALL EDUCATION
app.get("/api/education", (req, res) => {
  db.query(
    "SELECT * FROM education ORDER BY id DESC",
    (err, results) => {
      if (err) {
        console.error("Education error:", err);
        return res.status(500).json({
          message: "Could not load education."
        });
      }

      res.json(results);
    }
  );
});

// PUBLIC API: GET ALL CERTIFICATES
app.get("/api/certificates", (req, res) => {
  db.query(
    "SELECT * FROM certificates ORDER BY id DESC",
    (err, results) => {
      if (err) {
        console.error("Certificates error:", err);
        return res.status(500).json({
          message: "Could not load certificates."
        });
      }

      res.json(results);
    }
  );
});

app.get("/api/admin/test", (req, res) => {
  res.json({ message: "Admin API is working!" });
});

app.get("/test-db", (req, res) => {
  db.query("SELECT 1", (err) => {
    if (err) {
      return res.status(500).send("Database connection test failed.");
    }

    res.send("Portfolio Database Connected Successfully!");
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
