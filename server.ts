import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import nodemailer from "nodemailer";
import dotenv from "dotenv";
import rateLimit from "express-rate-limit";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Trust proxy for rate limiting (required for Cloud Run/Nginx)
  app.set("trust proxy", 1);

  app.use(express.json());

  // Rate Limiter: Prevent spam (max 5 enquiries per hour per IP)
  const enquiryLimiter = rateLimit({
    windowMs: 60 * 60 * 1000, // 1 hour
    max: 5,
    message: { success: false, message: "Too many enquiries from this IP, please try again after an hour." },
    standardHeaders: true,
    legacyHeaders: false,
  });

  // API Route for Enquiries
  app.post("/api/enquiry", enquiryLimiter, async (req, res) => {
    const { name, email, company, service, message } = req.body;

    // Server-side Validation
    if (!name || !email || !message) {
      return res.status(400).json({ success: false, message: "Name, Email, and Message are required fields." });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ success: false, message: "Please provide a valid email address." });
    }

    console.log(`[Enquiry] Processing from: ${email}`);

    // Email configuration
    const pass = (process.env.EMAIL_PASS || "").replace(/\s/g, "").replace(/['"]/g, "");
    const user = (process.env.EMAIL_USER || "").trim().replace(/['"]/g, "");

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: user,
        pass: pass,
      },
      debug: true, // show debug output
      logger: true, // log information in console
    });

    // Professional HTML Email Template
    const htmlContent = `
      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden;">
        <div style="background-color: #020617; padding: 24px; text-align: center;">
          <h1 style="color: #22d3ee; margin: 0; font-size: 24px;">New Business Enquiry</h1>
          <p style="color: #94a3b8; margin: 8px 0 0 0; font-size: 14px;">Adsec Media Landing Page</p>
        </div>
        <div style="padding: 32px; background-color: #ffffff; color: #1e293b;">
          <h2 style="font-size: 18px; border-bottom: 1px solid #f1f5f9; padding-bottom: 12px; margin-bottom: 20px;">Contact Details</h2>
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 8px 0; color: #64748b; width: 120px;"><strong>Name:</strong></td>
              <td style="padding: 8px 0;">${name}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #64748b;"><strong>Email:</strong></td>
              <td style="padding: 8px 0;"><a href="mailto:${email}" style="color: #0891b2; text-decoration: none;">${email}</a></td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #64748b;"><strong>Company:</strong></td>
              <td style="padding: 8px 0;">${company || "Not provided"}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #64748b;"><strong>Service:</strong></td>
              <td style="padding: 8px 0;"><span style="background-color: #ecfeff; color: #0891b2; padding: 4px 12px; border-radius: 9999px; font-size: 12px; font-weight: bold;">${service}</span></td>
            </tr>
          </table>
          
          <h2 style="font-size: 18px; border-bottom: 1px solid #f1f5f9; padding-bottom: 12px; margin-top: 32px; margin-bottom: 16px;">Message</h2>
          <div style="background-color: #f8fafc; padding: 20px; border-radius: 8px; line-height: 1.6; color: #334155; white-space: pre-wrap;">
            ${message}
          </div>
        </div>
        <div style="background-color: #f8fafc; padding: 16px; text-align: center; font-size: 12px; color: #94a3b8; border-top: 1px solid #e2e8f0;">
          This enquiry was sent from the Adsec Media website contact form.
        </div>
      </div>
    `;

    const mailOptions = {
      from: `"Adsec Media Enquiries" <${process.env.EMAIL_USER}>`,
      to: "anandabhijeet2001@gmail.com",
      replyTo: email,
      subject: `🚀 New Enquiry: ${name} (${service})`,
      html: htmlContent,
      text: `New enquiry from ${name} (${email}). Service: ${service}. Message: ${message}`, // Fallback text
    };

    try {
      if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
        await transporter.sendMail(mailOptions);
        console.log(`[Success] Email sent to anandabhijeet2001@gmail.com for ${email}`);
        res.status(200).json({ success: true, message: "Your enquiry has been sent successfully." });
      } else {
        console.warn("[Config] EMAIL_USER or EMAIL_PASS missing. Logging to console.");
        res.status(200).json({ 
          success: true, 
          message: "Enquiry received (Demo Mode). Please configure EMAIL_USER and EMAIL_PASS in Secrets for real delivery." 
        });
      }
    } catch (error: any) {
      console.error("[Error] SMTP Failure:", error);
      
      let errorMessage = "Failed to send enquiry. Please try again later.";
      if (error.code === 'EAUTH' || error.message.includes('Invalid login')) {
        errorMessage = "Email service is temporarily unavailable (Auth Error). Please contact us directly at anandabhijeet2001@gmail.com";
      }
      
      res.status(500).json({ success: false, message: errorMessage });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", async () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
    
    // Environment Variable Diagnostics
    console.log("--- SMTP DIAGNOSTICS ---");
    console.log(`EMAIL_USER present: ${!!process.env.EMAIL_USER}`);
    if (process.env.EMAIL_USER) {
      console.log(`EMAIL_USER value: ${process.env.EMAIL_USER.substring(0, 3)}...${process.env.EMAIL_USER.split('@')[1]}`);
    }
    console.log(`EMAIL_PASS present: ${!!process.env.EMAIL_PASS}`);
    if (process.env.EMAIL_PASS) {
      const sanitizedPass = process.env.EMAIL_PASS.replace(/\s/g, "");
      console.log(`EMAIL_PASS length (sanitized): ${sanitizedPass.length}`);
    }
    console.log("------------------------");
    
    // Verify SMTP Connection on startup
    if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
      const pass = process.env.EMAIL_PASS.replace(/\s/g, "").replace(/['"]/g, "");
      const user = process.env.EMAIL_USER.trim().replace(/['"]/g, "");
      const isAppPassword = pass.length === 16;

      const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
          user: user,
          pass: pass,
        },
      });

      try {
        await transporter.verify();
        console.log("✅ SMTP Connection: Verified and ready.");
      } catch (error: any) {
        console.error("❌ SMTP Connection: Failed.");
        console.error("Reason:", error.message);
        
        if (error.message.includes("535-5.7.8")) {
          console.log("\n--- 🚨 CRITICAL: LOGIN FAILED ---");
          console.log(`Current User: ${process.env.EMAIL_USER}`);
          console.log(`Password Length: ${pass.length} characters`);
          if (!isAppPassword) {
            console.log("⚠️ WARNING: Your password is NOT 16 characters long. Google App Passwords are ALWAYS exactly 16 characters.");
          }
          console.log("\nFIX STEPS:");
          console.log("1. Go to https://myaccount.google.com/apppasswords");
          console.log("2. Generate a new password (select 'Mail' and 'Other')");
          console.log("3. Copy the 16-character code and paste it into the EMAIL_PASS secret.");
          console.log("---------------------------------\n");
        }
      }
    } else {
      console.warn("⚠️ SMTP Connection: Credentials missing. Emails will not be sent.");
    }
  });
}

startServer();
