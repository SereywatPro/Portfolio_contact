require("dotenv").config();

const nodemailer = require("nodemailer");

const mailUser = process.env.MAILER_USER;
const mailPassword =
    process.env.MAILER_PASSWORD;

let transporter;

if (mailUser && mailPassword) {
  transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: mailUser,
      pass: mailPassword,
    },
  });

  transporter.verify((err) => {
    if (err) {
      console.error(
        "Mailer verification failed; falling back to jsonTransport:",
        err.message || err,
      );
      transporter = nodemailer.createTransport({ jsonTransport: true });
    } else {
      console.log("Mailer transport configured and verified");
    }
  });
} else {
  console.warn(
    "MAILER_USER or MAILER_PASSWORD not set; using jsonTransport (emails will not be sent).",
  );
  transporter = nodemailer.createTransport({ jsonTransport: true });
}

module.exports = transporter;
