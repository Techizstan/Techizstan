import { Link } from 'react-router-dom';

export default function ProjectCard({ item }) {
  return (
    <article className='bg-gray-800/50 p-4 rounded-lg shadow-md transition hover:bg-gray-800 flex flex-col'>
      <img 
        src={item.image || 'https://placehold.co/400x200/334155/E2E8F0?text=Project'} 
        alt={item.title} 
        className='w-full h-40 object-cover rounded mb-4' 
      />
      <div className="flex flex-col flex-grow">
        <h3 className='font-bold text-xl mb-1'>{item.title}</h3>
        <p className='text-sm text-gray-400 mb-3'>{item.category}</p>
        <p className='text-sm text-gray-300 flex-grow'>{item.description}</p>
        {/* Update <a> to <Link> */}
        <Link to={`/projects/${item._id}`} className='inline-block mt-4 text-indigo-400 font-semibold hover:underline'>
          View Details →
        </Link>
      </div>
    </article>
  );
}
