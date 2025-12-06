const userModel = require("../models/user.model");
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken");
const Post = require("../models/post.model");

const cloudinary = require("cloudinary").v2;

cloudinary.config({ 
  cloud_name: process.env.CLOUD_NAME, 
  api_key: process.env.CLOUD_API_KEY, 
  api_secret: process.env.CLOUD_API_SECRET
});

async function register(req,res) {
    const {userName, email, fullName,password} = req.body;

    const isAlreadyEmail = await userModel.findOne({email})
    if (isAlreadyEmail) {
        return res.status(400).json({
            msg:"user already exists"
        })
    }

    const hashPassword = await bcrypt.hash(password,10)

    const user = await userModel.create({
        userName,fullName,email,password:hashPassword
    })

    const token = jwt.sign({
        _id: user._id
    },process.env.JWT_SECRET)

    res.cookie("token",token)
    return res.status(200).json({
        msg:"user created",
        user:{
            _id:user._id,
            email:user.email,
            fullName:user.fullName,
            userName:user.userName
        }
    })
}

async function login(req,res) {
    const {email,password} = req.body;

    const user = await userModel.findOne({email})
    if (!user) {
        return res.status(400).json({
            msg: "user not exists"
        })
    }

    const comparePassword = await bcrypt.compare(password,user.password)
    if (!comparePassword) {
        return res.status(400).json({
            msg: "email and password Incorrect"
        })
    }

    const token = jwt.sign({
        _id: user._id
    },process.env.JWT_SECRET)

    res.cookie("token",token)
    res.cookie("fullName",user.fullName)
    res.cookie("userName",user.userName)
    return res.status(200).json({
        msg:"user login",
        user:{
            _id:user._id,
            email:user.email,
            fullName:user.fullName,
            userName:user.userName,
            posts:user.posts
        }
    })
}

async function logout(req,res) {
    res.clearCookie("token")
    return res.status(200).json({
        msg:"user logout"
    })
}

async function postImage(req,res) {
    try{
        const userName = req.user.userName
        const user = await userModel.findOne({userName: userName})
        // console.log(user)

        const result = await cloudinary.uploader.upload(req.files.image.tempFilePath,{
            resource_type:"image"
        })

        const profile = await Post.create({
            postText: req.body.postText,
            image: result.url,
            user: user._id
        })

        user.posts.push(profile._id)
        await user.save()

        res.status(200).json({
            msg:"post image successfull",
            profile:profile
        })
    } 
    catch (error) {
     return res.status(400).json({
        msg: "error by post image",
        error:error
     })   
    }
}

async function getPostImage(req,res) {
    const userName = req.user.userName
    const user = await userModel.findOne({userName:userName}).populate("posts")
    res.status(200).json({
        "msg":"user and post find",
        user:user
    })
}

async function deletePost(req,res) {
    try {
        const postId = req.query.id
        const image = req.query.image || ""

        // remove the post document
        const result = await Post.deleteOne({ _id: postId })

        // pull the post id out of the logged-in user's posts array
        if (req.user && req.user._id) {
            await userModel.findByIdAndUpdate(req.user._id, { $pull: { posts: postId } })
        }

        // delete image from Cloudinary if image url provided
        if (image) {
            try {
                const imageArray = image.split('/')
                const imageU = imageArray[imageArray.length - 1]
                const imageRes = imageU.split('.')[0]
                await cloudinary.uploader.destroy(imageRes)
            } catch (err) {
                console.error('Cloudinary destroy failed', err)
            }
        }

        return res.status(200).json({ deleted: result })
    } catch (err) {
        return res.status(500).json({ error: err })
    }
}

async function userlogo(req,res) {
    const user = req.user;
    console.log(user)

    const result = await cloudinary.uploader.upload(req.files.image.tempFilePath,{
        resource_type:"image"
    })
    console.log(result)
    /*await userModel.findByIdAndUpdate(user._id,{dp:result})*/

}

module.exports = {register,login,logout,postImage,getPostImage,deletePost,userlogo}