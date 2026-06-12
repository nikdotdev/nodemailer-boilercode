const express = require("express");
const app = express();
const port = 3000;
const nodemailer = require("nodemailer");

require("dotenv").config();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
const path = require("path");
app.set("view engine", "ejs");
app.use(express.static(path.join(__dirname, "public")));

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

app.post("/send-email", async (req, res) => {
  const { email, subject, message } = req.body;

  try {
    const info = await transporter.sendMail({
      from: "process.env.EMAIL_USER",
      to: email,
      subject: subject,
      text: message,
      attachments: [
        {
          filename: "attachment.pdf",
          path: path.join(__dirname, "files", "attachment.pdf"),
        },
      ],
    });
    res.json({ success: true, message: "Email sent successfully" });
  } catch (error) {
    console.error("Error sending email:", error);
    res.status(500).json({ success: false, message: "Failed to send email" });
  }
});
app.get("/", (req, res) => {
  res.render("mailpage");
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
