import React from "react";

export const Contact = () => {
  return (
    <section className="py-20 px-8 bg-gray-200" id="contact">
      <h2 className="text-3xl font-bold mb-8 text-center">Contact Me</h2>
      <form className="max-w-xl mx-auto flex flex-col gap-4">
        <input type="text" placeholder="Name" className="p-3 rounded border" />
        <input type="email" placeholder="Email" className="p-3 rounded border" />
        <textarea placeholder="Message" className="p-3 rounded border" rows="5"></textarea>
        <button
          type="submit"
          className="bg-purple-500 text-white py-3 rounded font-bold hover:bg-purple-600 transition"
        >
          Send Message
        </button>
      </form>
    </section>
  );
};
