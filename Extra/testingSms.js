import { sendOtpEmail } from "../utils/sendMail.js";
import crypto from "crypto";



const otp = crypto.randomInt(100000, 999999).toString();

// Abhi Redis nahi lagaya to bas console mein dekh le
console.log("OTP:", otp);

await sendOtpEmail("", otp);

// return res.status(201).json({
//     msg: "Registered! Check your email for OTP.",
//     email
// });