import express from "express";

import { userRegister,login,logout,adminRegister } from "../controllers/userController.js";

//middlewares
import unauthenticatedRateLimiter from "../middleware/unautheticatedRateLimiter.js";
import authMiddleware from "../middleware/authMiddleware.js";
import loadUserMiddleware from "../middleware/loadUserMiddleware.js";
import isAdminMiddleware from "../middleware/isAdminMiddleware.js";

const userRouter = express.Router();

// Unauthenticated Routes
userRouter.post('/register',unauthenticatedRateLimiter,userRegister);
userRouter.post('/login',unauthenticatedRateLimiter,login);

//Authenticated Routes
userRouter.post('/logout',authMiddleware,loadUserMiddleware,logout);
userRouter.post('/admin/register',authMiddleware,loadUserMiddleware,isAdminMiddleware,adminRegister);
// userRouter.post('/deleteProfile');
// userRouter.get('/check',authMiddleware,loadUserMiddleware,(req,res)=>{
//     res.send("Working");
// })

export default userRouter;