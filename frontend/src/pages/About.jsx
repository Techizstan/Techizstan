import { useEffect, useState } from "react";
import api from "../services/api.js";

const About = () => {
  const [about, setAbout] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAbout = async () => {
      try {
        const { data } = await api.get("/about");
        setAbout(data);
      } catch (err) {
        console.error("Failed to fetch about data:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchAbout();
  }, []);

  if (loading) {
    return (
      <section className="container py-20 text-center">
        <p>Loading...</p>
      </section>
    );
  }

  if (!about) {
    return (
      <section className="container py-20 text-center">
        <h2 className="text-3xl font-bold mb-6">About Me</h2>
        <p className="text-white/80">Content not available. Please check back later.</p>
      </section>
    );
  }

  return (
    <section className="container py-20">
      <h2 className="text-4xl font-bold mb-8 text-center">About Me</h2>
      <div className="grid md:grid-cols-3 gap-10 items-center">
        <div className="md:col-span-1 flex justify-center">
          <img
            src={about.avatarUrl || 'https://placehold.co/400x400/334155/E2E8F0?text=Avatar'}
            alt="My Avatar"
            className="rounded-full w-64 h-64 object-cover shadow-lg border-4 border-gray-700"
          />
        </div>
        <div className="md:col-span-2">
          {about.location && (
            <p className="text-indigo-400 font-semibold mb-4">{about.location}</p>
          )}
          <p className="text-white/80 whitespace-pre-line leading-relaxed">
            {about.content}
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;