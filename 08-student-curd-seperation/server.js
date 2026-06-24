const express = require("express");
const mongoose = require("mongoose");
const connectDb = require("./src/config/db");
// const studentModel = require("./src/models/student.schema");
const studentRoutes = require("./src/routes/student.routes");
const app = express();
app.use(express.json());
connectDb();

app.use("/api/student", studentRoutes);

app.listen(3000, () => {
  console.log("server is running in port 3000");
});
