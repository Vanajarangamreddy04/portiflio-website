import React from "react";

export const Skills = () => {
  const skills = ["HTML", "CSS", "JavaScript", "React", "Java", "SQL"];
  
  return (
    <section className="py-20 px-8 bg-gray-100" id="skills">
      <h2 className="text-3xl font-bold mb-8 text-center">Skills</h2>
      <div className="flex flex-wrap justify-center gap-6">
        {skills.map((skill, index) => (
          <span
            key={index}
            className="bg-purple-500 text-white px-4 py-2 rounded-full shadow"
          >
            {skill}
          </span>
        ))}
      </div>
    </section>
  );
};
