import { useEffect, useState } from "react";
import api from "../../services/api.js";
// ✅ CORRECTED IMPORT PATH
import { toast, ToastContainer } from "../../components/Toast.jsx";

const AdminAbout = () => {
  const [about, setAbout] = useState({
    content: "",
    avatarUrl: "",
    location: "",
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAbout = async () => {
      setLoading(true);
      try {
        const { data } = await api.get("/about");
        if (data) {
          setAbout(data);
        }
      } catch (err) {
        console.error("Failed to fetch about data:", err);
        toast.error("Failed to load about data.");
      } finally {
        setLoading(false);
      }
    };
    fetchAbout();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setAbout((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      await api.post("/about", about); // Upsert endpoint
      toast.success("About section updated successfully!");
    } catch (err) {
      console.error("Failed to save about data:", err);
      toast.error("Failed to save. Please try again.");
    }
  };

  if (loading) return <p className="text-center">Loading...</p>;

  return (
    <>
      <ToastContainer />
      <h1 className="text-3xl font-bold mb-6">Manage About Section</h1>
      <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label htmlFor="avatarUrl" className="block text-sm font-medium text-gray-300 mb-1">
              Avatar Image URL
            </label>
            <input
              id="avatarUrl"
              name="avatarUrl"
              type="text"
              placeholder="https://example.com/image.png"
              className="w-full bg-gray-700 border-gray-600 text-white rounded-md p-2 focus:ring-indigo-500 focus:border-indigo-500"
              value={about.avatarUrl || ""}
              onChange={handleChange}
            />
          </div>
          <div>
            <label htmlFor="location" className="block text-sm font-medium text-gray-300 mb-1">
              Location
            </label>
            <input
              id="location"
              name="location"
              type="text"
              placeholder="City, Country"
              className="w-full bg-gray-700 border-gray-600 text-white rounded-md p-2 focus:ring-indigo-500 focus:border-indigo-500"
              value={about.location || ""}
              onChange={handleChange}
            />
          </div>
          <div>
            <label htmlFor="content" className="block text-sm font-medium text-gray-300 mb-1">
              Main Content
            </label>
            <textarea
              id="content"
              name="content"
              placeholder="Tell everyone a little bit about yourself..."
              className="w-full bg-gray-700 border-gray-600 text-white rounded-md p-2 h-48 focus:ring-indigo-500 focus:border-indigo-500"
              rows="6"
              value={about.content || ""}
              onChange={handleChange}
            />
          </div>
          <button
            type="submit"
            className="px-6 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors"
          >
            Save Changes
          </button>
        </form>
      </div>
    </>
  );
};

export default AdminAbout;

