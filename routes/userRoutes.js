const express = require("express");
const router = express.Router();

let users = [
    { id: 1, name: "Rahul" },
    { id: 2, name: "Priya" }
];

// GET users
router.get("/", (req, res) => {
    res.json(users);
});

// POST user
router.post("/", (req, res) => {
    const newUser = {
        id: users.length + 1,
        name: req.body.name
    };

    users.push(newUser);
    res.json(newUser);
});
// GET user by ID
router.get("/:id", (req, res) => {

  const user = users.find(u => u.id == req.params.id);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  res.json(user);

});
// DELETE user
router.delete("/:id", (req, res) => {

  const userIndex = users.findIndex(u => u.id == req.params.id);

  if (userIndex === -1) {
    return res.status(404).json({ message: "User not found" });
  }

  users.splice(userIndex, 1);

  res.json({ message: "User deleted successfully" });

});
// UPDATE user
router.put("/:id", (req, res) => {

  const user = users.find(u => u.id == req.params.id);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  user.name = req.body.name;

  res.json({
    message: "User updated successfully",
    user: user
  });

});

module.exports = router;