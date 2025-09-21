const express = require("express");
const router = express.Router();
const usersController = require("../controllers/usersController");
router.get("/", usersController.getAllUsers);// READ: كل المستخدمين
router.get("/:id", usersController.getUserById);// READ: مستخدم واحد حسب ID
router.post("/", usersController.addUser);// CREATE: إضافة مستخدم جديد
router.put("/:id", usersController.updateUser);// UPDATE: تعديل مستخدم موجود
router.delete("/:id", usersController.deleteUser);// DELETE: حذف مستخدم حسب ID
module.exports = router;
