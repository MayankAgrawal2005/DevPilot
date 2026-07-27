import nodemailer from "nodemailer";
console.log("✅ email.service.ts loaded");
const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT),
    secure: false,
    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
    },
});

export const sendVerificationEmail = async (
    email: string,
    name: string,
    verificationToken: string
) => {
    const verificationUrl = `${process.env.FRONTEND_URL}/verify-email?token=${verificationToken}`;
    const mailOptions = {
        from: process.env.MAIL_FROM,
        to: email,
        subject: "Verify your DevPilot account",

        text: `
Hi ${name},

Welcome to DevPilot!

Please verify your email by clicking the link below:

${verificationUrl}

This link will expire in 1 hour.

If you didn't create this account, you can safely ignore this email.
  `,

        html: `
    <h2>Welcome to DevPilot 👋</h2>

    <p>Hi <strong>${name}</strong>,</p>

    <p>Thank you for registering with DevPilot.</p>

    <p>
      Please click the button below to verify your email:
    </p>

    <a
      href="${verificationUrl}"
      style="
        display:inline-block;
        padding:12px 24px;
        background:#2563eb;
        color:white;
        text-decoration:none;
        border-radius:6px;
      "
    >
      Verify Email
    </a>

    <p style="margin-top:20px;">
      This link will expire in <strong>1 hour</strong>.
    </p>

    <p>
      If you didn't create this account, you can safely ignore this email.
    </p>
  `,
    };

    return await transporter.sendMail(mailOptions);
}
    ;