const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const { RegistrationSchema } = require('./registration');
const express = require("express");
const mongoose = require("mongoose")
const PORT = 8000
const cookieParser = require("cookie-parser"); 

mongoose.connect("mongodb://127.0.0.1:27017/user")
    .then(() => console.log("Connected to MongoDB"))
    .catch(err => console.error("Database connection error:", err));



app = express()
app.use(cookieParser()); 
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

const checkAuth = (req, res, next) => {
    const token = req.cookies.token;

    if (!token) {
        return res.status(401).json({ message: "Please log in first" });
    }

    try {
        const decoded = jwt.verify(token, "YOUR_SECRET_KEY");
        req.user = decoded;
        next();
    } catch (err) {
        return res.clearCookie("token").status(403).json({ message: "Invalid session" });
    }
};

app.get("/user/profile", checkAuth, (req, res) => {
    res.json({ message: "This is a private profile", user: req.user });
});


app.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });

        if (!user) return res.status(401).json({ error: "Invalid Email" });

        const loginHash = crypto.createHmac("sha256", user.salt)
            .update(password)
            .digest("hex");

        if (loginHash !== user.password) {
            return res.status(401).json({ error: "Invalid Password" });
        }

        const token = jwt.sign(
            { id: user._id, email: user.email }, 
            "YOUR_SECRET_KEY"
        );

        return res.cookie("token", token, {
            httpOnly: true,     
            secure: false,    
            maxAge: 24 * 60 * 60 * 1000 
        }).status(200).json({ message: "Login Successful" });

    } catch (err) {
        res.status(500).json({ error: "Internal server error" });
    }
});

app.listen(PORT ,() =>{console.log("running on the port  8000")} )

