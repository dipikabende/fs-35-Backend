const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
    name: String,
    password:String,
    email:String,
    age:Number,
    gender:String,
})
const UserModel = mongoose.model('user',userSchema)
module.exports= UserModel