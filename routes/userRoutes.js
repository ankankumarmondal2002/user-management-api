// routes/userRoutes.js
// Routes for managing users

const express = require("express");
const router = express.Router();

const users = require("../data/users");
const validateUser = require("../middleware/validateUser");

// GET /users – Fetch the list of all users.
router.get("/users", (req, res) => {
  // 200 OK
  res.status(200).json(users);
});

// GET /users/:id – Fetch details of a specific user by ID.
router.get("/users/:id", (req, res) => {
  const { id } = req.params;
  const user = users.find((u) => u.id === id);

  if (!user) {
    // 404 Not Found
    return res.status(404).json({
      error: "User not found."
    });
  }

  // 200 OK
  res.status(200).json(user);
});

// POST /user – Add a new user.
router.post("/user", validateUser, (req, res) => {
  const { firstName, lastName, hobby } = req.body;

  // Generate a new ID (simple way: last id + 1)
  let newId = "1";
  if (users.length > 0) {
    const lastUser = users[users.length - 1];
    newId = String(Number(lastUser.id) + 1);
  }

  const newUser = {
    id: newId,
    firstName,
    lastName,
    hobby
  };

  users.push(newUser);

  // 201 Created
  res.status(201).json({
    message: "User created successfully.",
    user: newUser
  });
});

// PUT /user/:id – Update details of an existing user.
router.put("/user/:id", validateUser, (req, res) => {
  const { id } = req.params;
  const { firstName, lastName, hobby } = req.body;

  const userIndex = users.findIndex((u) => u.id === id);

  if (userIndex === -1) {
    // 404 Not Found
    return res.status(404).json({
      error: "User not found. Cannot update."
    });
  }

  // Update user details
  users[userIndex].firstName = firstName;
  users[userIndex].lastName = lastName;
  users[userIndex].hobby = hobby;

  // 200 OK
  res.status(200).json({
    message: "User updated successfully.",
    user: users[userIndex]
  });
});

// DELETE /user/:id – Delete a user by ID.
router.delete("/user/:id", (req, res) => {
  const { id } = req.params;

  const userIndex = users.findIndex((u) => u.id === id);

  if (userIndex === -1) {
    // 404 Not Found
    return res.status(404).json({
      error: "User not found. Cannot delete."
    });
  }

  const deletedUser = users.splice(userIndex, 1)[0];

  // 200 OK
  res.status(200).json({
    message: "User deleted successfully.",
    user: deletedUser
  });
});

module.exports = router;
