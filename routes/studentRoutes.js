const express = require('express');
const { getStudents, getStudentByID, createStudent, updateStudent, deleteStudent } = require('../controllers/studentControllers')

//router object
const router = express.Router()

//routes


//get all student list || GET
// http://localhost:8080/api/v1/student/getall
router.get('/getall', getStudents )

//GET STUDENT BY ID
// http://localhost:8080/api/v1/student/get/1
router.get("/get/:id", getStudentByID)

//GET STUDENT || POST
// http://localhost:8080/api/v1/student/create
router.post('/create', createStudent)

//UPDATE STUDENT || PUT
// http://localhost:8080/api/v1/student/update/1
router.put('/update/:id', updateStudent)

//DELETE SRUDENT
// http://localhost:8080/api/v1/student/delete/1
router.delete('/delete/:id', deleteStudent)

module.exports = router;