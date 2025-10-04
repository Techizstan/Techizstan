import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom'; // Make sure Link is imported
import api from '../services/api.js';

export default function Blog() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      setLoading(true);
      try {
        const { data } = await api.get('/blogs');
        setPosts(data);
      } catch (err) {
        console.error("Failed to fetch posts:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchPosts();
  }, []);

  const formatDate = (dateString) => new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric', month: 'long', day: 'numeric'
  });

  return (
    <section className='container py-20'>
      <h2 className='text-4xl font-bold mb-8 text-center'>From the Blog</h2>
      
      {loading ? <p className="text-center">Loading posts...</p> : (
        <div className='max-w-3xl mx-auto'>
          {posts.length > 0 ? (
            <ul className='space-y-10'>
              {posts.map(post => (
                <li key={post._id} className="bg-gray-800/50 p-6 rounded-lg shadow-md transition hover:bg-gray-800">
                  <p className="text-sm text-gray-400 mb-1">{formatDate(post.publishedAt)}</p>
                  <h3 className='font-bold text-2xl text-indigo-400 mb-2'>{post.title}</h3>
                  <p className='text-gray-300 mb-4'>{post.summary}</p>
                   {post.tags && post.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-4">
                      {post.tags.map(tag => <span key={tag} className="bg-gray-700 text-xs text-gray-300 px-2 py-1 rounded-full">{tag}</span>)}
                    </div>
                  )}
                  {/* ✅ This now uses a functional Link component */}
                  <Link to={`/blog/${post._id}`} className="font-semibold text-white hover:underline">Read More →</Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-center text-gray-400">No blog posts have been published yet.</p>
          )}
        </div>
      )}
    </section>
  );
}

