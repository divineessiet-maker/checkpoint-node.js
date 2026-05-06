const nodemailer = require("nodemailer");

async function sendMail() {
  let transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: "your-email@gmail.com",
      pass: "your-app-password"
    }
  });

  let info = await transporter.sendMail({
    from: "your-email@gmail.com",
    to: "receiver-email@gmail.com",
    subject: "Node.js Email",
    text: "Hello from Node.js"
  });

  console.log("Email sent: " + info.response);
}

sendMail().catch(console.error);