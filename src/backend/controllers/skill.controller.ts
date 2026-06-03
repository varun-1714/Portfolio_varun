import dbConnect from "@/lib/mongodb";
import Skill from "@/models/Skill";

export class SkillController {
  static async getAllSkills() {
    await dbConnect();
    return await Skill.find({}).sort({ order: 1 });
  }

  static async createSkill(data: any) {
    await dbConnect();
    return await Skill.create(data);
  }

  static async updateSkill(id: string, data: any) {
    await dbConnect();
    return await Skill.findByIdAndUpdate(id, data, { new: true });
  }

  static async deleteSkill(id: string) {
    await dbConnect();
    return await Skill.findByIdAndDelete(id);
  }
}
