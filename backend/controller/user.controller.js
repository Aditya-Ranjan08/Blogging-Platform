import { User } from "../models/user.model.js";
import { v2 as cloudinary } from 'cloudinary';
import bcrypt from "bcryptjs";
import validator from "validator";
import createTokenAndSaveCookies from "../jwt/AuthToken.js"

const publicUser = (user) => ({
    _id: user._id,
    name: user.name,
    email: user.email,
    phone: user.phone,
    education: user.education,
    role: user.role,
    photo: user.photo,
    createdAt: user.createdAt,
});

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
    res.status(200).json({user: publicUser(req.user)});
};

export const updateMyProfile = async (req, res) => {
    try {
        const name = req.body?.name?.trim();
        const email = req.body?.email?.trim().toLowerCase();
        const phone = req.body?.phone?.trim();
        const education = req.body?.education?.trim();

        if (!name || !email || !phone || !education) {
            return res.status(400).json({ message: "Please complete all profile fields" });
        }
        if (!validator.isEmail(email)) {
            return res.status(400).json({ message: "Please enter a valid email address" });
        }

        const duplicate = await User.findOne({
            _id: { $ne: req.user._id },
            $or: [{ email }, { phone }],
        });
        if (duplicate) {
            return res.status(409).json({ message: duplicate.email === email ? "That email is already in use" : "That phone number is already in use" });
        }

        const photo = req.files?.photo;
        if (photo) {
            const allowedFormats = ["image/jpeg", "image/png", "image/webp"];
            if (!allowedFormats.includes(photo.mimetype)) {
                return res.status(400).json({ message: "Profile photo must be JPG, PNG or WebP" });
            }
            const uploadedPhoto = await cloudinary.uploader.upload(photo.tempFilePath);
            req.user.photo = {
                public_id: uploadedPhoto.public_id,
                url: uploadedPhoto.secure_url || uploadedPhoto.url,
            };
        }

        req.user.name = name;
        req.user.email = email;
        req.user.phone = phone;
        req.user.education = education;
        await req.user.save();

        return res.status(200).json({ message: "Profile updated successfully", user: publicUser(req.user) });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({ message: "Email or phone number is already in use" });
        }
        console.error("Profile update failed:", error);
        return res.status(500).json({ message: "Could not update your profile" });
    }
};

export const changeMyPassword = async (req, res) => {
    try {
        const { currentPassword, newPassword } = req.body || {};
        if (!currentPassword || !newPassword) {
            return res.status(400).json({ message: "Enter your current and new password" });
        }
        if (newPassword.length < 8) {
            return res.status(400).json({ message: "New password must be at least 8 characters" });
        }

        const user = await User.findById(req.user._id).select("+password");
        const currentPasswordMatches = await bcrypt.compare(currentPassword, user.password);
        if (!currentPasswordMatches) {
            return res.status(400).json({ message: "Current password is incorrect" });
        }

        user.password = await bcrypt.hash(newPassword, 10);
        await user.save();
        return res.status(200).json({ message: "Password changed successfully" });
    } catch (error) {
        console.error("Password change failed:", error);
        return res.status(500).json({ message: "Could not change your password" });
    }
};

export const getAdmins = async(req,res)=>{
    const admin = await User.find({role:"admin"});
    res.status(200).json(admin);
};
