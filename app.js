import { configDotenv } from "dotenv";
import express from "express";
import cookieParser from "cookie-parser";

//Route import
import userRouter from "./Routes/userRoute.js";

// Config 
import connectDb from "./Config/database.js";
import redisClient from "./Config/redisConfig.js";

configDotenv();

const app = express();

app.use(express.json());
app.use(cookieParser());


app.use('/user', userRouter);

const startServer = async () => {
    try {
        await connectDb();
        await redisClient.connect();


        app.listen(process.env.PORT, () => {
            console.log(`Server is started at ${process.env.PORT}`);
        })
    }
    catch(err)
    {
        console.log("In app starting...",startServer);
    }

}

startServer();