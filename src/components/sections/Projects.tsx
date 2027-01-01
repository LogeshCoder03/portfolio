import { motion } from "motion/react";
import { useState } from "react";
import { Button } from "../ui/button";
import { IconBrandGithub } from "@tabler/icons-react";
import gameHub from "../../assests/gameHub.png";
import { ProjectCard, type ProjectType } from "../ProjectCard";


const filters = ["All Projects", "Full Stack", "Frontend", "AI/ML"];

export interface Project {
  name: string;
  description: string;
  url: string;
  codeUrl: string;
  techs: string[];
  keyFeatures: string[];
  type: ProjectType;
  image?: string;
}

const projects: Project[] = [
  {
    name: "TournamentHub",
    description:
      "A comprehensive tournament management platform with user registration, bracket generation, and real-time scoring.",
    image: "",
    techs: ["Microservice", "React", "Django", "Restframework", "Redis"],
    type: "Full Stack",
    keyFeatures: [
      "User Authentication",
      "Tournament Registration",
      "Real-time Updates",
      "Manage Complete Tournament",
    ],
    codeUrl: "",
    url: "",
  },
  {
    name: "WebHub",
    description:
      "A comprehensive tournament management platform with user registration, bracket generation, and real-time scoring.",
    image: "",
    techs: ["NextJs", "Prisma", "MySQL"],
    type: "Full Stack",
    keyFeatures: [
      "User Authentication",
      "Book Websites",
      "Get Mentorships",
      "Manage Complete Tournament",
    ],
    codeUrl: "",
    url: "",
  },
  {
    name: "GameHub",
    description:
      "The ultimate API for worldwide games. 🌍🎮 Access global game data, metadata, and catalogs in seconds—built for developers, creators, and gamers.",
    image: gameHub,
    techs: ["FastApi", "React", "MySQL", "Tailwind", "Motion"],
    type: "Full Stack",
    keyFeatures: [
      "User Authentication",
      "API Keys with dashboard",
      "Fully Documented",
    ],
    codeUrl: "https://github.com/LogeshCoder03/gamehub",
    url: "",
  },
];

export const Projects = () => {
  const [activeFilter, setActiveFilter] = useState("All Projects");
  const filteredProjects =
    activeFilter === "All Projects"
      ? projects
      : projects.filter((p) => p.type === activeFilter);
  return (
    <section
      className="min-h-screen relative overflow-hidden pt-24 pb-16"
      id="projects"
    >
      <div className="absolute inset-0 bg-background -z-20" />
      {/* <ParticlesBackground /> */}

      <div className="container mx-auto px-6">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            My{" "}
            <span className="bg-linear-to-r from-portfolio-green to-portfolio-cyan bg-clip-text text-transparent">
              Projects
            </span>
          </h1>
          <p className="text-md leading-relaxed tracking-wide text-muted-foreground max-w-3xl mx-auto">
            Here are some of the projects I've worked on, showcasing my skills
            in full-stack development, AI/ML, and modern web technologies.
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {filters.map((filter) => (
            <Button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              variant="ghost"
              className="rounded-full relative z-1 hover:bg-transparent"
            >
              {filter}
              {activeFilter === filter && (
                <motion.span
                  layoutId="tab-span"
                  className="absolute inset-0 w-full h-full bg-primary/80 rounded-full -z-1"
                />
              )}
            </Button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <div className="grid place-items-center gap-8 p-8 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, index) => (
            <ProjectCard project={project} key={index} />
          ))}
        </div>

        {/* View More */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-center mt-16"
        >
          <h3 className="text-2xl font-bold mb-4">
            Want to see more projects?
          </h3>
          <p className="text-muted-foreground mb-6">
            Check out my GitHub profile for more projects and contributions to
            open source.
          </p>
          <Button
            size="lg"
            className="rounded-full"
            onClick={() =>
              (window.location.href = "https://github.com/LogeshCoder03")
            }
          >
            <IconBrandGithub className="w-5 h-5 mr-2" />
            View GitHub Profile
          </Button>
        </motion.div>
      </div>
    </section>
  );
};
