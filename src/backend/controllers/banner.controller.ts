import dbConnect from "@/lib/mongodb";
import Banner from "@/models/Banner";

export class BannerController {
  static async getAllBanners() {
    await dbConnect();
    return await Banner.find().sort({ order: 1 });
  }

  static async createBanner(data: any) {
    await dbConnect();
    return await Banner.create(data);
  }

  static async updateBanner(id: string, data: any) {
    await dbConnect();
    return await Banner.findByIdAndUpdate(id, data, { new: true });
  }

  static async deleteBanner(id: string) {
    await dbConnect();
    return await Banner.findByIdAndDelete(id);
  }
}
