import { NextResponse } from "next/server";
import { AuthController } from "@/backend/controllers/auth.controller";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !(session.user as any).id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const user = await AuthController.getCurrentUser((session.user as any).id);
    return NextResponse.json({ success: true, data: user });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !(session.user as any).id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { currentPassword, email, name, newPassword } = await req.json();

    if (!currentPassword) {
      return NextResponse.json({ error: "Current password is required to verify changes" }, { status: 400 });
    }

    const result = await AuthController.updateCredentials(
      (session.user as any).id,
      currentPassword,
      { email, name, newPassword }
    );

    return NextResponse.json({ success: true, data: result });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}
