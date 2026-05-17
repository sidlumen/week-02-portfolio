"use client";

import { useState } from "react";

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
      <h1 className="text-3xl font-bold mb-6">Projects</h1>

      <div className="flex flex-wrap gap-2 mb-8">
        {allTags.map((tag) => (
          <button
            key={tag}
            onClick={() => setActiveFilter(tag)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition ${
              activeFilter === tag
                ? "bg-blue-600 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            {tag}
          </button>
        ))}
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        {visibleProjects.map((project) => (
          <article
            key={project.id}
            className="border border-gray-200 rounded-lg p-6 shadow-sm hover:shadow-md transition"
          >
            <h2 className="text-xl font-semibold mb-2">{project.title}</h2>
            <p className="text-gray-700 mb-4">{project.description}</p>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded"
                >
                  {tag}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
