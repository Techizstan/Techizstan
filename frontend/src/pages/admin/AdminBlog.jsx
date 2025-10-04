import { useEffect, useState } from "react";
import api from "../../services/api.js";
import { toast, ToastContainer } from "../../components/Toast.jsx";
import { Plus, Edit, Trash2 } from 'lucide-react';

const AdminBlog = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentPost, setCurrentPost] = useState({
    title: "",
    summary: "",
    content: "",
    image: "",
    tags: "", // Using a string for easier form handling
  });
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    setLoading(true);
    try {
      const { data } = await api.get("/blogs");
      setPosts(data);
    } catch (err) {
      console.error("Failed to fetch posts:", err);
      toast.error("Failed to load blog posts.");
    } finally {
      setLoading(false);
    }
  };
  
  const openModalForCreate = () => {
    setIsEditing(false);
    setCurrentPost({ title: "", summary: "", content: "", image: "", tags: "" });
    setIsModalOpen(true);
  };

  const openModalForEdit = (post) => {
    setIsEditing(true);
    // Convert tags array back to a comma-separated string for the form
    setCurrentPost({ ...post, tags: post.tags.join(', ') });
    setIsModalOpen(true);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCurrentPost((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Convert tags string back to an array
    const postData = {
      ...currentPost,
      tags: currentPost.tags.split(',').map(tag => tag.trim()).filter(Boolean)
    };

    try {
      if (isEditing) {
        await api.put(`/blogs/${currentPost._id}`, postData);
        toast.success("Post updated successfully!");
      } else {
        await api.post("/blogs", postData);
        toast.success("Post created successfully!");
      }
      fetchPosts(); // Refresh list
      handleModalClose();
    } catch (err) {
      console.error("Failed to save post:", err);
      toast.error("Failed to save. Please try again.");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this post?")) {
      try {
        await api.delete(`/blogs/${id}`);
        toast.success("Post deleted successfully!");
        fetchPosts(); // Refresh list
      } catch (err) {
        console.error("Failed to delete post:", err);
        toast.error("Failed to delete. Please try again.");
      }
    }
  };
  
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric', month: 'long', day: 'numeric'
    });
  };

  return (
    <>
      <ToastContainer />
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Manage Blog</h1>
        <button
          onClick={openModalForCreate}
          className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 transition-colors flex items-center gap-2"
        >
          <Plus size={18} />
          New Post
        </button>
      </div>

      {loading ? <p>Loading posts...</p> : (
        <div className="bg-gray-800 rounded-lg shadow-lg">
          <ul className="divide-y divide-gray-700">
            {posts.map((post) => (
              <li key={post._id} className="p-4 flex justify-between items-center">
                <div>
                  <h3 className="font-bold text-lg">{post.title}</h3>
                  <p className="text-sm text-gray-400">Published on {formatDate(post.publishedAt)}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={() => openModalForEdit(post)} className="p-2 text-blue-400 hover:text-blue-300"><Edit size={18}/></button>
                  <button onClick={() => handleDelete(post._id)} className="p-2 text-red-400 hover:text-red-300"><Trash2 size={18}/></button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}

      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4">
          <div className="bg-gray-800 p-8 rounded-lg shadow-2xl w-full max-w-2xl">
            <h2 className="text-2xl font-bold mb-4">{isEditing ? "Edit Post" : "Create New Post"}</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input name="title" value={currentPost.title} onChange={handleChange} placeholder="Post Title" className="w-full bg-gray-700 p-2 rounded-md" required />
              <input name="summary" value={currentPost.summary} onChange={handleChange} placeholder="Short Summary" className="w-full bg-gray-700 p-2 rounded-md" />
              <textarea name="content" value={currentPost.content} onChange={handleChange} placeholder="Main Content (Markdown supported)" className="w-full bg-gray-700 p-2 rounded-md h-48" rows="8" required></textarea>
              <input name="image" value={currentPost.image} onChange={handleChange} placeholder="Header Image URL" className="w-full bg-gray-700 p-2 rounded-md" />
              <input name="tags" value={currentPost.tags} onChange={handleChange} placeholder="Tags (comma-separated)" className="w-full bg-gray-700 p-2 rounded-md" />
              <div className="flex justify-end gap-4 mt-6">
                <button type="button" onClick={handleModalClose} className="px-4 py-2 bg-gray-600 rounded-md hover:bg-gray-500">Cancel</button>
                <button type="submit" className="px-4 py-2 bg-indigo-600 rounded-md hover:bg-indigo-700">Save Post</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default AdminBlog;
