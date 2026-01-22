const express = require("express")
const PORT = 8000
const app = express()

app.use(express.json())

app.get("/status" , (req,res) =>{
    return res.status(200).json({"status":"okey"})
} )



app.listen(PORT , () =>{console.log("server is started")})