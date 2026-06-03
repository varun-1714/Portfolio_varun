import mongoose from 'mongoose';

const ProfileSchema = new mongoose.Schema({
  name: { type: String, default: "Your Name" },
  email: { type: String, default: "contact@developer.com" },
  phone: { type: String, default: "+1 (234) 567-890" },
  location: { type: String, default: "San Francisco, CA" },
  linkedin: { type: String, default: "https://linkedin.com" },
  github: { type: String, default: "https://github.com" },
  leetcode: { type: String, default: "https://leetcode.com" },
  instagram: { type: String, default: "https://instagram.com" },
  heroText: { type: String, default: "Building premium, futuristic digital experiences." },
  aboutText: { type: String, default: "I'm a passionate Full Stack Developer and AI Enthusiast dedicated to building innovative, scalable, and premium digital solutions." },
  profileImageUrl: { type: String, default: "" }
}, { timestamps: true });

export default mongoose.models.Profile || mongoose.model('Profile', ProfileSchema);
