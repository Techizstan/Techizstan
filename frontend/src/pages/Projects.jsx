import { useEffect, useState } from 'react';
import ProjectCard from '../components/ProjectCard';
import api from '../services/api.js';

export default function Projects() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPortfolio = async () => {
      setLoading(true);
      try {
        const { data } = await api.get('/portfolio');
        setItems(data);
      } catch (err) {
        console.error("Failed to fetch portfolio:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchPortfolio();
  }, []);

  return (
    <section className='container py-20'>
      <h2 className='text-4xl font-bold mb-8 text-center'>My Work</h2>
      
      {loading ? <p className="text-center">Loading projects...</p> : (
         <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-8'>
          {items.length > 0 ? items.map(it => <ProjectCard key={it._id} item={it} />)
          : <p className="col-span-full text-center text-gray-400">No projects have been added yet.</p>}
        </div>
      )}
     
    </section>
  );
}
