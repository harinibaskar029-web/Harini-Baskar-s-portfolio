// server.js — Express + MongoDB backend
const express    = require("express");
const mongoose   = require("mongoose");
const cors       = require("cors");
const nodemailer = require("nodemailer");
const path       = require("path");
require("dotenv").config();
 
const app  = express();
const PORT = process.env.PORT || 5000;
 
/* ── Middleware ── */
app.use(cors());
app.use(express.json());
 
/* ── MongoDB: Contact Message Model ── */
const contactSchema = new mongoose.Schema({
  name:      { type: String, required: true, trim: true },
  email:     { type: String, required: true, trim: true, lowercase: true },
  message:   { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});
const Contact = mongoose.model("Contact", contactSchema);
 
/* ── Connect to MongoDB ── */
mongoose.connect(process.env.MONGO_URI || "mongodb://localhost:27017/harini-portfolio")
  .then(() => console.log("✅ MongoDB connected"))
  .catch(err => console.error("MongoDB error:", err));
 
/* ── Nodemailer transporter ── */
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});
 
/* ── Routes ── */
 
/**
 * POST /api/contact
 * Save message to MongoDB + send email notification
 */
app.post("/api/contact", async (req, res) => {
  const { name, email, message } = req.body;
 
  if (!name || !email || !message)
    return res.status(400).json({ success: false, error: "All fields are required." });
 
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    return res.status(400).json({ success: false, error: "Invalid email address." });
 
  try {
    /* Save to MongoDB */
    await Contact.create({ name, email, message });
    console.log("✅ Message saved to MongoDB");
 
    /* Send email */
    console.log("📧 EMAIL_USER:", process.env.EMAIL_USER);
    console.log("📧 EMAIL_PASS set:", !!process.env.EMAIL_PASS);
 
    if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
      console.log("📤 Attempting to send email...");
      try {
        await transporter.sendMail({
          from:    `"Portfolio Contact" <${process.env.EMAIL_USER}>`,
          to:      "harini29baskar@gmail.com",
          replyTo: email,
          subject: `Portfolio Contact from ${name}`,
          html: `
            <div style="font-family:sans-serif;padding:2rem;background:#0d0d20;color:#e8e8f0;border-radius:12px;max-width:600px">
              <h2 style="color:#7c4dff">New Portfolio Message</h2>
              <p><strong>Name:</strong> ${name}</p>
              <p><strong>Email:</strong> <a href="mailto:${email}" style="color:#00e5ff">${email}</a></p>
              <hr style="border-color:rgba(124,77,255,.2);margin:1rem 0"/>
              <p><strong>Message:</strong></p>
              <p style="color:#b0b0c8;line-height:1.7">${message.replace(/\n/g, "<br>")}</p>
            </div>`,
        });
        console.log("✅ Email sent successfully!");
      } catch (mailErr) {
        console.error("❌ Email sending failed:", mailErr.message);
        console.error("Full email error:", mailErr);
      }
    } else {
      console.log("⚠️  EMAIL_USER or EMAIL_PASS missing in .env — skipping email");
    }
 
    return res.json({ success: true, message: "Message sent successfully!" });
  } catch (err) {
    console.error("❌ Server error:", err);
    return res.status(500).json({ success: false, error: "Server error. Please try again." });
  }
});
 
/**
 * GET /api/messages
 * Retrieve all contact messages (admin use)
 */
app.get("/api/messages", async (req, res) => {
  try {
    const messages = await Contact.find().sort({ createdAt: -1 });
    res.json({ success: true, data: messages });
  } catch (err) {
    res.status(500).json({ success: false, error: "Could not fetch messages." });
  }
});
 
/**
 * GET /api/health
 */
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", db: mongoose.connection.readyState === 1 ? "connected" : "disconnected" });
});
 
/* ── Serve React build in production ── */
if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "../client/dist")));
  app.get("*", (req, res) =>
    res.sendFile(path.join(__dirname, "../client/dist/index.html"))
  );
}
 
app.listen(PORT, () =>
  console.log(`\n  🚀 Server running at http://localhost:${PORT}\n`)
);