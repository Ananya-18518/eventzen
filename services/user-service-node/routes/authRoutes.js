const express = require("express");
const router = express.Router();

const {register,login,getProfile, getAllUsers,getUserById, updateUser,deleteUser} = require("../controllers/authController");
const authMiddleware = require("../middleware/authMiddleware");



router.post("/register",register);
router.post("/login",login);
router.get("/profile",authMiddleware,getProfile);
router.get("/users", getAllUsers);
router.get("/user/:id", getUserById);
router.put("/user/:id", updateUser);
router.delete("/user/:id", deleteUser);

module.exports = router;