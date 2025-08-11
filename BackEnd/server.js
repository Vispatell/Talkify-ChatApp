// Load environment variables
require("dotenv").config();

// Import dependencies
const { server, app } = require("./socket/socket.js");
const express = require("express");
const connectDB = require("./database/connection1.db.js");
const userRoute = require("./routes/user.route.js");
const messageRoute = require("./routes/message.route.js");
const { ErrorMiddleware } = require("./middlewares/error.middleware.js");
const cookieParser = require("cookie-parser");
const cors = require("cors");

// App initialization
const port = process.env.PORT || 3000;

// Connect to MongoDB
connectDB();

// Middleware
app.use(
  cors({
    origin: process.env.FRONTEND_URL,
    credentials: true,
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Routes
app.use("/api/user", userRoute);
app.use("/api/message", messageRoute);

// Root route
app.get("/", (req, res) => {
  res.send("working..!!");
});

//error handler Middleware
app.use(ErrorMiddleware);

// Start server
server.listen(port, () => {
  console.log(`✅ Server is running on http://localhost:${port}`);
});
