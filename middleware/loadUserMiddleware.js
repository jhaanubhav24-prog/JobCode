import User from "../Models/userModel.js";


const loadUserMiddleware = async (req, res, next) => {

    const id = req.userId;

    try {
        if (!id) {
            return res.status(401).json({
                msg: "Please Login again..."
            })
        }

        const existingUser = await User.findById(id);

        // Checking user exist or not
        if (!existingUser) {
            return res.status(404).json({
                msg: "User not found....."
            });
        }
        // existingUser.updatedAt = "HEllo ji"; // error milta hai
        // In loadUserMiddleware User validation failed: updatedAt: Cast to date failed for value "HEllo ji" (type string) at path "updatedAt" for model "User"


        //  createdAt: 2026-11-27T14:34:21.969Z
        // updatedAt: 2026-11-27T19:32:07.228Z "pahle"
        // existingUser.updatedAt = "2025-11-27T19:32:07.228Z";
        // existingUser.createdAt = "2028-11-27T10:32:07.228Z";
        // await existingUser.save();
        //   createdAt: 2026-11-27T14:34:21.969Z,
        //   updatedAt: 2026-11-27T19:36:18.267Z,
        //Agar bas user ka data update karna hai, .save() karo aur Mongoose updatedAt khud update karega.
        /*
            const user = await User.findById(userId);

            if (!user) {
                throw new Error("User not found");
            }

            const replacement = user.toObject();
            replacement.createdAt = new Date("2025-11-27T19:32:07.228Z");
            replacement.updatedAt = new Date();

            await User.findOneAndReplace(
                { _id: user._id },
                replacement,
                { timestamps: false }
            );
        */


        req.user = existingUser;

        console.log("Existing user", req.user);
        next();
    }
    catch (err) {
        console.log("In loadUserMiddleware", err.message);
        res.status(500).json({
            msg: "Internal Server Error"
        })
    }

}

export default loadUserMiddleware;