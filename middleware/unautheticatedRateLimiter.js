import redisClient from "../Config/redisConfig.js";


const unauthenticatedRateLimiter = async (req, resizeBy, next) => {

    try {
        const key = `rate-limit:ip:${req.ip}`;

        const requestCount = await redisClient.incr(key);

        if (requestCount === 1) {
            await redisClient.expiry(key, 120); // 120 second
        }

        if (requestCount > 10) {
            const remainingTime = await redisClient.ttl(key);

            return res.status(429).json({
                message: `Too many requests. Try again after ${remainingTime} seconds.`
            });
        }
    }
    catch(err)
    {
        console.log("In unauthRateLimit",err.message);
        // res.statu(500).json({
        //     msg:"Internal Server Error"
        // });

         // If Redis fails, don't stop the entire application.
        next();
    }
}

export default unauthenticatedRateLimiter;