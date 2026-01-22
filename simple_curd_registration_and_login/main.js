const {RegistrationSchema} = require("./reg_and_log_model.js")
const express = require("express")
const path = require("path")
const mongoose = require("mongoose")
const PORT = 8000
const http = require("http")


//connected to mongoDB
mongoose.connect("mongodb://127.0.0.1:27017/user")
    .then(() => console.log("Connected to MongoDB"))
    .catch(err => console.error("Database connection error:", err));


//creating the express app
app = express()

//adding the middleware for communication with the data

app.use(express.json())
app.use(express.urlencoded({extended:false}))

const User = mongoose.model("Registration", RegistrationSchema);

//registration method
app.post("/registration" ,async (req,res) => {
    try{

        const {fullname , email , password} = req.body
        const NewUser = new User({fullname , email, password})
        await NewUser.save()

        res.status(201).json({message:"New user registared sucessfully"})

    }catch(err){
        if(err.code == 11000){
            return res.status(400).json({message:"Email already Exist"})
        }
        return res.status(500).json({error:err.message})
    }
})

app.post("/login" , async(req, res) => {
    try{
        const {email , password} = req.body;
        
        const  user = await User.findOne({email})
        if(!user || user.password !== password){
            return res.status(401).json({error:"invalid username and password"})

        }
        res.status(200).json({message:"Login Sucessfully" , user:{fullname:user.fullname , email:user.email}});
    }catch(err){
        res.status(404).json({error:"Internal server error"})
    }
})

app.listen(PORT ,() => console.log("running on the port 8000"))