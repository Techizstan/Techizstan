import { useEffect, useState } from 'react';
import api from '../services/api.js';
import { Download } from 'lucide-react';

export default function Resume() {
  const [resume, setResume] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchResume = async () => {
      setLoading(true);
      try {
        const { data } = await api.get('/resume');
        setResume(data);
      } catch (err) {
        console.error("Failed to fetch resume:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchResume();
  }, []);

  if (loading) return <p className="text-center py-20">Loading Resume...</p>;

  if (!resume) return <p className="text-center py-20">Resume content is not available yet.</p>;

  return (
    <section className='container py-20 max-w-4xl mx-auto'>
      <div className="flex justify-between items-start mb-8">
        <div>
          <h1 className='text-5xl font-extrabold'>{resume.name}</h1>
          <h2 className='text-2xl text-indigo-400 font-semibold mt-1'>{resume.title}</h2>
          <a href={`mailto:${resume.email}`} className="text-gray-300 hover:underline">{resume.email}</a>
        </div>
        {resume.pdfUrl && (
          <a 
            href={resume.pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className='bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 transition-colors flex items-center gap-2'
          >
            <Download size={18} />
            Download PDF
          </a>
        )}
      </div>

      <div className="space-y-12">
        {/* Summary */}
        <div>
          <h3 className="text-2xl font-bold border-b-2 border-indigo-500 pb-2 mb-4">Professional Summary</h3>
          <p className="text-gray-300 leading-relaxed">{resume.summary}</p>
        </div>

        {/* Skills */}
        {resume.skills && resume.skills.length > 0 && (
          <div>
            <h3 className="text-2xl font-bold border-b-2 border-indigo-500 pb-2 mb-4">Skills</h3>
            <div className="flex flex-wrap gap-2">
              {resume.skills.map(skill => (
                <span key={skill} className="bg-gray-700 text-indigo-300 px-3 py-1 rounded-full text-sm">{skill}</span>
              ))}
            </div>
          </div>
        )}

        {/* Experience */}
        {resume.experience && resume.experience.length > 0 && (
          <div>
            <h3 className="text-2xl font-bold border-b-2 border-indigo-500 pb-2 mb-4">Work Experience</h3>
            <div className="space-y-6">
              {resume.experience.map((exp, index) => (
                <div key={index}>
                  <div className="flex justify-between items-baseline">
                    <h4 className="text-xl font-semibold">{exp.role}</h4>
                    <p className="text-sm text-gray-400">{exp.period}</p>
                  </div>
                  <p className="text-lg text-gray-300">{exp.company}</p>
                  <p className="text-gray-400 mt-1">{exp.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Education */}
        {resume.education && resume.education.length > 0 && (
           <div>
            <h3 className="text-2xl font-bold border-b-2 border-indigo-500 pb-2 mb-4">Education</h3>
            <div className="space-y-4">
               {resume.education.map((edu, index) => (
                <div key={index}>
                  <div className="flex justify-between items-baseline">
                    <h4 className="text-xl font-semibold">{edu.school}</h4>
                    <p className="text-sm text-gray-400">{edu.period}</p>
                  </div>
                  <p className="text-lg text-gray-300">{edu.degree}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
