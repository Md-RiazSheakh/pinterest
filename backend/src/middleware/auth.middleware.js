const jwt = require("jsonwebtoken")
const userModel = require("../models/user.model")

async function isLogin(req,res,next) {
    try{
    const token = req.cookies.token
    if (!token) {
        return res.status(400).json({
            msg:"pleasa login first here"
        })
    }
    const decode = jwt.verify(token,process.env.JWT_SECRET)
    const user= await userModel.findById(decode._id)
    req.user = user
    next()
    }catch(err){
        return res.status(400).json({
            msg:"middleware error",
            err:err
        })
    }
}

module.exports = {isLogin}