import nodemailer from "nodemailer";

export class EmailService {
  private static transporter: nodemailer.Transporter | null = null;
  private static testAccount: nodemailer.TestAccount | null = null;

  // Initialize the transporter
  private static async getTransporter() {
    if (this.transporter) return this.transporter;

    try {
      const smtpUser = process.env.SMTP_USER;
      const smtpPass = process.env.SMTP_PASS;

      if (!smtpUser || !smtpPass) {
        console.warn("SMTP_USER or SMTP_PASS is missing. Emails will not be sent.");
        return null;
      }

      this.transporter = nodemailer.createTransport({
        host: "smtp.gmail.com",
        port: 587, // or 465 for secure
        secure: false, // true for 465, false for other ports
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      console.log("==================================================");
      console.log("GMAIL SMTP SERVICE INITIALIZED");
      console.log("==================================================");

      return this.transporter;
    } catch (error) {
      console.error("Failed to initialize Gmail SMTP:", error);
      return null;
    }
  }

  static async sendAdminNotification(message: any) {
    const transporter = await this.getTransporter();
    if (!transporter) return;

    try {
      const info = await transporter.sendMail({
        from: '"Portfolio Contact Form" <noreply@portfolio.local>', // sender address
        to: process.env.ADMIN_EMAIL || "admin@example.com", // list of receivers
        subject: `New Contact: ${message.subject}`, // Subject line
        text: `You have a new message from ${message.name} (${message.email}).\nPhone: ${message.phone || 'N/A'}\nCompany: ${message.company || 'N/A'}\n\nMessage:\n${message.message}`, // plain text body
        html: `
          <h3>New Contact Form Submission</h3>
          <p><strong>Name:</strong> ${message.name}</p>
          <p><strong>Email:</strong> ${message.email}</p>
          <p><strong>Phone:</strong> ${message.phone || 'N/A'}</p>
          <p><strong>Company:</strong> ${message.company || 'N/A'}</p>
          <hr/>
          <p><strong>Subject:</strong> ${message.subject}</p>
          <p><strong>Message:</strong></p>
          <p>${message.message.replace(/\n/g, '<br/>')}</p>
        `,
      });

      console.log("Admin Notification sent: %s", info.messageId);
    } catch (error) {
      console.error("Failed to send admin email notification:", error);
    }
  }

  static async sendCustomerAutoReply(message: any) {
    const transporter = await this.getTransporter();
    if (!transporter) return;

    try {
      const info = await transporter.sendMail({
        from: '"GloomDev Support" <support@gloomdev.example>', // sender address
        to: message.email, // list of receivers
        subject: `Re: ${message.subject} - We received your message!`, // Subject line
        text: `Hi ${message.name},\n\nThank you for reaching out to us. We have received your message regarding "${message.subject}" and our team will get back to you shortly.\n\nBest regards,\nGloomDev Bot`, // plain text body
        html: `
          <div style="font-family: sans-serif; color: #111;">
            <h2>Hello ${message.name},</h2>
            <p>Thank you for reaching out to us!</p>
            <p>This is an automated reply to confirm that we have successfully received your message regarding <strong>"${message.subject}"</strong>.</p>
            <p>Our team will review your inquiry and get back to you as soon as possible.</p>
            <br/>
            <p>Best regards,</p>
            <p><strong>GloomDev Bot 🤖</strong></p>
          </div>
        `,
      });

      console.log("Customer Auto-Reply sent: %s", info.messageId);
    } catch (error) {
      console.error("Failed to send customer auto-reply:", error);
    }
  }
}
