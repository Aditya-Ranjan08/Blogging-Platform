import { User } from "../models/user.model.js";
import { v2 as cloudinary } from 'cloudinary';
import bcrypt from "bcryptjs";
import createTokenAndSaveCookies from "../jwt/AuthToken.js"

export const register =async(req,res)=>{
    console.log("BODY:", req.body);
console.log("FILES:", req.files);

    try {
        if(!req.files || Object.keys(req.files).length===0){
      return res.status(400).json({ message: "User photo is required" });  
    }
    const {photo}=req.files;
    const allowedFormats =["image/jpeg","image/png","image/webp"];
    if(!allowedFormats.includes(photo.mimetype)){
        return res.status(400).json({ message: "Invalid photo format. Only jpg and png are allowed" });
    }
   

    const {email, name, password, phone, education, role}=req.body;
    if (!email || !name || !password || !phone || !education || !role || !photo) {
      return res.status(400).json({ message: "Please fill required field" });
    }
    const user=await User.findOne({email})
    if(user){
        return res.status(400).json({ message: "User already exists with this email" });
    }
    const cloudinaryResponse=await cloudinary.uploader.upload(
        photo.tempFilePath
    )
    if(!cloudinaryResponse || cloudinaryResponse.error){
        console.log(cloudinaryResponse.error)
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({email, name, password:hashedPassword, phone, education, role, photo:{
        public_id:cloudinaryResponse.public_id,
        url:cloudinaryResponse.url,

    } });

     await newUser.save();
    if(newUser){
     const token = await createTokenAndSaveCookies(newUser._id, res);
     console.log("Singup:", token);
        res.status(201).json({message:"User registered successfully",  newUser,token:token });
    }
    } catch (error) {
        console.log(error)
        return res.status(500).json({error: "Internal server error"});
    }
};

export const login = async (req, res) =>{
    const {email, password,role}=req.body || {};
    try {
    if(!email || !password || !role) {
      return res.status(400).json({message:"Please fill required field"});  
    }
    const user = await User.findOne({email}).select("+password");
    if(!user || !user.password){
        return res.status(401).json({message:"Invalid email and password"});
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if(!isMatch){
        return res.status(401).json({message:"Invalid email and password"}); 
    }
    if(user.role!==role){
        return res.status(400).json({message:`Given role ${role} not found`}); 
    }
    const token = await createTokenAndSaveCookies(user._id, res);
    res.status(200).json({message:"User logged in successfully",user:{
        _id:user._id,
        name:user.name,
        email:user.email,
        phone:user.phone,
        education:user.education,
        role:user.role,
        photo:user.photo,
    },token: token,
 });
 }catch (error) {
        console.error("Login failed:", error);
        return res.status(500).json({error:"Internal Sever error"}); 
    }
};

export const logout = (req,res)=>{
    try {
        res.clearCookie("jwt");
    res.status(200).json({message:"User logged out successfully"});
    } catch (error) {
        console.log(error)
        return res.status(500).json({error:"Internal Server Error"});
    }
};

export const getMyProfile = async(req,res)=>{
    const user = await req.user;
    res.status(200).json({user});
};

export const getAdmins = async(req,res)=>{
    const admin = await User.find({role:"admin"});
    res.status(200).json(admin);
};
