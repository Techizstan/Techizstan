import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../services/api.js';
import { ExternalLink } from 'lucide-react';

export default function ProjectPage() {
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const { id } = useParams(); // Gets the project ID from the URL

  useEffect(() => {
    const fetchProject = async () => {
      setLoading(true);
      try {
        const { data } = await api.get(`/portfolio/${id}`);
        setProject(data);
      } catch (err) {
        console.error("Failed to fetch project:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProject();
  }, [id]);

  if (loading) return <p className="text-center py-20">Loading project...</p>;
  if (!project) return <p className="text-center py-20">Project not found.</p>;

  return (
    <section className='container max-w-4xl mx-auto py-20'>
      <Link to="/projects" className="text-indigo-400 hover:underline mb-4 inline-block">← Back to Projects</Link>
      <img src={project.image || 'https://placehold.co/1200x600/334155/E2E8F0?text=Project'} alt={project.title} className="w-full h-auto rounded-lg shadow-lg mb-8" />
      
      <h1 className='text-4xl lg:text-5xl font-extrabold mb-2'>{project.title}</h1>
      <p className="text-gray-400 mb-6">{project.category}</p>
      
      <p className="text-gray-300 leading-relaxed mb-8">{project.description}</p>

      {project.link && (
        <a 
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className='inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-md font-semibold hover:bg-indigo-700 transition-all'
        >
          View Live Project <ExternalLink size={20} />
        </a>
      )}
    </section>
  );
}
