import nodemailer from "nodemailer";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Only POST allowed" });
  }

  const { smtpEmail, smtpPass, leads, subject, message } = req.body;

  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: {
      user: smtpEmail,
      pass: smtpPass
    }
  });

  try {
    for (let email of leads) {
      if (!email) continue;

      await transporter.sendMail({
        from: smtpEmail,
        to: email.trim(),
        subject,
        text: message
      });

      await new Promise(r => setTimeout(r, 8000));
    }

    res.json({ status: "Emails sent successfully" });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
