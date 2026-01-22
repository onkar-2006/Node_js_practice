const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const { RegistrationSchema } = require('./registration_schema');
const express = require("express");
const mongoose = require("mongoose")
const PORT = 8000


mongoose.connect("mongodb://127.0.0.1:27017/user")
    .then(() => console.log("Connected to MongoDB"))
    .catch(err => console.error("Database connection error:", err));



app = express()

app.use(express.json())
app.use(express.urlencoded({extended:false}))


const User  = mongoose.model("model" , RegistrationSchema)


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


//login
app.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;
        
        // 1. Find the user
        const user = await User.findOne({ email });
        if (!user) return res.status(401).json({ error: "Invalid Email" });

        // 2. Hash the provided password using the user's stored salt
        const loginHash = crypto.createHmac("sha256", user.salt)
            .update(password)
            .digest("hex");

        // 3. Compare the hashes
        if (loginHash !== user.password) {
            return res.status(401).json({ error: "Invalid Password" });
        }

        // 4. Create a Token
        const token = jwt.sign(
            { id: user._id, email: user.email }, 
            "YOUR_SECRET_KEY", 
            { expiresIn: "1d" }
        );

        // 5. Send success response
        res.status(200).json({ 
            message: "Login Successful", 
            token: token 
        });

    } catch (err) {
        res.status(500).json({ error: "Internal server error" });
    }
});

app.listen(PORT ,() =>{console.log("running on the port  8000")} )

