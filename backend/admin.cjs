
const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const db = require("./db.cjs");

const router = express.Router();
function verifyToken(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({
      message: "Access denied. Please log in."
    });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.admin = decoded;
    next();
  } catch (error) {
    return res.status(401).json({
      message: "Invalid or expired token."
    });
  }
}

router.post("/login", (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      message: "Email and password are required."
    });
  }

  db.query(
    "SELECT * FROM admins WHERE email = ?",
    [email],
    async (err, results) => {
      if (err) {
        return res.status(500).json({
          message: "Database error."
        });
      }

      if (results.length === 0) {
        return res.status(401).json({
          message: "Invalid email or password."
        });
      }

      const admin = results[0];

      const passwordMatch = await bcrypt.compare(
        password,
        admin.password
      );

      if (!passwordMatch) {
        return res.status(401).json({
          message: "Invalid email or password."
        });
      }

      const token = jwt.sign(
        { id: admin.id, email: admin.email },
        process.env.JWT_SECRET,
        { expiresIn: "2h" }
      );

      res.json({
        message: "Login successful!",
        token,
        admin: {
          id: admin.id,
          name: admin.name,
          email: admin.email
        }
      });
    }
  );
});

router.get("/verify", verifyToken, (req, res) => {
  res.json({
    message: "Admin authentication successful!",
    admin: req.admin
  });
});

console.log("Admin routes loaded successfully!");


// GET all projects
router.get("/projects", verifyToken, (req, res) => {
  db.query("SELECT * FROM projects ORDER BY id DESC", (err, results) => {
    if (err) {
      return res.status(500).json({ message: "Failed to load projects." });
    }
    res.json(results);
  });
});

// ADD a project
router.post("/projects", verifyToken, (req, res) => {
  const { title, category, description, image, project_link } = req.body;

  if (!title || !category || !description) {
    return res.status(400).json({ message: "Title, category and description are required." });
  }

  db.query(
    "INSERT INTO projects (title, category, description, image, project_link) VALUES (?, ?, ?, ?, ?)",
    [title, category, description, image || "", project_link || ""],
    (err, result) => {
      if (err) {
        return res.status(500).json({ message: "Failed to add project." });
      }
      res.status(201).json({
        message: "Project added successfully!",
        id: result.insertId
      });
    }
  );
});

// UPDATE a project
router.put("/projects/:id", verifyToken, (req, res) => {
  const { title, category, description, image, project_link } = req.body;

  db.query(
    "UPDATE projects SET title = ?, category = ?, description = ?, image = ?, project_link = ? WHERE id = ?",
    [title, category, description, image || "", project_link || "", req.params.id],
    (err, result) => {
      if (err) {
        return res.status(500).json({ message: "Failed to update project." });
      }
      if (result.affectedRows === 0) {
        return res.status(404).json({ message: "Project not found." });
      }
      res.json({ message: "Project updated successfully!" });
    }
  );
});

// DELETE a project
router.delete("/projects/:id", verifyToken, (req, res) => {
  db.query(
    "DELETE FROM projects WHERE id = ?",
    [req.params.id],
    (err, result) => {
      if (err) {
        return res.status(500).json({ message: "Failed to delete project." });
      }
      if (result.affectedRows === 0) {
        return res.status(404).json({ message: "Project not found." });
      }
      res.json({ message: "Project deleted successfully!" });
    }
  );
});


// GET all skills
router.get("/skills", verifyToken, (req, res) => {
  db.query("SELECT * FROM skills ORDER BY id DESC", (err, results) => {
    if (err) {
      return res.status(500).json({
        message: "Failed to load skills."
      });
    }

    res.json(results);
  });
});

// ADD a skill
router.post("/skills", verifyToken, (req, res) => {
  const { name, level, percentage } = req.body;

  if (!name || !level || percentage === undefined) {
    return res.status(400).json({
      message: "Name, level and percentage are required."
    });
  }

  const percent = Number(percentage);

  if (!Number.isInteger(percent) || percent < 0 || percent > 100) {
    return res.status(400).json({
      message: "Percentage must be between 0 and 100."
    });
  }

  db.query(
    "INSERT INTO skills (name, level, percentage) VALUES (?, ?, ?)",
    [name, level, percent],
    (err, result) => {
      if (err) {
        return res.status(500).json({
          message: "Failed to add skill."
        });
      }

      res.status(201).json({
        message: "Skill added successfully!",
        id: result.insertId
      });
    }
  );
});

// UPDATE a skill
router.put("/skills/:id", verifyToken, (req, res) => {
  const { name, level, percentage } = req.body;
  const percent = Number(percentage);

  if (
    !name ||
    !level ||
    percentage === undefined ||
    !Number.isInteger(percent) ||
    percent < 0 ||
    percent > 100
  ) {
    return res.status(400).json({
      message: "Enter valid skill details and percentage."
    });
  }

  db.query(
    "UPDATE skills SET name = ?, level = ?, percentage = ? WHERE id = ?",
    [name, level, percent, req.params.id],
    (err, result) => {
      if (err) {
        return res.status(500).json({
          message: "Failed to update skill."
        });
      }

      if (result.affectedRows === 0) {
        return res.status(404).json({
          message: "Skill not found."
        });
      }

      res.json({
        message: "Skill updated successfully!"
      });
    }
  );
});

