import { useEffect, useState } from "react";
import api from "../../services/api.js";
import { toast, ToastContainer } from "../../components/Toast.jsx";
import { Plus, Edit, Trash2 } from 'lucide-react';

const AdminPortfolio = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentItem, setCurrentItem] = useState({
    title: "",
    description: "",
    image: "",
    category: "",
    link: "",
  });
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    fetchPortfolio();
  }, []);

  const fetchPortfolio = async () => {
    setLoading(true);
    try {
      const { data } = await api.get("/portfolio");
      setItems(data);
    } catch (err) {
      console.error("Failed to fetch portfolio:", err);
      toast.error("Failed to load portfolio items.");
    } finally {
      setLoading(false);
    }
  };
  
  const openModalForCreate = () => {
    setIsEditing(false);
    setCurrentItem({ title: "", description: "", image: "", category: "", link: "" });
    setIsModalOpen(true);
  };

  const openModalForEdit = (item) => {
    setIsEditing(true);
    setCurrentItem(item);
    setIsModalOpen(true);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCurrentItem((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isEditing) {
        await api.put(`/portfolio/${currentItem._id}`, currentItem);
        toast.success("Project updated successfully!");
      } else {
        await api.post("/portfolio", currentItem);
        toast.success("Project added successfully!");
      }
      fetchPortfolio(); // Refresh list
      handleModalClose();
    } catch (err) {
      console.error("Failed to save project:", err);
      toast.error("Failed to save. Please try again.");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this project?")) {
      try {
        await api.delete(`/portfolio/${id}`);
        toast.success("Project deleted successfully!");
        fetchPortfolio(); // Refresh list
      } catch (err) {
        console.error("Failed to delete project:", err);
        toast.error("Failed to delete. Please try again.");
      }
    }
  };

  return (
    <>
      <ToastContainer />
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Manage Portfolio</h1>
        <button
          onClick={openModalForCreate}
          className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 transition-colors flex items-center gap-2"
        >
          <Plus size={18} />
          Add Project
        </button>
      </div>

      {loading ? <p>Loading projects...</p> : (
        <div className="bg-gray-800 p-4 rounded-lg shadow-lg">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((item) => (
              <div key={item._id} className="bg-gray-700 rounded-lg p-4 flex flex-col justify-between">
                <div>
                  <img src={item.image || 'https://placehold.co/600x400/334155/E2E8F0?text=Project'} alt={item.title} className="w-full h-40 object-cover rounded mb-3"/>
                  <h3 className="font-bold text-lg">{item.title}</h3>
                  <p className="text-sm text-gray-300 mb-2">{item.category}</p>
                  <p className="text-sm text-gray-400">{item.description}</p>
                </div>
                <div className="flex justify-end gap-2 mt-4">
                  <button onClick={() => openModalForEdit(item)} className="p-2 text-blue-400 hover:text-blue-300"><Edit size={18}/></button>
                  <button onClick={() => handleDelete(item._id)} className="p-2 text-red-400 hover:text-red-300"><Trash2 size={18}/></button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
          <div className="bg-gray-800 p-8 rounded-lg shadow-2xl w-full max-w-lg">
            <h2 className="text-2xl font-bold mb-4">{isEditing ? "Edit Project" : "Add New Project"}</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input name="title" value={currentItem.title} onChange={handleChange} placeholder="Title" className="w-full bg-gray-700 p-2 rounded-md" required />
              <input name="category" value={currentItem.category} onChange={handleChange} placeholder="Category (e.g., Web App)" className="w-full bg-gray-700 p-2 rounded-md" />
              <textarea name="description" value={currentItem.description} onChange={handleChange} placeholder="Description" className="w-full bg-gray-700 p-2 rounded-md" rows="3"></textarea>
              <input name="image" value={currentItem.image} onChange={handleChange} placeholder="Image URL" className="w-full bg-gray-700 p-2 rounded-md" />
              <input name="link" value={currentItem.link} onChange={handleChange} placeholder="Project Link (e.g., https://...)" className="w-full bg-gray-700 p-2 rounded-md" />
              <div className="flex justify-end gap-4 mt-6">
                <button type="button" onClick={handleModalClose} className="px-4 py-2 bg-gray-600 rounded-md hover:bg-gray-500">Cancel</button>
                <button type="submit" className="px-4 py-2 bg-indigo-600 rounded-md hover:bg-indigo-700">Save</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default AdminPortfolio;
