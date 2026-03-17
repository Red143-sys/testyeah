const express = require('express');
const colors = require('colors');
const morgan = require('morgan');
const dotenv = require("dotenv");
const myPool = require("./cinfig/db");

//configure dotenv
dotenv.config();

//rest object
const app = express()

//middleware
app.use(express.json());
app.use(morgan("dev"));

//routes
app.use("/api/v1/student", require("./routes/studentRoutes"));

app.get('/test', (req, res) =>{
    res.status(200).send('<h1>Welcome</h1>')
})

//port
const Port = process.env.PORT || 8000;

//conditional type
myPool
.query('SELECT 1')
.then(() => {
    //my sql
    console.log("MySQL DB Content".bgCyan.white)
    //lisen
app.listen(Port, () => {
    console.log(`Server Running in port ${process.env.PORT}`.bgMagenta.white);
});
}).catch((error) => {
    console.log(error);
});
