const express = require("express");
const { mongoose } = require("mongoose");
const userModel = require("./models/user.models");
const app = express();

const connectdb = async () => {
  await mongoose.connect('mongodb+srv://dipikabende026_db_user:dipika1234@fs-35.m6xyjrb.mongodb.net/')
  console.log("mongodb connected");
};
connectdb();
app.use(express.json());
app.post("/user", async (req, res) => {
  const { name, email, password, age, gender } = req.body;
  if (!name || !email || !password || !age || !gender)
    return res.status(401).json({
      success: false,
      message: "All field are required",
    });
  const NewUser = await userModel.create({
    name,
    email,
    password,
    age,
    gender,
  });
  res.status(201).json({
    success: true,
    message: "user created",
    data: NewUser,
  });
});

app.listen(3000, () => {
  console.log("server is running in port 3000");
});
