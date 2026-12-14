import express from 'express';
import { changeMyPassword, getAdmins, getMyProfile, login, logout, register, updateMyProfile } from '../controller/user.controller.js';
import { isAuthenticated } from '../middleware/authUser.js';

const router=express.Router();

router.post("/register", register);
router.post("/login",login);
router.get("/logout",isAuthenticated,logout);
router.get("/my-profile", isAuthenticated, getMyProfile);
router.put("/my-profile", isAuthenticated, updateMyProfile);
router.put("/change-password", isAuthenticated, changeMyPassword);
router.get("/admins",getAdmins);


export default router;
