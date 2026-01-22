const mongoose = require("mongoose");
const crypto = require("crypto"); // Built-in Node.js module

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
    salt: {
        type: String, 
    },
    password: {
        type: String,
        required: true
    }
}, { timestamps: true });
RegistrationSchema.pre("save", async function () { 
    const user = this;
    
    if (!user.isModified("password")) return; 
    const salt = crypto.randomBytes(16).toString("hex");

    const hashedPassword = crypto.createHmac("sha256", salt)
        .update(user.password)
        .digest("hex");

    this.salt = salt;
    this.password = hashedPassword;
    

});

module.exports = { RegistrationSchema };

