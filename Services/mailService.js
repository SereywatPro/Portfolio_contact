const nodemailer = require("nodemailer");
const transporter = require("../Config/mailer");

const fallbackTransporter = nodemailer.createTransport({ jsonTransport: true });

const sendMailWithFallback = async (options) => {
  try {
    return await transporter.sendMail(options);
  } catch (error) {
    console.error(
      "Primary mail transport failed, using jsonTransport fallback:",
      error.message,
    );
    const fallbackInfo = await fallbackTransporter.sendMail(options);
    console.log("Fallback mail payload:", fallbackInfo.message);
    return fallbackInfo;
  }
};

const buildContactEmail = (name, phone, email, message, year) => `
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta http-equiv="X-UA-Compatible" content="IE=edge" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>New contact form submission</title>
  </head>
  <body style="margin:0;padding:0;background-color:#eef6f0;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#eef6f0;padding:40px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width:600px;background-color:#ffffff;border-radius:24px;overflow:hidden;border:1px solid #e2ebe4;box-shadow:0 16px 40px rgba(10,60,35,0.10);font-family:'Helvetica Neue',Arial,sans-serif;">
 
            <!-- Header -->
            <tr>
              <td style="padding:40px 32px 32px 32px;background:linear-gradient(160deg, #a89612 0%, #207a0a 100%);text-align:center;">
                <h1 style="margin:0;font-size:24px;line-height:1.3;font-weight:800;color:#ffffff;">New message from ${name}</h1>
                <p style="margin:10px 0 0 0;font-size:14px;line-height:1.6;color:#d3f3e2;">Sent through the portfolio contact form</p>
              </td>
            </tr>
 
            <!-- Body -->
            <tr>
              <td style="padding:32px;">
 
                <!-- Sender card -->
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#f6faf7;border:1px solid #e2ebe4;border-radius:16px;margin-bottom:24px;">
                  <tr>
                    <td style="padding:20px 20px;">
                      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                        <tr>
                          <td width="40" valign="top" style="padding-right:12px;">
                            <div style="width:36px;height:36px;line-height:36px;text-align:center;background-color:#e3f7ec;border-radius:10px;font-size:16px;">👤</div>
                          </td>
                          <td valign="top" style="padding-bottom:16px;">
                            <p style="margin:0;font-size:11px;letter-spacing:0.6px;text-transform:uppercase;color:#0a7a4d;font-weight:700;">Name</p>
                            <p style="margin:2px 0 0 0;font-size:15px;color:#111827;font-weight:600;">${name}</p>
                          </td>
                        </tr>
                        <tr>
                          <td width="40" valign="top" style="padding-right:12px;">
                            <div style="width:36px;height:36px;line-height:36px;text-align:center;background-color:#e3f7ec;border-radius:10px;font-size:16px;">✉️</div>
                          </td>
                          <td valign="top" style="padding-bottom:16px;">
                            <p style="margin:0;font-size:11px;letter-spacing:0.6px;text-transform:uppercase;color:#0a7a4d;font-weight:700;">Email</p>
                            <p style="margin:2px 0 0 0;font-size:15px;">
                              <a href="mailto:${email}" style="color:#111827;text-decoration:none;font-weight:600;">${email}</a>
                            </p>
                          </td>
                        </tr>
                        <tr>
                          <td width="40" valign="top" style="padding-right:12px;">
                            <div style="width:36px;height:36px;line-height:36px;text-align:center;background-color:#e3f7ec;border-radius:10px;font-size:16px;">📞</div>
                          </td>
                          <td valign="top">
                            <p style="margin:0;font-size:11px;letter-spacing:0.6px;text-transform:uppercase;color:#0a7a4d;font-weight:700;">Phone</p>
                            <p style="margin:2px 0 0 0;font-size:15px;">
                              <a href="tel:${phone}" style="color:#111827;text-decoration:none;font-weight:600;">${phone}</a>
                            </p>
                          </td>
                        </tr>
                      </table>
                    </td>
                  </tr>
                </table>
 
                <!-- Message -->
                <p style="margin:0 0 10px 4px;font-size:11px;letter-spacing:0.6px;text-transform:uppercase;color:#0a7a4d;font-weight:700;">Message</p>
                <div style="padding:20px;border-radius:16px;background-color:#ffffff;border:1.5px solid #e2ebe4;margin-bottom:28px;position:relative;">
                  <p style="margin:0;font-size:15px;line-height:1.8;color:#374151;white-space:pre-wrap;">${message}</p>
                </div>
 
                <!-- CTA -->
                <table role="presentation" cellspacing="0" cellpadding="0" border="0" align="center" style="margin:0 auto 8px auto;">
                  <tr>
                    <td align="center" style="border-radius:14px;background-color:#12a86b;box-shadow:0 8px 20px rgba(18,168,107,0.30);">
                      <a href="mailto:${email}" style="display:inline-block;padding:16px 34px;font-size:15px;line-height:1;font-weight:700;color:#ffffff;text-decoration:none;border-radius:14px; background-color: oklch(76.9% .188 70.08);
;">
                         💬Reply to ${name}
                      </a>
                    </td>
                  </tr>
                </table>
                <p style="margin:16px 0 0 0;text-align:center;font-size:13px;line-height:1.6;color:#9ca3af;">Sent via the contact form on https://portfolio.sereywatapps.duckdns.org</p>
              </td>
            </tr>
 
            <!-- Footer -->
            <tr>
              <td style="padding:22px 32px;text-align:center;border-top:1px solid #eef2ee;background-color:#fafbfa;">
                <p style="margin:0;font-size:12px;line-height:1.6;color:#9ca3af;">Made by sereywat &nbsp;·&nbsp; &copy; ${year} All rights reserved.</p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;

const sendContactEmail = async ({ name, phone, email, message, year }) => {
  const currentYear = year || new Date().getFullYear();
  const adminInbox = "keosereywat75@gmail.com";

  return await sendMailWithFallback({
    from: `${name} via portfolio <${process.env.MAILER_USER}>`,
    to: adminInbox,
    replyTo: email,
    subject: `New contact form submission from ${name}`,
    text: `New contact form submission\n\nName: ${name}\nEmail: ${email}\nPhone: ${phone}\n\nMessage:\n${message}`,
    html: buildContactEmail(name, phone, email, message, currentYear),
  });
};

module.exports = {
    sendContactEmail,
}