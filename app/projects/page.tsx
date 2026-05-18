"use client";

import { useState } from "react";
import ProjectCard from "@/components/ProjectCard";

const projects = [
  {
    id: 1,
    title: "Personal Portfolio",
    description: "A responsive portfolio site built with Next.js and Tailwind CSS to showcase my work.",
    tags: ["JavaScript", "CSS"],
  },
  {
    id: 2,
    title: "Habit Tracker CLI",
    description: "A command-line tool that logs daily habits and prints weekly streak summaries.",
    tags: ["Python"],
  },
  {
    id: 3,
    title: "Weather Dashboard",
    description: "Fetches real-time forecasts from a public API and visualizes them in a clean grid layout.",
    tags: ["JavaScript", "CSS"],
  },
  {
    id: 4,
    title: "Recipe Recommender",
    description: "A small ML script that suggests recipes based on ingredients you already have.",
    tags: ["Python", "JavaScript"],
  },
];

const allTags = ["All", ...Array.from(new Set(projects.flatMap((p) => p.tags)))];

export default function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState("All");

  const visibleProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.tags.includes(activeFilter));

  return (
    <main className="max-w-5xl mx-auto px-6 py-16">
      <h1 className="mb-6 bg-linear-to-r from-pink-500 to-sky-500 bg-clip-text text-3xl font-bold text-transparent">
        Projects
      </h1>

      <div className="mb-8 flex flex-wrap gap-2">
        {allTags.map((tag) => (
          <button
            key={tag}
            onClick={() => setActiveFilter(tag)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${
              activeFilter === tag
                ? "bg-linear-to-r from-pink-500 to-sky-500 text-white shadow-md shadow-pink-200/60"
                : "bg-white/70 text-gray-700 ring-1 ring-pink-100 hover:bg-pink-50 hover:text-pink-700"
            }`}
          >
            {tag}
          </button>
        ))}
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        {visibleProjects.map((project) => (
          <ProjectCard
            key={project.id}
            title={project.title}
            description={project.description}
            tags={project.tags}
          />
        ))}
      </div>
    </main>
  );
}
