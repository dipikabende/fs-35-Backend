const express = require("express");
const router = express.Router();

const {createController,ReadAllStudentController,updateStudentController,deleteStudentController} =require('../controllers/student.controllers')

router.post("/create", createController);
router.get("/read", ReadAllStudentController);
router.patch("/update/:studentId", updateStudentController);
router.delete("/delete/:studentId",deleteStudentController);

module.exports= router;
