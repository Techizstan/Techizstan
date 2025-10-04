import { useEffect, useState } from "react";
import api from "../../services/api.js";
import { toast, ToastContainer } from "../../components/Toast.jsx";
import { Plus, Trash2 } from 'lucide-react';

const AdminResume = () => {
  const [resume, setResume] = useState(null);
  const [loading, setLoading] = useState(true);

  const emptyResume = {
    name: '', title: '', email: '', pdfUrl: '', summary: '',
    education: [], experience: [], skills: []
  };

  useEffect(() => {
    fetchResume();
  }, []);

  const fetchResume = async () => {
    setLoading(true);
    try {
      const { data } = await api.get("/resume");
      if (data) {
        // Ensure arrays exist, even if they are empty from the DB
        setResume({
          ...data,
          education: data.education || [],
          experience: data.experience || [],
          skills: data.skills || [],
        });
      } else {
        // If no resume exists in the DB, start with a blank one
        setResume(emptyResume);
      }
    } catch (err) {
      console.error("Failed to fetch resume:", err);
      // Also set a blank resume if the request fails (e.g., 404)
      setResume(emptyResume);
      toast.error("No resume found. You can create one now.");
    } finally {
      setLoading(false);
    }
  };

  const handleGeneralChange = (e) => {
    const { name, value } = e.target;
    setResume((prev) => ({ ...prev, [name]: value }));
  };

  const handleArrayChange = (e, index, section) => {
    const { name, value } = e.target;
    const updatedSection = [...resume[section]];
    updatedSection[index] = { ...updatedSection[index], [name]: value };
    setResume((prev) => ({ ...prev, [section]: updatedSection }));
  };
  
  const addArrayItem = (section) => {
    const newItem = section === 'experience' 
        ? { company: "", role: "", period: "", desc: "" }
        : { school: "", degree: "", period: "", desc: "" };
    setResume(prev => ({ ...prev, [section]: [...prev[section], newItem] }));
  };

  const removeArrayItem = (index, section) => {
    const updatedSection = resume[section].filter((_, i) => i !== index);
    setResume(prev => ({ ...prev, [section]: updatedSection }));
  };
  
  const handleSkillsChange = (e) => {
    const skillsArray = e.target.value.split(',').map(skill => skill.trim());
    setResume(prev => ({...prev, skills: skillsArray}));
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/resume", resume); // Upsert endpoint
      toast.success("Resume updated successfully!");
    } catch (err) {
      console.error("Failed to save resume:", err);
      toast.error("Failed to save. Please try again.");
    }
  };

  if (loading || !resume) return <p className="text-center py-20">Loading resume editor...</p>;

  return (
    <>
      <ToastContainer />
      <h1 className="text-3xl font-bold mb-6">Manage Resume</h1>
      <form onSubmit={handleSubmit} className="space-y-8">
        
        {/* General Info */}
        <div className="bg-gray-800 p-6 rounded-lg">
          <h2 className="text-xl font-semibold mb-4">General Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input name="name" value={resume.name || ''} onChange={handleGeneralChange} placeholder="Your Name" className="w-full bg-gray-700 p-2 rounded-md" />
            <input name="title" value={resume.title || ''} onChange={handleGeneralChange} placeholder="Your Title (e.g., Full-Stack Developer)" className="w-full bg-gray-700 p-2 rounded-md" />
            <input name="email" value={resume.email || ''} onChange={handleGeneralChange} placeholder="Contact Email" className="w-full bg-gray-700 p-2 rounded-md" />
            <input name="pdfUrl" value={resume.pdfUrl || ''} onChange={handleGeneralChange} placeholder="Link to downloadable PDF" className="w-full bg-gray-700 p-2 rounded-md" />
          </div>
           <textarea name="summary" value={resume.summary || ''} onChange={handleGeneralChange} placeholder="Professional Summary" className="w-full mt-4 bg-gray-700 p-2 rounded-md" rows="4"></textarea>
        </div>

        {/* Experience */}
        <div className="bg-gray-800 p-6 rounded-lg">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold">Work Experience</h2>
            <button type="button" onClick={() => addArrayItem('experience')} className="bg-indigo-600 px-3 py-1 rounded-md text-sm flex items-center gap-1"><Plus size={16}/> Add</button>
          </div>
          <div className="space-y-4">
            {resume.experience.map((exp, index) => (
              <div key={index} className="bg-gray-700 p-4 rounded-md space-y-2 relative">
                <input name="role" value={exp.role} onChange={(e) => handleArrayChange(e, index, 'experience')} placeholder="Role" className="w-full bg-gray-600 p-2 rounded-md"/>
                <input name="company" value={exp.company} onChange={(e) => handleArrayChange(e, index, 'experience')} placeholder="Company" className="w-full bg-gray-600 p-2 rounded-md"/>
                <input name="period" value={exp.period} onChange={(e) => handleArrayChange(e, index, 'experience')} placeholder="Period (e.g., 2021 - Present)" className="w-full bg-gray-600 p-2 rounded-md"/>
                <textarea name="desc" value={exp.desc} onChange={(e) => handleArrayChange(e, index, 'experience')} placeholder="Description of responsibilities" className="w-full bg-gray-600 p-2 rounded-md" rows={3}/>
                <button type="button" onClick={() => removeArrayItem(index, 'experience')} className="absolute top-2 right-2 p-1 text-red-400 hover:text-red-300"><Trash2 size={18}/></button>
              </div>
            ))}
          </div>
        </div>
        
        {/* Education */}
        <div className="bg-gray-800 p-6 rounded-lg">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold">Education</h2>
            <button type="button" onClick={() => addArrayItem('education')} className="bg-indigo-600 px-3 py-1 rounded-md text-sm flex items-center gap-1"><Plus size={16}/> Add</button>
          </div>
          <div className="space-y-4">
             {resume.education.map((edu, index) => (
              <div key={index} className="bg-gray-700 p-4 rounded-md space-y-2 relative">
                <input name="school" value={edu.school} onChange={(e) => handleArrayChange(e, index, 'education')} placeholder="School/University" className="w-full bg-gray-600 p-2 rounded-md"/>
                <input name="degree" value={edu.degree} onChange={(e) => handleArrayChange(e, index, 'education')} placeholder="Degree/Certificate" className="w-full bg-gray-600 p-2 rounded-md"/>
                <input name="period" value={edu.period} onChange={(e) => handleArrayChange(e, index, 'education')} placeholder="Period (e.g., 2017 - 2021)" className="w-full bg-gray-600 p-2 rounded-md"/>
                 <button type="button" onClick={() => removeArrayItem(index, 'education')} className="absolute top-2 right-2 p-1 text-red-400 hover:text-red-300"><Trash2 size={18}/></button>
              </div>
            ))}
          </div>
        </div>

        {/* Skills */}
        <div className="bg-gray-800 p-6 rounded-lg">
          <h2 className="text-xl font-semibold mb-4">Skills</h2>
          <textarea name="skills" value={(resume.skills || []).join(', ')} onChange={handleSkillsChange} placeholder="Enter skills separated by commas (e.g., React, Node.js, CSS)" className="w-full bg-gray-700 p-2 rounded-md" rows="3"></textarea>
        </div>

        <button type="submit" className="w-full px-6 py-3 bg-green-600 text-white font-bold rounded-md hover:bg-green-700 transition-colors text-lg">
          Save Full Resume
        </button>
      </form>
    </>
  );
};

export default AdminResume;

