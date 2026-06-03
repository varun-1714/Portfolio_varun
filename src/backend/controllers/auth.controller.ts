import dbConnect from "@/lib/mongodb";
import User from "@/models/User";
import bcrypt from "bcryptjs";

export class AuthController {
  static async changePassword(userId: string, currentPassword: string, newPassword: string) {
    await dbConnect();
    
    const user = await User.findById(userId);
    if (!user) {
      throw new Error("User not found");
    }

    const isMatch = await bcrypt.compare(currentPassword, user.password);
    if (!isMatch) {
      throw new Error("Incorrect current password");
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);
    user.password = hashedPassword;
    await user.save();

    return { success: true };
  }

  static async getCurrentUser(userId: string) {
    await dbConnect();
    const user = await User.findById(userId).select("-password");
    if (!user) {
      throw new Error("User not found");
    }
    return user;
  }

  static async updateCredentials(userId: string, currentPassword: string, data: { name?: string, email?: string, newPassword?: string }) {
    await dbConnect();
    const user = await User.findById(userId);
    if (!user) {
      throw new Error("User not found");
    }

    const isMatch = await bcrypt.compare(currentPassword, user.password);
    if (!isMatch) {
      throw new Error("Incorrect current password");
    }

    if (data.name) {
      user.name = data.name;
    }

    if (data.email) {
      const existing = await User.findOne({ email: data.email, _id: { $ne: userId } });
      if (existing) {
        throw new Error("Username/Email already taken");
      }
      user.email = data.email;
    }

    if (data.newPassword) {
      user.password = await bcrypt.hash(data.newPassword, 10);
    }

    await user.save();
    return { success: true, user: { name: user.name, email: user.email } };
  }
}
