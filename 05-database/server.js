const express = require("express");
const mongoose = require("mongoose");
const app = express();

const db = async () => {
  await mongoose.connect(
    'mongodb+srv://dipikabende026_db_user:dipika1234@fs-35.m6xyjrb.mongodb.net/'
  );

  console.log("mongodb connected");
};
db();

app.get("/", (req, res) => {
  res.status(200).json({
    message: "i am running",
  });
});

app.listen(3000, () => {
  console.log("server is running in port 3000");
});
