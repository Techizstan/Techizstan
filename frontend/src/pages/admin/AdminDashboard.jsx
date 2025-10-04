import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../services/api.js";
import { Briefcase, PenSquare, MessageSquare, ArrowRight, Award } from "lucide-react";

const StatCard = ({ title, value, icon, link }) => (
  <Link to={link} className="bg-gray-800 p-6 rounded-lg shadow-lg hover:bg-gray-700 transition-all group">
    <div className="flex justify-between items-start">
      <div>
        <p className="text-sm font-medium text-gray-400">{title}</p>
        <p className="text-3xl font-bold">{value}</p>
      </div>
      <div className="bg-gray-700 p-3 rounded-full group-hover:bg-indigo-600 transition-colors">
        {icon}
      </div>
    </div>
    <div className="mt-4 flex items-center gap-2 text-sm text-indigo-400">
      <span>Manage</span>
      <ArrowRight size={16} />
    </div>
  </Link>
);


const AdminDashboard = () => {
  const [stats, setStats] = useState({
    projects: 0,
    posts: 0,
    messages: 0,
    certifications: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [portfolioRes, blogRes, contactRes, certRes] = await Promise.all([
          api.get('/portfolio'),
          api.get('/blogs'),
          api.get('/contact'),
          api.get('/certifications'),
        ]);

        setStats({
          projects: portfolioRes.data.length,
          posts: blogRes.data.length,
          messages: contactRes.data.length,
          certifications: certRes.data.length,
        });

      } catch (error) {
        console.error("Failed to fetch dashboard stats", error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return <p>Loading dashboard...</p>
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Portfolio Projects" 
          value={stats.projects} 
          link="/admin/portfolio"
          icon={<Briefcase size={24} className="text-gray-300" />}
        />
        <StatCard 
          title="Blog Posts" 
          value={stats.posts} 
          link="/admin/blog"
          icon={<PenSquare size={24} className="text-gray-300" />}
        />
         <StatCard 
          title="Certifications" 
          value={stats.certifications} 
          link="/admin/certification"
          icon={<Award size={24} className="text-gray-300" />}
        />
        <StatCard 
          title="Contact Messages" 
          value={stats.messages} 
          link="/admin/contact"
          icon={<MessageSquare size={24} className="text-gray-300" />}
        />
      </div>
    </div>
  );
};

export default AdminDashboard;

