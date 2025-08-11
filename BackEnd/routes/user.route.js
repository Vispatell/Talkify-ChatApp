const express = require("express");
const {
  login,
  register,
  getProfile,
  logout,
  getOtherUsers,
} = require("../controllers/user.controller");
const authMiddlerWare = require("../middlewares/auth.middleware");
const router = express.Router();

router.post("/login", login);

router.post("/register", register);

router.get("/get-profile", authMiddlerWare, getProfile);

router.post("/logout", authMiddlerWare, logout);

router.get("/get-other-users", authMiddlerWare, getOtherUsers);

module.exports = router;
