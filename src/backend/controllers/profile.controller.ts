import dbConnect from "@/lib/mongodb";
import Profile from "@/models/Profile";

export class ProfileController {
  static async getProfile() {
    await dbConnect();
    let profile = await Profile.findOne({});
    if (!profile) {
      profile = await Profile.create({});
    }
    return profile;
  }

  static async updateProfile(data: any) {
    await dbConnect();
    let profile = await Profile.findOne({});
    if (!profile) {
      profile = await Profile.create(data);
    } else {
      profile = await Profile.findOneAndUpdate({}, data, { new: true });
    }
    return profile;
  }
}
