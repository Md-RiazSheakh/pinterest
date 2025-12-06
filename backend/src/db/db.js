const mongoose = require("mongoose")

async function connectDB(req,res) {
    await mongoose.connect("mongodb://localhost:27017/printerest")
    .then(()=>{
        console.log("mongodb connected")
    })
    .catch((err)=>{
        console.log("mongodb disconnected")
    })
}

module.exports = connectDB;