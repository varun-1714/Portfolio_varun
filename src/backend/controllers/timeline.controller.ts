import dbConnect from "@/lib/mongodb";
import TimelineItem from "@/models/TimelineItem";

export class TimelineController {
  static async getAllItems() {
    await dbConnect();
    return await TimelineItem.find({}).sort({ order: 1, createdAt: -1 });
  }

  static async createItem(data: any) {
    await dbConnect();
    return await TimelineItem.create(data);
  }

  static async updateItem(id: string, data: any) {
    await dbConnect();
    return await TimelineItem.findByIdAndUpdate(id, data, { new: true });
  }

  static async deleteItem(id: string) {
    await dbConnect();
    return await TimelineItem.findByIdAndDelete(id);
  }
}
