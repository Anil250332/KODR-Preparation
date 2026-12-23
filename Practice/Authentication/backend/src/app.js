require("dotenv").config();
const express = require("express");
const passport = require("passport");
const connectDB = require("./config/db");
const cors = require("cors");
const authRoutes = require("./routes/auth.routes");
const homeRoutes = require("./routes/home.routes");
const errorHandler = require("./middlewares/error.middleware");
connectDB();
const cookieParser = require("cookie-parser");

const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);

app.use(express.json());
app.use(cookieParser());
app.use(passport.initialize());
app.use("/api/auth", authRoutes);
app.use("/api/main", homeRoutes);

app.use(errorHandler);


module.exports = app;