// DELETE a skill
router.delete("/skills/:id", verifyToken, (req, res) => {
  db.query(
    "DELETE FROM skills WHERE id = ?",
    [req.params.id],
    (err, result) => {
      if (err) {
        return res.status(500).json({
          message: "Failed to delete skill."
        });
      }

      if (result.affectedRows === 0) {
        return res.status(404).json({
          message: "Skill not found."
        });
      }

      res.json({
        message: "Skill deleted successfully!"
      });
    }
  );
});


// GET all education records
router.get("/education", verifyToken, (req, res) => {
  db.query("SELECT * FROM education ORDER BY id DESC", (err, results) => {
    if (err) {
      return res.status(500).json({
        message: "Failed to load education records."
      });
    }

    res.json(results);
  });
});

// ADD an education record
router.post("/education", verifyToken, (req, res) => {
  const { degree, institution, duration, description } = req.body;

  if (!degree || !institution || !duration || !description) {
    return res.status(400).json({
      message: "All education fields are required."
    });
  }

  db.query(
    "INSERT INTO education (degree, institution, duration, description) VALUES (?, ?, ?, ?)",
    [degree, institution, duration, description],
    (err, result) => {
      if (err) {
        return res.status(500).json({
          message: "Failed to add education record."
        });
      }

      res.status(201).json({
        message: "Education added successfully!",
        id: result.insertId
      });
    }
  );
});

// UPDATE an education record
router.put("/education/:id", verifyToken, (req, res) => {
  const { degree, institution, duration, description } = req.body;

  if (!degree || !institution || !duration || !description) {
    return res.status(400).json({
      message: "All education fields are required."
    });
  }

  db.query(
    "UPDATE education SET degree = ?, institution = ?, duration = ?, description = ? WHERE id = ?",
    [degree, institution, duration, description, req.params.id],
    (err, result) => {
      if (err) {
        return res.status(500).json({
          message: "Failed to update education record."
        });
      }

      if (result.affectedRows === 0) {
        return res.status(404).json({
          message: "Education record not found."
        });
      }

      res.json({
        message: "Education updated successfully!"
      });
    }
  );
});

// DELETE an education record
router.delete("/education/:id", verifyToken, (req, res) => {
  db.query(
    "DELETE FROM education WHERE id = ?",
    [req.params.id],
    (err, result) => {
      if (err) {
        return res.status(500).json({
          message: "Failed to delete education record."
        });
      }

      if (result.affectedRows === 0) {
        return res.status(404).json({
          message: "Education record not found."
        });
      }

      res.json({
        message: "Education deleted successfully!"
      });
    }
  );
});


// GET all certificates
router.get("/certificates", verifyToken, (req, res) => {
  db.query("SELECT * FROM certificates ORDER BY id DESC", (err, results) => {
    if (err) {
      return res.status(500).json({
        message: "Failed to load certificates."
      });
    }

    res.json(results);
  });
});

// ADD a certificate
router.post("/certificates", verifyToken, (req, res) => {
  const { title, organization, issue_date, description, image } = req.body;

  if (!title || !organization || !issue_date) {
    return res.status(400).json({
      message: "Title, organization and issue date are required."
    });
  }

  db.query(
    "INSERT INTO certificates (title, organization, issue_date, description, image) VALUES (?, ?, ?, ?, ?)",
    [title, organization, issue_date, description || "", image || ""],
    (err, result) => {
      if (err) {
        return res.status(500).json({
          message: "Failed to add certificate."
        });
      }

      res.status(201).json({
        message: "Certificate added successfully!",
        id: result.insertId
      });
    }
  );
});

// UPDATE a certificate
router.put("/certificates/:id", verifyToken, (req, res) => {
  const { title, organization, issue_date, description, image } = req.body;

  if (!title || !organization || !issue_date) {
    return res.status(400).json({
      message: "Title, organization and issue date are required."
    });
  }

  db.query(
    "UPDATE certificates SET title = ?, organization = ?, issue_date = ?, description = ?, image = ? WHERE id = ?",
    [title, organization, issue_date, description || "", image || "", req.params.id],
    (err, result) => {
      if (err) {
        return res.status(500).json({
          message: "Failed to update certificate."
        });
      }

      if (result.affectedRows === 0) {
        return res.status(404).json({
          message: "Certificate not found."
        });
      }

      res.json({
        message: "Certificate updated successfully!"
      });
    }
  );
});

// DELETE a certificate
router.delete("/certificates/:id", verifyToken, (req, res) => {
  db.query(
    "DELETE FROM certificates WHERE id = ?",
    [req.params.id],
    (err, result) => {
      if (err) {
        return res.status(500).json({
          message: "Failed to delete certificate."
        });
      }

      if (result.affectedRows === 0) {
        return res.status(404).json({
          message: "Certificate not found."
        });
      }

      res.json({
        message: "Certificate deleted successfully!"
      });
    }
  );
});


console.log(
  "REGISTERED ADMIN ROUTES:",
  router.stack
    .filter((layer) => layer.route)
    .map((layer) => ({
      path: layer.route.path,
      methods: Object.keys(layer.route.methods)
    }))
);

// GET ALL CONTACT MESSAGES
router.get("/messages", verifyToken, (req, res) => {
  const sql = "SELECT * FROM messages ORDER BY created_at DESC";

  db.query(sql, (err, results) => {
    if (err) {
      console.error("Messages error:", err);
      return res.status(500).json({
        message: "Could not load messages."
      });
    }

    res.json(results);
  });
});

module.exports = router;
