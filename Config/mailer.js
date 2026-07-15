require("dotenv").config();
const nodemailer = require("nodemailer");

const mailUser = process.env.MAILER_USER;
const mailPassword = process.env.MAILER_PASSWORD;

let transporter;

if (mailUser && mailPassword) {
  transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    pool: true, 
    auth: {
      user: mailUser,
      pass: mailPassword,
    },
    maxConnections: 5,
    maxMessages: 100,
  });

  transporter.verify((err) => {
    if (err) {
      console.error("Mailer verification failed:", err.message || err);
      transporter = nodemailer.createTransport({ jsonTransport: true });
    } else {
      console.log("Mailer transport configured and verified (Pooled)");
    }
  });
} else {
  console.warn("MAILER_USER or MAILER_PASSWORD not set; using jsonTransport.");
  transporter = nodemailer.createTransport({ jsonTransport: true });
}

module.exports = transporter;
