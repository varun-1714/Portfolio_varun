import Profile from "@/models/Profile";
import Skill from "@/models/Skill";
import Project from "@/models/Project";
import TimelineItem from "@/models/TimelineItem";

export async function seedDatabase() {
  // Check if profile exists, if not create one with Varun Kumar
  const profileCount = await Profile.countDocuments();
  if (profileCount === 0) {
    await Profile.create({
      name: "Varun Kumar",
      email: "contact@developer.com",
      phone: "+1 (234) 567-890",
      location: "San Francisco, CA",
      linkedin: "https://linkedin.com",
      github: "https://github.com",
      leetcode: "https://leetcode.com",
      instagram: "https://instagram.com",
      heroText: "Building premium, futuristic digital experiences.",
      aboutText: "I'm a passionate Full Stack Developer and AI Enthusiast dedicated to building innovative, scalable, and premium digital solutions.",
      profileImageUrl: ""
    });
  }

  // Check if skills exist, if not create defaults
  const skillCount = await Skill.countDocuments();
  if (skillCount === 0) {
    await Skill.create([
      { name: "Java", percentage: 90 },
      { name: "Python", percentage: 88 },
      { name: "React / Next.js", percentage: 85 },
      { name: "Spring Boot", percentage: 85 }
    ]);
  }

  // Check if projects exist, if not create defaults
  const projectCount = await Project.countDocuments();
  if (projectCount === 0) {
    await Project.create([
      {
        title: "Stock Market Prediction",
        description: "Machine Learning and Deep Learning models built to forecast stock market trends with high accuracy.",
        categoryTags: ["Python", "TensorFlow", "React", "FastAPI"],
        githubLink: "https://github.com",
        liveLink: "https://github.com",
        featured: true,
      },
      {
        title: "Dear Diary UI/UX",
        description: "Premium, glassmorphic UI/UX design for a modern journaling application focusing on mental health tracking.",
        categoryTags: ["Figma", "UI/UX", "Prototyping"],
        githubLink: "https://github.com",
        liveLink: "https://github.com",
        featured: true,
      },
      {
        title: "Innovation Challenge Hub",
        description: "A centralized platform to manage, host, and participate in corporate innovation challenges and hackathons.",
        categoryTags: ["Next.js", "Node.js", "MongoDB"],
        githubLink: "https://github.com",
        liveLink: "https://github.com",
        featured: true,
      }
    ]);
  }

  // Check if timeline items exist, if not create defaults
  const timelineCount = await TimelineItem.countDocuments();
  if (timelineCount === 0) {
    await TimelineItem.create([
      // Education Journey
      {
        title: "B.Tech CSE (AI & Data Science)",
        organization: "Shri Vishnu College of Engineering for Women",
        dateRange: "2022 – 2026",
        description: "Specializing in Artificial Intelligence and Data Science. Maintaining a high GPA and participating in various technical events.",
        type: "education",
        order: 0
      },
      // Certifications
      {
        title: "French A1",
        organization: "Alliance Française",
        dateRange: "2023",
        description: "Elementary level of French language certification.",
        type: "certification",
        order: 1
      },
      {
        title: "Python Training",
        organization: "Coursera",
        dateRange: "2023",
        description: "Advanced concepts in Python programming and algorithms.",
        type: "training",
        order: 2
      },
      {
        title: "Data Structures",
        organization: "GeeksforGeeks",
        dateRange: "2024",
        description: "Mastery of arrays, trees, heaps, graphs, and dynamic programming.",
        type: "certification",
        order: 3
      },
      {
        title: "Java OOPs",
        organization: "Udemy",
        dateRange: "2024",
        description: "In-depth understanding of encapsulation, inheritance, polymorphism, and abstraction.",
        type: "training",
        order: 4
      },
      // Experience
      {
        title: "Full Stack Developer Intern",
        organization: "Tech Innovations Inc.",
        dateRange: "May 2025 – Aug 2025",
        description: "Developed and maintained full-stack web applications using React and Node.js. Improved database query efficiency by 30%.",
        type: "experience",
        order: 5
      },
      {
        title: "Open Source Contributor",
        organization: "GitHub Community",
        dateRange: "Jan 2024 – Present",
        description: "Regular contributor to various open source React and Next.js libraries. Created extensive documentation and fixed critical bugs.",
        type: "experience",
        order: 6
      },
      // Awards / Milestones
      {
        title: "1st Place Winner",
        organization: "National AI Innovation Challenge",
        dateRange: "March 2026",
        description: "Built a machine learning model to predict healthcare outcomes. Competed against 50+ teams nationwide.",
        type: "award",
        order: 7
      }
    ]);
  }
}
