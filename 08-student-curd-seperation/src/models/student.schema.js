const mongoose = require("mongoose");
const studentSchema = new mongoose.Schema({
  studentName: {
    type: String,
    require: true,
  },
   category: {
    type: String,
    require: true,
  },

  studentClass: {
    type: String,
    require: true,
  },
  studentRoll: {
    type: String,
    require: true,
  },
  subBranch: {
    type: String,
    require: true,
  },
  studentSub: {
    type: String,
    require: true,
  },
});

const StudentModel = mongoose.model("student", studentSchema);
module.exports = StudentModel;
