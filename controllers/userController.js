import bcrypt from "bcrypt";

// token
import createToken from "../utils/tokenGenerateFun.js";

// model
import User from "../Models/userModel.js";

// validators
import { userValidator } from "../validators/userRegisterValidator.js";
import { userLoginValidator } from "../validators/userLoginValidation.js";

// config
import redisClient from "../Config/redisConfig.js";

const cookieOptions = {
    httpOnly: true,
    maxAge: 10 * 60 * 1000,
    secure: false
};

export const userRegister = async (req, res) => {

    try {
        // 1. Validate request body
        if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
            return res.status(400).json({
                success: false,
                msg: "Please enter firstName, lastName , email and Password"
            });
        }

        // const { firstName, lastName, email, password, role, age } = req.body;

        // if (!firstName || !lastName || !email || !password) {
        //     return res.status(401).json({
        //         msg: "Please enter firstName, lastName , email and Password"
        //     });
        // }

        // 2. Zod Validation
        const result = userValidator.safeParse(req.body);

        if (!(result.success)) {
            return res.status(400).json({
                success: false,
                errors: result.error.issues[0].message
            })
        }

        const { firstName, lastName, email, password, age } = result.data;

        // 3. Existing User
        const checkExistingUser = await User.findOne({ email });

        if (checkExistingUser) {
            return res.status(400).json({
                success: false,
                msg: "Unable to register with the provided details. Please try again."
            });
        }

        // 4. Hash Password
        const hashedPassword = await bcrypt.hash(password, 10);

        // 5. Create user
        const newUser = await User.create({
            firstName,
            lastName,
            email,
            password: hashedPassword,
            age,
            role: "user"
        });
        // har baar role mein user hi daalunga.... admin aise kisi ko nahi banne dena hai.....
        // 6. Generate JWT
        const token = createToken(newUser._id, email, firstName, newUser.role);


        // 7. Set cookie
        res.cookie('Token', token, cookieOptions);

        res.status(201).json({
            success: true,
            id: newUser._id,
            email: newUser.email,
            firstName,
            lastName,
            role: newUser.role
        });

    }
    catch (err) {
        console.log("Error in userRegister catch ==> ", err);
        res.status(500).json({
            msg: "Internal Server Error"
        });
    }

}

export const login = async (req, res) => {
    try {
        // 1. Validate request body
        if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
            return res.status(400).json({
                success: false,
                msg: "Please enter firstName, lastName , email and Password"
            });
        }

        //2. Zod Validation
        const result = userLoginValidator.safeParse(req.body);

        if (!result.success) {
            return res.status(400).json({
                success: false,
                errors: result.error.issues[0].message
            })

        }

        const { email, password } = req.body;

        const existingUser = await User.findOne({ email });

        // agar jaise email pe code aake verify karna hota to yaha email dekhte ek property add karte isVerified :false rahta to return kar dete password check karne se pahle...

        //3. Checking User  Existing 
        if (!existingUser) {
            // {}
            return res.status(404).json({
                success: false,
                msg: "Username or Password is invalid"
            })
        }

        const userHashedPassowrd = existingUser.password;

        // 4. COmpariong password
        const isMatch = await bcrypt.compare(password, userHashedPassowrd);

        if (!isMatch) {
            return res.status(404).json({
                success: false,
                msg: "Username or Password is invalid"
            });
        }


        // 5. Creating JWT TOKEN
        const token = createToken(existingUser._id, email, existingUser.firstName, existingUser.role);
        res.cookie('Token', token, cookieOptions);

        // 6. Sending response
        return res.status(200).json({
            success: true,
            id: existingUser._id,
            firstName: existingUser.firstName,
            lastName: existingUser.lastName,
            age: existingUser.age,
            email: existingUser.email
        })


    }
    catch (err) {
        console.log("Error in userLogin catch ==> ", err);
        res.status(500).json({
            msg: "Internal Server Error"
        });
    }
}

// LOGOUT
export const logout = async (req, res) => {

    // 1. Clear cookies
    res.clearCookie('Token', cookieOptions);
    try {
        // 2. Set in redis in memory
        await redisClient.set(`token:invalid:${req.token}`, "invalid");
        await redisClient.expireAt(`token:invalid:${req.token}`, req.tokenPayload.exp)
        console.log("Set in redis successfully");
        res.status(200).json({
            success: true,
            msg: "User logout successfully"
        });

    }
    catch (err) {
        console.log("Error in logout controller", err.message);
        return res.status(500).json({
            msg: "Internal server error"
        });
    }


}



// DELETE



// Admin ke liye...
export const adminRegister = async (req, res) => {
    try {

        // 1. Validate request body
        if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
            return res.status(400).json({
                success: false,
                msg: "Please enter firstName, lastName , email and Password"
            });
        }

        // 2. Zod Validation
        const result = userValidator.safeParse(req.body);

        if (!(result.success)) {
            return res.status(400).json({
                success: false,
                errors: result.error.issues[0].message
            })
        }

        const { firstName, lastName, email, password, age } = result.data;

        // 3. Existing User
        const checkExistingUser = await User.findOne({ email });

        if (checkExistingUser) {
            // if we want existing user will be promoted to admin... then we will do this
            checkExistingUser.role = 'admin';
            await checkExistingUser.save();
            return res.status(201).json({
                success: true,
                msg: `User have email ${email} have upgrad to admin.....`
            });
        }

        // 4. Hash Password
        const hashedPassword = await bcrypt.hash(password, 10);

        // 5. Create user
        const newUser = await User.create({
            firstName,
            lastName,
            email,
            password: hashedPassword,
            age,
            role: "admin"
        });
       

        // jaruir nahi hai ki JWT BANAU.....
        // // 6. Generate JWT
        // const token = createToken(newUser._id, email, firstName, newUser.role);
        // // 7. Set cookie
        // res.cookie('Token', token, cookieOptions);
 

        res.status(201).json({
            success: true,
            msg:"Admin created successfully",
            id: newUser._id,
            email: newUser.email,
            firstName,
            lastName,
            role: newUser.role
        });


    }
    catch (err) {
        console.log("Error in adminRegister Controller", err.message);
        res.status(500).json({
            msg: "Internal Server error"
        })
    }
}