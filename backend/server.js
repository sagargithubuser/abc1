const express = require('express');
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json())

// Static data
let users = [
  { id: 1, name: "John" },
  { id: 2, name: "Alice" },
  { id: 3, name: "Bob" },
];

app.get('/users', async (req, res)=>{
    return res.json(users)
});

app.post("/users", (req, res) => {
  const newUser = {
    id: Date.now(),
    name: req.body.name,
  };
  users.push(newUser);
  res.status(201).json(newUser);
});

app.delete("/users/:id", (req, res) => {
  const id = Number(req.params.id);
  users = users.filter(user => user.id !== id);
  res.json({
    message: "User deleted"
  });
});

app.put("/users/:id", (req, res) => {
  const id = Number(req.params.id);

  users = users.map(user => {
    if (user.id === id) {
      return {
        ...user,
        name: req.body.name
      };
    }

    return user;
  });

  res.json({
    message: "User updated"
  });
});

app.listen(5001, () => {
  console.log("Server running on port 5001");
});