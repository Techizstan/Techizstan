import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../services/api.js';

export default function BlogPost() {
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const { id } = useParams(); // Gets the post ID from the URL

  useEffect(() => {
    const fetchPost = async () => {
      setLoading(true);
      try {
        const { data } = await api.get(`/blogs/${id}`);
        setPost(data);
      } catch (err) {
        console.error("Failed to fetch post:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchPost();
  }, [id]);
  
  const formatDate = (dateString) => new Date(dateString).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

  if (loading) return <p className="text-center py-20">Loading post...</p>;
  if (!post) return <p className="text-center py-20">Post not found.</p>;

  return (
    <article className='container max-w-3xl mx-auto py-20'>
      <Link to="/blog" className="text-indigo-400 hover:underline mb-4 inline-block">← Back to Blog</Link>
      <h1 className='text-4xl lg:text-5xl font-extrabold mb-2'>{post.title}</h1>
      <p className="text-gray-400 mb-6">Published on {formatDate(post.publishedAt)} by {post.author}</p>
      
      {post.image && <img src={post.image} alt={post.title} className="w-full h-auto rounded-lg shadow-lg mb-8" />}
      
      <div className="prose prose-invert lg:prose-xl max-w-none text-gray-300 whitespace-pre-line">
        {post.content}
      </div>

       {post.tags && post.tags.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-8">
          {post.tags.map(tag => (
            <span key={tag} className="bg-gray-700 text-xs text-gray-300 px-2 py-1 rounded-full">{tag}</span>
          ))}
        </div>
      )}
    </article>
  );
}
