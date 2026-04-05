import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL,
    pass: process.env.EMAIL_PASSWORD,
  },
});

export const confirmationEmail = async (email, token) => {
  await transporter.sendMail({
    from: process.env.EMAIL,
    to: email,
    subject: "Confirm your email",
    html: `<a href="http://localhost:3000/confirm-email/${token}">Click here to confirm your email</a>`,
  });
};