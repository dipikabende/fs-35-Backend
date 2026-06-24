const mongoose = require("mongoose");


const connectdb = async () => {
  await mongoose.connect(
    "mongodb+srv://dipikabende026_db_user:dipika1234@fs-35.m6xyjrb.mongodb.net/",
  );
  console.log("mongodb connected");
};

module.exports = connectdb;