import React from "react";

export const Home = () => {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-r from-purple-400 to-pink-400 text-white">
      <h1 className="text-5xl font-bold mb-4">Vanaja Reddy</h1>
      <p className="text-2xl mb-6">Frontend Developer | Java Developer</p>
      <a
        href="#projects"
        className="bg-white text-purple-600 font-bold py-2 px-4 rounded shadow hover:bg-gray-100"
      >
        View Portfolio
      </a>
    </section>
  );
};
