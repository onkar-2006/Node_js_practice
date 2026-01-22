const mongoose = require("mongoose");


mongoose.connect("mongodb://127.0.0.1:27017/user")
    .then(() => console.log("Connected to MongoDB successfully"))
    .catch(err => console.error("Could not connect to MongoDB:", err));

const RegistrationSchema = new mongoose.Schema({
    fullname: {
        type: String, 
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true 
    },
    password: {
        type: String,
        required: true

}
}, { timestamps: true });


module.exports = {RegistrationSchema}