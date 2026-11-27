export const sendVerificationEmail = async (email, firstName, token) => {
    const link = `${process.env.BASE_URL}/user/verification?token=${token}`;

    const info = await transporter.sendMail({
        from: '"LeetCode Clone" <noreply@leetcodeclone.com>',
        to: email,
        subject: "Verify your email",
        text: `Email verify karne ke liye ye link kholo: ${link}`,   // fallback
        html: `
            <div style="font-family: Arial, sans-serif; max-width: 480px; margin: auto;">
                <h2>Welcome, ${firstName}!</h2>
                <p>Apna email verify karne ke liye neeche button dabao.</p>
                <a href="${link}"
                   style="display:inline-block; padding:12px 24px; background:#f59e0b;
                          color:#fff; text-decoration:none; border-radius:6px;">
                    Verify Email
                </a>
                <p style="color:#888; font-size:13px; margin-top:20px;">
                    Ye link 15 minute mein expire ho jayega. Agar tune register nahi kiya, to is mail ko ignore kar.
                </p>
            </div>`
    });

    console.log("Mail preview:", nodemailer.getTestMessageUrl(info));
};