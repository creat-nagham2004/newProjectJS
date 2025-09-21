let users = [
  { id: 1, name: "nagham", age: 21 },
  { id: 2, name: "Ashraf", age: 55 },
];

exports.getAllUsers = (req, res) => {
  res.json(users);
};

exports.getUserById = (req, res) => {
  const id = parseInt(req.params.id);
  const user = users.find(user => user.id === id);

   if (!user) {
    return res.status(404).json({ message: "user not found" });
   }

  res.json(user);
};

exports.addUser = (req, res) => {
  const { name, age } = req.body;

  const missinginfo = [];
  if (!name) missinginfo.push("name");
  if (!age) missinginfo.push("age");

  if (missinginfo.length > 0) {
    return res.status(400).json({
      message: "please enter all information",
      missinginfo
    });
  }

  const newUser = {
    id: users.length + 1,
    name,
    age
  };
  users.push(newUser);
  res.status(201).json(newUser);
};

exports.updateUser = (req, res) => {
  const id = parseInt(req.params.id);
  const { name, age } = req.body;
  const user = users.find(user => user.id === id);

  if (!user) {
    return res.status(404).json({ message: "user not found" });
  }

  if (!name && !age) {
    return res.status(400).json({
      message: "please enter data to update"
    });
  }

  if (name) user.name = name;
  if (age) user.age = age;

  res.json({
    message: "updated successfully",
    updatedUser: user
  });
};

exports.deleteUser = (req, res) => {
  const id = parseInt(req.params.id);
  const index = users.findIndex(user => user.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "user not found" });
  }

  const deletedUser = users.splice(index, 1);
  res.json({
    message: "deleted successfully",
    user: deletedUser[0]
  });
};
