const StudentModel = require("../models/student.schema");

const createController = async (req, res) => {
  try {
    const {
      studentName,
      studentClass,
      studentRoll,
      subBranch,
      studentSub,
      category,
    } = req.body;

    if (
      !studentName ||
      !studentClass ||
      !studentRoll ||
      !subBranch ||
      !studentSub ||
      !category
    )
      return res.status(401).json({
        success: false,
        message: "All fields are required",
      });

    const newStudent = await StudentModel.create({
      studentName,
      studentClass,
      studentRoll,
      studentSub,
      subBranch,
      category,
    });
    res.status(201).json({
      success: true,
      message: "product cerated",
      data: newStudent,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "internal server error",
    });
  }
};

 const ReadAllStudentController = async (req, res) => {
  try {
    const Allstudent = await StudentModel.find();
    return res.status(200).json({
      success: true,
      message: "All student fetched",
      data: Allstudent,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "internal server error",
    });
  }
};

 const updateStudentController = async (req, res) => {
  try {
    const { studentId } = req.params;

    const {
      studentClass,
      studentName,
      studentRoll,
      category,
      studentSub,
      subBranch,
    } = req.body;

    const updateStudent = await StudentModel.findByIdAndUpdate(
      studentId,
      {
        studentClass,
        studentName,
        studentRoll,
        category,
        studentSub,
        subBranch,
      },
      {
        new: true,
      },
    );
    return res.status(200).json({
      success: true,
      message: "product updated",
      data: updateStudent,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "internal server error",
    });
  }
}

 const deleteStudentController =  async (req,res)=>{
  try {
     const { studentId } = req.params;
     const deleteStudent = await StudentModel.findByIdAndDelete(studentId)
     res.status(200).json({
      success:true,
      message:"deleted student",
      data:deleteStudent,
     })

    
  } catch (error) {
       return res.status(500).json({
      success: false,
      message: "internal server error",
    });
    
  }
}
 module.exports = {
  createController,
  ReadAllStudentController,
  updateStudentController,
  deleteStudentController,
};