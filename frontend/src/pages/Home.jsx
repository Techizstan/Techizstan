import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api.js';
import ProjectCard from '../components/ProjectCard';
import { ArrowRight, Mail } from 'lucide-react';

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [homeData, setHomeData] = useState({
    resume: null,
    about: null,
    projects: [],
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [resumeRes, aboutRes, portfolioRes] = await Promise.all([
          api.get('/resume'),
          api.get('/about'),
          api.get('/portfolio'),
        ]);

        setHomeData({
          resume: resumeRes.data,
          about: aboutRes.data,
          // ✅ This check ensures projects is always an array
          projects: Array.isArray(portfolioRes.data) ? portfolioRes.data.slice(0, 3) : [],
        });
      } catch (error) {
        console.error("Failed to fetch homepage data", error);
        // On error, ensure projects is an empty array to prevent crashes
        setHomeData(prev => ({ ...prev, projects: [] }));
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return <div className="text-center py-40">Loading your portfolio...</div>;
  }

  const { resume, about, projects } = homeData;

  return (
    <div className="space-y-24 md:space-y-32 pb-20">
      {/* Hero Section */}
      <section className='container pt-20'>
        <div className='grid md:grid-cols-2 gap-8 items-center'>
          <div>
            <h1 className='text-5xl lg:text-6xl font-extrabold'>
              Hi, I’m <span className='text-indigo-400'>{resume?.name || 'Your Name'}</span>
            </h1>
            <h2 className="text-xl lg:text-2xl text-gray-300 mt-2">{resume?.title || 'Professional Title'}</h2>
            <p className='mt-6 text-lg text-gray-400'>
              {about?.content ? about.content.substring(0, 150) + '...' : 'A brief summary about you will appear here once you update the "About" section in your admin panel.'}
            </p>
            <div className='mt-8 flex flex-wrap gap-4'>
              <Link to='/projects' className='px-6 py-3 bg-indigo-600 text-white rounded-md font-semibold hover:bg-indigo-700 transition-all flex items-center gap-2'>
                See My Work
                <ArrowRight size={20} />
              </Link>
              <Link to='/resume' className='px-6 py-3 border border-gray-700 rounded-md hover:bg-gray-800 transition-all'>
                View Full Resume
              </Link>
            </div>
          </div>
          <div className='bg-gray-800/50 p-6 rounded-lg shadow-lg border border-gray-700 hidden md:block'>
            <h3 className="font-bold text-lg mb-4">Open to Opportunities</h3>
            <p className="text-gray-400">Feel free to reach out for collaborations or full-time positions.</p>
            <a href={`mailto:${resume?.email}`} className='flex items-center gap-2 mt-4 text-indigo-400 hover:underline'>
              <Mail size={18} />
              {resume?.email || 'your-email@example.com'}
            </a>
          </div>
        </div>
      </section>

      {/* Featured Projects Section */}
      {projects.length > 0 && (
        <section className='container'>
          <h2 className='text-3xl font-bold mb-8 text-center'>Featured Projects</h2>
          <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-8'>
            {projects.map(it => <ProjectCard key={it._id} item={it} />)}
          </div>
          <div className="text-center mt-12">
            <Link to="/projects" className="font-semibold text-indigo-400 hover:underline">
              View All Projects →
            </Link>
          </div>
        </section>
      )}
    </div>
  );
}

