const express = require("express");
const app = express();
const usersRoutes = require("./routes/users");

app.use(express.json());
app.use("/users", usersRoutes);

const port = 3002;
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});

// http://localhost:3000/users
// http://localhost:3000/users/1
// http://localhost:3000/users (POST)
// http://localhost:3000/users/1 (PUT)  
// http://localhost:3000/users/1 (DELETE) // not implemented yet
