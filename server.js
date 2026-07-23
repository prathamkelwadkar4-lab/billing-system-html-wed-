const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "billing_system"
});

db.connect((err)=>{
    if(err){
        console.log(err);
        return;
    }
    console.log("MySQL Connected");
});

app.post("/addCustomer",(req,res)=>{

    const {name,mobile,email,address}=req.body;

    const sql="INSERT INTO customers(name,mobile,email,address) VALUES(?,?,?,?)";

    db.query(sql,[name,mobile,email,address],(err,result)=>{

        if(err){
            return res.status(500).json({message:err.message});
        }

        res.json({message:"Customer Added Successfully"});

    });

});

app.listen(3000,()=>{
    console.log("Server Running");
});