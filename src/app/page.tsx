import Hero from "@/components/sections/Hero";
import Carousels from "@/components/sections/Carousels";
import AboutSection from "@/components/sections/AboutSection";
import SkillsSection from "@/components/sections/SkillsSection";
import ProjectsGrid from "@/components/sections/ProjectsGrid";
import ExperienceTimeline from "@/components/sections/ExperienceTimeline";
import ContactForm from "@/components/sections/ContactForm";
import ParticleNetwork from "@/components/ui/ParticleNetwork";

import dbConnect from "@/lib/mongodb";
import Profile from "@/models/Profile";
import Skill from "@/models/Skill";
import Project from "@/models/Project";
import Banner from "@/models/Banner";
import TimelineItem from "@/models/TimelineItem";
import { seedDatabase } from "@/lib/seedData";

// Force dynamic rendering to ensure fresh data
export const revalidate = 0;

export default async function Home() {
  await dbConnect();
  await seedDatabase();
  
  const profileDoc = await Profile.findOne({});
  const profile = profileDoc ? JSON.parse(JSON.stringify(profileDoc)) : {};

  const skillsDocs = await Skill.find().sort({ percentage: -1 });
  const skills = JSON.parse(JSON.stringify(skillsDocs));

  const projectsDocs = await Project.find().sort({ createdAt: -1 });
  const projects = JSON.parse(JSON.stringify(projectsDocs));

  const bannersDocs = await Banner.find().sort({ order: 1 });
  const banners = JSON.parse(JSON.stringify(bannersDocs));

  const timelineDocs = await TimelineItem.find().sort({ order: 1 });
  const timelineItems = JSON.parse(JSON.stringify(timelineDocs));

  return (
    <div className="flex flex-col gap-24 relative">
      <ParticleNetwork />
      <Hero profile={profile} banners={banners} />
      <Carousels projects={projects} />
      <AboutSection profile={profile} timelineItems={timelineItems} />
      <SkillsSection skills={skills} />
      <ProjectsGrid projects={projects} />
      <ExperienceTimeline items={timelineItems} />
      <ContactForm profile={profile} />
    </div>
  );
}
