export const verifyEmail = async (req, res) => {
    try {
        const { token } = req.query;   // link se aata hai, body se nahi

        if (!token) {
            return res.status(400).json({ msg: "Token missing" });
        }

        const email = await redisClient.get(`verify:${token}`);

        if (!email) {
            return res.status(400).json({ msg: "Link expired or invalid" });
        }

        await User.updateOne({ email }, { isVerified: true });
        await redisClient.del(`verify:${token}`);

        return res.status(200).json({ msg: "Email verified successfully" });
    } catch (err) {
        console.log("Error in verifyEmail ==> ", err);
        res.status(500).json({ msg: "Internal Server Error" });
    }
};