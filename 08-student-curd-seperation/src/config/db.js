const mongoose = require("mongoose");

const connectDb = async () => {
  await mongoose.connect("mongodb://0.0.0.0/student-curd");
  console.log("database connected");
};

module.exports = connectDb;
