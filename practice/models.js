const mongoose = require("mongoose")
const express = require("express")
const  path = require("path")

//making the connection with mongodb

mongoose.connect("mongodb://127.0.0.1:27017/my_youtube_app")
                .then(() => {console.log("connection is done")})
                .catch(err => {console.log(err)})

//creation of the app
app = express()

//creation of the middleware for the server 
app.use(express.json())
app.use(express.urlencoded({extended:false}))

//creation of the schema for the mongoDB Database
const UserSchema =  new mongoose.Schema(
    {
        fullName:{
            type:String,
            required:true
        },
        Email:{
            type:String,
            required:true,
            unique:true
        },
        password:{
            type:String,
            required:true,
        }
    }
)

//creation of the user model
const User = mongoose.model("user" ,UserSchema)


//   ---->  create the method CURD  <----

//geting all the user
app.get("/allusers" , async (req,res) =>{
    const allUser = await User.find({})
    return res.json(allUser)
})


//getting user by ID
app.get("/user_by_id:id" , async (req, res) =>{
    const user = await User.findById(req.params.id)
    if(!user) return res.status(404).json(err => {msg:"user not found"})
    return res.status(200).json(user)
})

//creating the post request 
app.post("/posts" , async (req, res) => {
    const body =  req.body
    if(!body.fullName || !body.Email || body.password){
        return res.status(401).json(error =>{msg:"all field are required"})
    }

    try{
    const result = await User.create({
        fullName:body.fullName,
        Email:body.Email,
        password:body.password

    });
    return res.status(201).json({msg:"Sucess", id:result._id})

    }
    catch{
        res.status(500).json({msg:"internal server error"})
    }
})

//updating the user
app.patch("/update" , async (req, res) =>{
    const Updated_user = await User.findByIdAndUpdate(req.params.id, req.body, {new:true})
    return res.status(200).json({msg:"sucess" , Updated_user})
})

//deleting the user

app.delete("delete" ,async (req, res) => {
    const deleted_user = await User.findByIdAndDelete(req.params.id )
    return res.status(200).json({msg:"status" , deleted_user})
})


