export class TelegramService {
  private static readonly BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
  private static readonly ADMIN_CHAT_ID = process.env.TELEGRAM_ADMIN_CHAT_ID;
  private static readonly CUSTOM_REPLY_MESSAGE = process.env.TELEGRAM_CUSTOM_REPLY_MESSAGE || "Thank you for contacting us! We have received your message and will get back to you shortly.";

  static async sendAdminNotification(message: any) {
    if (!this.BOT_TOKEN || !this.ADMIN_CHAT_ID) {
      console.warn("Telegram BOT_TOKEN or ADMIN_CHAT_ID not configured.");
      return;
    }

    const text = `
📩 *New Contact Form Submission*
*Name:* ${message.name}
*Email:* ${message.email}
*Phone:* ${message.phone || 'N/A'}
*Company:* ${message.company || 'N/A'}

*Subject:* ${message.subject}
*Message:*
${message.message}
    `.trim();

    try {
      const response = await fetch(`https://api.telegram.org/bot${this.BOT_TOKEN}/sendMessage`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          chat_id: this.ADMIN_CHAT_ID,
          text: text,
          parse_mode: "Markdown",
        }),
      });

      if (!response.ok) {
        console.error("Failed to send Telegram notification", await response.text());
      }
    } catch (error) {
      console.error("Error sending Telegram notification:", error);
    }
  }

  static async sendAutoReply(chatId: string | number) {
    if (!this.BOT_TOKEN) return;

    try {
      await fetch(`https://api.telegram.org/bot${this.BOT_TOKEN}/sendMessage`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          chat_id: chatId,
          text: this.CUSTOM_REPLY_MESSAGE,
        }),
      });
    } catch (error) {
      console.error("Error sending Telegram auto-reply:", error);
    }
  }
}
