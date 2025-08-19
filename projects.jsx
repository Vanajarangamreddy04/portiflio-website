import React from "react";

export const Projects = () => {
  const projects = [
    {
      name: "Recipe App",
      description: "A web app to manage and search recipes with image upload feature.",
      link: "#",
    },
    {
      name: "Portfolio Website",
      description: "My personal portfolio website showcasing skills and projects.",
      link: "#",
    },
    {
      name: "Data Analysis Project",
      description: "Performed data analysis using SQL and Python on sample datasets.",
      link: "#",
    },
  ];

  return (
    <section className="py-20 px-8 max-w-5xl mx-auto" id="projects">
      <h2 className="text-3xl font-bold mb-8 text-center">Projects</h2>
      <div className="grid md:grid-cols-2 gap-8">
        {projects.map((project, index) => (
          <div key={index} className="bg-white p-6 rounded shadow hover:shadow-lg transition">
            <h3 className="text-xl font-bold mb-2">{project.name}</h3>
            <p className="mb-4">{project.description}</p>
            <a
              href={project.link}
              className="text-purple-600 font-bold hover:underline"
            >
              View Project
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};
