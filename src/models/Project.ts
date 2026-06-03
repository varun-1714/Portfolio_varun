import mongoose from 'mongoose';

const ProjectSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  techStack: [{ type: String }],
  githubLink: { type: String },
  liveLink: { type: String },
  imageUrl: { type: String },
  projectType: { type: String },
  featured: { type: Boolean, default: false },
  categoryTags: [{ type: String }],
  completionDate: { type: Date }
}, { timestamps: true });

export default mongoose.models.Project || mongoose.model('Project', ProjectSchema);
