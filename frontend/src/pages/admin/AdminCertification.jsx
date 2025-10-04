import { useEffect, useState } from "react";
import api from "../../services/api.js";
import { toast, ToastContainer } from "../../components/Toast.jsx";
import { Plus, Edit, Trash2 } from 'lucide-react';

const AdminCertifications = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentItem, setCurrentItem] = useState({
    name: "",
    issuer: "",
    date: "",
    imageUrl: "",
    verifyUrl: "",
  });
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    setLoading(true);
    try {
      const { data } = await api.get("/certifications");
      setItems(data);
    } catch (err) {
      toast.error("Failed to load certifications.");
    } finally {
      setLoading(false);
    }
  };
  
  const openModalForCreate = () => {
    setIsEditing(false);
    setCurrentItem({ name: "", issuer: "", date: "", imageUrl: "", verifyUrl: "" });
    setIsModalOpen(true);
  };

  const openModalForEdit = (item) => {
    setIsEditing(true);
    setCurrentItem(item);
    setIsModalOpen(true);
  };

  const handleModalClose = () => setIsModalOpen(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCurrentItem((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isEditing) {
        await api.put(`/certifications/${currentItem._id}`, currentItem);
        toast.success("Certification updated!");
      } else {
        await api.post("/certifications", currentItem);
        toast.success("Certification added!");
      }
      fetchItems();
      handleModalClose();
    } catch (err) {
      toast.error("Failed to save certification.");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this certification?")) {
      try {
        await api.delete(`/certifications/${id}`);
        toast.success("Certification deleted!");
        fetchItems();
      } catch (err) {
        toast.error("Failed to delete certification.");
      }
    }
  };

  return (
    <>
      <ToastContainer />
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Manage Certifications</h1>
        <button onClick={openModalForCreate} className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 flex items-center gap-2">
          <Plus size={18} /> Add Certification
        </button>
      </div>

      {loading ? <p>Loading...</p> : (
        <div className="bg-gray-800 p-4 rounded-lg shadow-lg">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((item) => (
              <div key={item._id} className="bg-gray-700 rounded-lg p-4 flex flex-col justify-between">
                <div>
                  <img src={item.imageUrl || 'https://placehold.co/600x400/334155/E2E8F0?text=Cert'} alt={item.name} className="w-full h-40 object-contain p-2 rounded mb-3"/>
                  <h3 className="font-bold text-lg">{item.name}</h3>
                  <p className="text-sm text-gray-300">Issued by: {item.issuer}</p>
                  <p className="text-sm text-gray-400">Date: {item.date}</p>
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
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4">
          <div className="bg-gray-800 p-8 rounded-lg shadow-2xl w-full max-w-lg">
            <h2 className="text-2xl font-bold mb-4">{isEditing ? "Edit Certification" : "Add New Certification"}</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input name="name" value={currentItem.name} onChange={handleChange} placeholder="Certification Name" className="w-full bg-gray-700 p-2 rounded-md" required />
              <input name="issuer" value={currentItem.issuer} onChange={handleChange} placeholder="Issuing Body (e.g., Google, Coursera)" className="w-full bg-gray-700 p-2 rounded-md" required/>
              <input name="date" value={currentItem.date} onChange={handleChange} placeholder="Date Issued (e.g., Jan 2024)" className="w-full bg-gray-700 p-2 rounded-md" />
              <input name="imageUrl" value={currentItem.imageUrl} onChange={handleChange} placeholder="Image/Badge URL" className="w-full bg-gray-700 p-2 rounded-md" />
              <input name="verifyUrl" value={currentItem.verifyUrl} onChange={handleChange} placeholder="Verification Link" className="w-full bg-gray-700 p-2 rounded-md" />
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

export default AdminCertifications;
