import dbConnect from "@/lib/mongodb";
import Project from "@/models/Project";

export class ProjectController {
  static async getAllProjects() {
    await dbConnect();
    return await Project.find({}).sort({ createdAt: -1 });
  }

  static async createProject(data: any) {
    await dbConnect();
    return await Project.create(data);
  }

  static async updateProject(id: string, data: any) {
    await dbConnect();
    return await Project.findByIdAndUpdate(id, data, { new: true });
  }

  static async deleteProject(id: string) {
    await dbConnect();
    return await Project.findByIdAndDelete(id);
  }
}
