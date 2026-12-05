
require("dotenv").config();

const readline = require("readline");
const bcrypt = require("bcryptjs");
const db = require("./db.cjs");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Enter admin name: ", (name) => {
  rl.question("Enter admin email: ", (email) => {
    rl.question("Enter admin password: ", async (password) => {
      try {
        const hashedPassword = await bcrypt.hash(password, 10);

        db.query(
          "INSERT INTO admins (name, email, password) VALUES (?, ?, ?)",
          [name, email, hashedPassword],
          (err) => {
            if (err) {
              console.log("Admin creation failed:", err.message);
            } else {
              console.log("Admin account created successfully!");
            }

            db.end();
            rl.close();
          }
        );
      } catch (error) {
        console.log("Error:", error.message);
        db.end();
        rl.close();
      }
    });
  });
});
