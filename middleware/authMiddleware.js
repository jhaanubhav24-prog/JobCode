import jwt from "jsonwebtoken";

// config
import redisClient from "../Config/redisConfig.js";

const authMiddleware = async (req, res, next) => {

    const { Token } = req.cookies;

    // 1. Token check....
    if (!Token) {
        return res.status(401).json({
            "msg": "Please login first"
        })
    }

    try {

        // 2. Verify token is correct or not// 
        const payload = jwt.verify(Token, process.env.JWT_KEY);

        
        // 3. kya yeh block hai means koi user logut kar diya to...
        const blockedToken = await redisClient.get(`token:invalid:${Token}`);

        if (blockedToken) {
            return res.status(401).json({
                message: "Please login again"
            });
        }

        req.userId = payload.id;
        req.tokenPayload = payload;
        req.token = Token;

        next();

    }
    catch (err) {
        if (err.name === "JsonWebTokenError") {
            // Agar token change hua hai ya galat format mein hai
            console.log("Error: Token ke saath chhedkhani hui hai! (" + err.message + ")");
        }
        else if (err.name === 'TokenExpiredError') {
            // Agar token expire ho gaya hai
            console.log("Error: Token expire ho chuka hai!");
        }
        console.log("Error ",err.message);
        res.status(500).json({
            msg: "Internal Server Error please relogin again...."
        });

    }
}

export default authMiddleware;