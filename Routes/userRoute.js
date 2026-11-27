import express from "express";

import { userRegister,login } from "../controllers/userController.js";

const userRouter = express.Router();


userRouter.post('/register',userRegister);
userRouter.post('/login',login);
// userRouter.post('/logout');
// userRouter.post('/deleteProfile');

export default userRouter;