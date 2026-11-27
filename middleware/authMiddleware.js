import jwt from "jsonwebtoken";

// config
import redisClient from "../Config/redisConfig.js";

const authMiddleware = async (req, res, next) => {

    const authorization = req.get("authorization");
    let token;

    /// hume to token se matlab hai auth header se aayi ya fir cookie se set kar denge
    if (authorization) {
        const bearerMatch = authorization.match(/^Bearer\s+(.+)$/i);

        if (!bearerMatch || !bearerMatch[1].trim()) {
            return res.status(401).json({
                msg: "Invalid authorization header"
            });
        }

        token = bearerMatch[1].trim();
    } else {
        token = req.cookies?.Token;
    }

    // 1. Token check....
    if (!token) {
        return res.status(401).json({
            "msg": "Please login first"
        })
    }

    try {

        // 2. Verify token is correct or not// 
        const payload = jwt.verify(token, process.env.JWT_KEY);
        console.log("PAYLOAD",payload);
        
        // 3. kya yeh block hai means koi user logut kar diya to...
        const blockedToken = await redisClient.get(`token:invalid:${token}`);

        if (blockedToken) {
            return res.status(401).json({
                message: "Please login again"
            });
        }

        req.userId = payload.id;
        req.tokenPayload = payload;
        req.token = token;

        next();

    }
    catch (err) {
        if (["JsonWebTokenError", "TokenExpiredError", "NotBeforeError"].includes(err.name)) {
            return res.status(401).json({
                msg: "Invalid or expired token. Please login again."
            });
        }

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