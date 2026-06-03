import { NextResponse } from "next/server";
import { TelegramService } from "@/backend/services/telegram.service";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    // If there's an incoming message from a user
    if (body.message && body.message.chat && body.message.chat.id) {
      const chatId = body.message.chat.id;
      
      // Send the custom instant reply
      await TelegramService.sendAutoReply(chatId);
    }

    // Always return 200 OK to Telegram to acknowledge receipt
    return NextResponse.json({ ok: true });
  } catch (error: any) {
    console.error("Telegram Webhook Error:", error);
    return NextResponse.json({ ok: false, error: error.message }, { status: 500 });
  }
}
