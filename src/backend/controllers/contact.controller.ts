import dbConnect from "@/lib/mongodb";
import Message from "@/models/Message";
import { TelegramService } from "../services/telegram.service";
import { EmailService } from "../services/email.service";

export class ContactController {
  static async getAllMessages() {
    await dbConnect();
    return await Message.find({}).sort({ createdAt: -1 });
  }

  static async createMessage(data: any) {
    await dbConnect();
    
    const { name, email, phone, company, subject, message } = data;

    if (!name || !email || !subject || !message) {
      throw new Error("Missing required fields");
    }

    const newMessage = await Message.create({
      name,
      email,
      phone,
      company,
      subject,
      message
    });

    // Send Telegram Notification in the background
    TelegramService.sendAdminNotification(newMessage).catch(err => {
      console.error("Failed to send admin notification:", err);
    });

    // Send Email Admin Notification and Customer Auto-Reply
    EmailService.sendAdminNotification(newMessage).catch(err => {
      console.error("Failed to send email admin notification:", err);
    });

    EmailService.sendCustomerAutoReply(newMessage).catch(err => {
      console.error("Failed to send email customer auto-reply:", err);
    });

    return newMessage;
  }
}
