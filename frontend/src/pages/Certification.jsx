import { useEffect, useState } from 'react';
import api from '../services/api.js';
import { ExternalLink } from 'lucide-react';

const CertificationCard = ({ item }) => (
  <div className="bg-gray-800/50 rounded-lg shadow-lg overflow-hidden group">
    <div className="h-48 bg-gray-700 flex items-center justify-center">
       <img 
        src={item.imageUrl || 'https://placehold.co/600x400/334155/E2E8F0?text=Certificate'} 
        alt={item.name}
        className="object-contain h-full w-full p-4"
      />
    </div>
    <div className="p-6">
      <h3 className="font-bold text-xl mb-1">{item.name}</h3>
      <p className="text-gray-400 text-sm">Issued by: {item.issuer}</p>
      <p className="text-gray-400 text-sm">Date: {item.date}</p>
      {item.verifyUrl && (
        <a 
          href={item.verifyUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 mt-4 text-indigo-400 font-semibold hover:underline"
        >
          Verify Credential <ExternalLink size={16} />
        </a>
      )}
    </div>
  </div>
);


export default function Certifications() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchItems = async () => {
      setLoading(true);
      try {
        const { data } = await api.get('/certifications');
        setItems(data);
      } catch (err) {
        console.error("Failed to fetch certifications:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchItems();
  }, []);

  return (
    <section className='container py-20'>
      <h2 className='text-4xl font-bold mb-8 text-center'>Certifications & Credentials</h2>
      {loading ? <p className="text-center">Loading...</p> : (
         <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-8'>
          {items.length > 0 ? items.map(it => <CertificationCard key={it._id} item={it} />)
          : <p className="col-span-full text-center text-gray-400">No certifications have been added yet.</p>}
        </div>
      )}
    </section>
  );
}
