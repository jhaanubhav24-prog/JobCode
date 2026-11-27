import nodemailer from "nodemailer";
import { configDotenv } from "dotenv";

configDotenv();


// const link = "https://www.youtube.com";
const link = "https://youtube.com/shorts/Xg0Mc9mzBkc?si=7KPwqWKB8kybCubE";
const html = `

    <!DOCTYPE html>
    <html>
    <body style="margin:0; padding:0; background:#f4f4f7; font-family:Arial, Helvetica, sans-serif;">
        <table width="100%" cellpadding="0" cellspacing="0" style="background:#f4f4f7; padding:30px 0;">
            <tr>
                <td align="center">
                    <table width="520" cellpadding="0" cellspacing="0"
                           style="background:#ffffff; border-radius:12px; overflow:hidden;">

                        <!-- Header -->
                        <tr>
                            <td align="center" style="background:#1f2937; padding:28px;">
                                <h1 style="margin:0; color:#fbbf24; font-size:26px;">
                                    &lt;/&gt; LeetCode Clone
                                </h1>
                            </td>
                        </tr>

                        <!-- Body -->
                        <tr>
                            <td style="padding:32px 36px;">
                                <h2 style="margin:0 0 12px; color:#111827;">
                                    Welcome, Vizual Singh🎉
                                </h2>
                                <p style="color:#4b5563; font-size:15px; line-height:1.6; margin:0 0 20px;">
                                    Hume khushi hai ki tu hamare saath juda. Yahan tu coding
                                    problems solve kar sakta hai, apni skills badha sakta hai
                                    aur interview ki taiyari kar sakta hai.
                                </p>
                                <p style="color:#4b5563; font-size:15px; line-height:1.6; margin:0 0 28px;">
                                    Shuru karne ke liye neeche button dabake apna email verify kar le.
                                </p>

                                <!-- Button -->
                                <table cellpadding="0" cellspacing="0" align="center">
                                    <tr>
                                        <td align="center" style="background:#f59e0b; border-radius:8px;">
                                            <a href="${link}"
                                               style="display:inline-block; padding:14px 32px; color:#ffffff;
                                                      text-decoration:none; font-weight:bold; font-size:16px;">
                                                Verify Email
                                            </a>
                                        </td>
                                    </tr>
                                </table>

                                <p style="color:#9ca3af; font-size:13px; margin:28px 0 0; text-align:center;">
                                    Button kaam na kare to ye link browser mein paste kar:<br>
                                    <a href="${link}" style="color:#f59e0b; word-break:break-all;">${link}</a>
                                </p>
                            </td>
                        </tr>

                        <!-- Footer -->
                        <tr>
                            <td align="center" style="background:#f9fafb; padding:18px; color:#9ca3af; font-size:12px;">
                                Agar tune register nahi kiya, to is mail ko ignore kar de.<br>
                                &copy; 2026 LeetCode Clone
                            </td>
                        </tr>

                    </table>
                </td>
            </tr>
        </table>
    </body>
    </html>`;



export const sendOtpEmail = async (email, otp = 1234) => {
    const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS
        }
    });

    await transporter.sendMail({
        from: `"LeetCode Clone" ${process.env.DEMO_EMAIL_USER}`,
        to: "vishalkumarmth091@gmail.com",
        subject: "Email Verification OTP",
        text: `Tera OTP hai: ${otp}. Ye 5 minute mein expire ho jayega.`,
        html: html
    });
};

// console.log("USER:", process.env.EMAIL_USER);
// console.log("PASS length:", process.env.EMAIL_PASS?.length);
sendOtpEmail("A");
