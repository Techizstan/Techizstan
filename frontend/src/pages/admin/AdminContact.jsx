import { useEffect, useState } from "react";
import api from "../../services/api.js";
import { toast, ToastContainer } from "../../components/Toast.jsx";
import { Trash2, Mail } from 'lucide-react';

const AdminContact = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMessages();
  }, []);

  const fetchMessages = async () => {
    setLoading(true);
    try {
      const { data } = await api.get("/contact");
      setMessages(data);
    } catch (err) {
      console.error("Failed to fetch messages:", err);
      toast.error("Failed to load messages.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this message?")) {
      try {
        await api.delete(`/contact/${id}`);
        toast.success("Message deleted successfully!");
        fetchMessages(); // Refresh the list
      } catch (err) {
        console.error("Failed to delete message:", err);
        toast.error("Failed to delete message.");
      }
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString('en-US', {
      year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
    });
  };

  return (
    <>
      <ToastContainer />
      <h1 className="text-3xl font-bold mb-6">Contact Messages</h1>

      {loading ? <p>Loading messages...</p> : (
        <div className="bg-gray-800 rounded-lg shadow-lg">
          <ul className="divide-y divide-gray-700">
            {messages.length > 0 ? messages.map((msg) => (
              <li key={msg._id} className="p-4 space-y-2">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-semibold text-lg">{msg.name}</p>
                    <a href={`mailto:${msg.email}`} className="text-sm text-indigo-400 hover:underline">{msg.email}</a>
                  </div>
                  <div className="flex items-center gap-4">
                    <p className="text-xs text-gray-400">{formatDate(msg.createdAt)}</p>
                    <button onClick={() => handleDelete(msg._id)} className="p-2 text-red-400 hover:text-red-300">
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
                <p className="text-gray-300 bg-gray-700/50 p-3 rounded-md">{msg.message}</p>
              </li>
            )) : (
              <p className="p-4 text-center text-gray-400">No messages yet.</p>
            )}
          </ul>
        </div>
      )}
    </>
  );
};

export default AdminContact;
