const db = require("../cinfig/db");

// GET ALL STUDENT LIST
const getStudents = async (req, res) => {
    try {
        const data = await db.query(' SELECT * FROM students')

        if(data[0].length === 0){
            return res.status(404).send({
                success:false,
                message:'No Records found'
            })
        }
 
        res.status(200).send({
            success:true,
            message: 'All Students Records',
            totalStudents: data[0].length,
            data: data[0],
        })
    }catch(error){
        console.log(error)
        res.status(500).send({
            success:false,
            message:"Error in Get All Student API",
            error
        })
    }
  
}


// GET STUDENT BY ID
const getStudentByID = async (req, res) => {
    try{
const studentId = req.params.id
if (!studentId || isNaN(studentId)) {
    return res.status(400).send({
        success:false,
        message:"invalid ot Provide Student Id"
    })
}
// const data = await db.query(`SELECT * FROM students WHERE id=`+studentId)
const data = await db.query(`SELECT * FROM students WHERE id=?`,[studentId,]);
if (data[0].length === 0){
    return res.status(404).send({
        success: false,
        message:"no record found"
    });
}
res.status(200).send({
    success:true,
    studentDetails:data[0],
});
    }catch (error) {
        console.log(error)
        res.status(500).send({
            success: false,
            message:"no id found",
            error
        });
    }

}

// CREATE STIDENT
const createStudent = async(req, res) => {
    try{
       
const {name, roll_no, fees, section, medium } = req.body
// const section = req.body.section
if(!name || !roll_no || !fees || !section || !medium){
    return res.status(400).send({
        success: false,
        message:'please provide all fields'
    })
}
const [data] = await db.query(`INSERT INTO students (name, roll_no, fees, section, medium)VALUES(?, ?, ?, ?, ?)`,
    [name, roll_no, fees, section, medium ])
    const [studentDetails] = await db.query(`SELECT * FROM students where  id =?`,[data.insertId])
    
// if(!data){
//     return res.status(404).send({
//         success:false,
//         message:'Error in insert query'
//     })
// }
//  const studentId = req.body
//  if(!studentId){
//     return res.status(404).send({
//         success:false,
//         message:'invalid id'
//     })
//  }

// const studentDetails = await db.query(`SELECT * FROM students where name =?, roll_no =?, fees =?, section =?, medium =?`,[name,roll_no,fees,section,medium])
// if(!studentDetails){
//     return res.status(404).send({
//         success:false,
//         message:'invalid id'
//     })
// }

res.status(200).send({
    success:true,
    message:'new student recorded',
    studentdetails:studentDetails[0],
    // data:studentName[0]
})
    }catch(error){
        console.log(error)
        res.status(500).send({
            success:false,
            message:'error in create student API',
            error
        })
    }
}

//UPDATE STUDENT
const updateStudent = async(req, res) => {
try{
const studentId = req.params.id 
if(!studentId || isNaN(studentId)){
    return res.status(404).send({
        success:false,
        message:'Invalid ID or Provide ID'
    })
}
const {name, roll_no, fees, section, medium } = req.body
const data = await db.query(`UPDATE students SET name = ?, roll_no = ?, fees = ?, section = ?, medium = ? WHERE id = ? `, [name,roll_no,fees,section,medium,studentId])
// if(data[0].length === 0){
//     return res.status(500).send({
//         success:false,
//         message:'error in update student'
//     })
// }
const studentDetails = await db.query(`SELECT * FROM students where id= ?`,[studentId])
res.status(200).send({
    success:true,
    message:'student updated',
    data:studentDetails [0],
});

}catch(error){
    console.log(error)
        res.status(500).send({
            success:false,
            message:"error cannot update student",
            error
    })
}
}

//DELETE STUDENT
const deleteStudent = async(req, res) => {
    try{
        // const studentName = req.body
        const studentId = req.params.id
        if(!studentId ||  isNaN(studentId)){
            return res.status(404).send({
                success:false,
                message:'please provide valid id'
            })
        }
    // const studentDetails = await db.query(`SELECT * FROM students where name=?`,[studentName]);
       const data = await db.query(`DELETE FROM students WHERE id = ?`, [studentId])
    //    if(!data){
    //     return res.status(500).send({
    //         success:false,
    //         message:'errror'
    //     })
    //    }

        res.status(200).send({
            success:true,
            message:'deleted succesfully',
            // data:data[0],
           
        })
    }catch(error){
        console.log(error)
        res.status(500).send({
            success:false,
            message:'error to delete the student',
            error
        })
    }
};

module.exports = { getStudents, getStudentByID, createStudent, updateStudent, deleteStudent};