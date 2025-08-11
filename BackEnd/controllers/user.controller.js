const UserModel = require("../models/user.model.js");
const asyncHandler = require("../utilities/asyncHandler.utility.js");
const errorHandler = require("../utilities/errorHandler.utility.js");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const sendTokenCookie = require("../utilities/sendTokenCookie.utility.js");

const register = asyncHandler(async (req, res, next) => {
  const { fullName, username, password, gender } = req.body;

  if (!fullName || !username || !password || !gender) {
    return next(new errorHandler("All fields are required!!", 400));
  }

  const user = await UserModel.findOne({ username });

  if (user) {
    return next(new errorHandler("User already exists", 400));
  }

  const avatar = `https://ui-avatars.com/api/?name=${fullName
    .charAt(0)
    .toUpperCase()}`;

  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(password, salt);

  const newUser = await UserModel.create({
    fullName,
    username,
    password: hashedPassword,
    gender,
    avatar,
  });

  const token = jwt.sign({ _id: newUser?._id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE,
  });

  sendTokenCookie(res, token);

  res.status(200).json({
    success: true,
    responseData: {
      newUser,
      token,
    },
  });
});

const login = asyncHandler(async (req, res, next) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return next(new errorHandler("All fields are required!", 400));
  }

  const user = await UserModel.findOne({ username });
  if (!user) {
    return next(
      new errorHandler("User not registered. Go ahead and sign up!", 400)
    );
  }

  const isPasswordValid = await bcrypt.compare(password, user.password);
  if (!isPasswordValid) {
    return next(new errorHandler("Invalid credentials", 401));
  }

  const token = jwt.sign({ _id: user?._id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE,
  });

  sendTokenCookie(res, token);

  res.status(200).json({
    success: true,
    responseData: {
      user,
      token,
    },
  });
});

const getProfile = asyncHandler(async (req, res, next) => {
  const userId = req.user._id;
  const profile = await UserModel.findById(userId);
  res.status(200).json({
    success: true,
    responseData: profile,
  });
});

const logout = asyncHandler(async (req, res, next) => {
  res
    .status(200)
    .clearCookie("token", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "None" : "Lax",
    })
    .json({
      success: true,
      message: "Logout successfully..!",
    });
});
const getOtherUsers = asyncHandler(async (req, res, next) => {
  const otherUsers = await UserModel.find({
    _id: { $ne: req.user._id },
  });

  res.status(200).json({
    success: true,
    responseData: otherUsers,
  });
});

module.exports = {
  login,
  register,
  getProfile,
  logout,
  getOtherUsers,
};
