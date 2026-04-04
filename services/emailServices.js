import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export const confirmationEmail = async (email, token) => {
  await resend.emails.send({
    from: "onboarding@resend.dev",
    to: email,
    subject: "Confirm your email",
    html: `<a href="http://localhost:3000/confirm-email/${token}">Click here to confirm your email</a>`
  });
}