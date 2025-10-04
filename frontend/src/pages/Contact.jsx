import { useState } from 'react';
import api from '../services/api.js';
import { toast, ToastContainer } from '../components/Toast.jsx';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post('/contact', formData);
      toast.success('Message sent successfully! I will get back to you soon.');
      setFormData({ name: '', email: '', message: '' }); // Clear form
    } catch (err) {
      console.error("Failed to send message:", err);
      toast.error('Failed to send message. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <ToastContainer />
      <section className='container py-20'>
        <div className="max-w-2xl mx-auto text-center">
          <h2 className='text-4xl font-bold mb-4'>Get in Touch</h2>
          <p className="text-gray-400 mb-8">
            Have a question or want to work together? Fill out the form below and I'll get back to you as soon as possible.
          </p>
        </div>
        <form onSubmit={handleSubmit} className='max-w-lg mx-auto bg-gray-800/50 p-8 rounded-lg shadow-lg'>
          <div className="mb-4">
            <label htmlFor="name" className="block text-gray-300 mb-2">Your Name</label>
            <input 
              id="name" 
              name='name' 
              value={formData.name}
              onChange={handleChange}
              required 
              className='w-full p-3 rounded bg-gray-700 border border-gray-600 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500' 
              placeholder='John Doe' 
            />
          </div>
          <div className="mb-4">
            <label htmlFor="email" className="block text-gray-300 mb-2">Email Address</label>
            <input 
              id="email" 
              name='email' 
              type='email' 
              value={formData.email}
              onChange={handleChange}
              required 
              className='w-full p-3 rounded bg-gray-700 border border-gray-600 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500' 
              placeholder='you@example.com' 
            />
          </div>
          <div className="mb-6">
            <label htmlFor="message" className="block text-gray-300 mb-2">Message</label>
            <textarea 
              id="message" 
              name='message' 
              rows='6' 
              value={formData.message}
              onChange={handleChange}
              required 
              className='w-full p-3 rounded bg-gray-700 border border-gray-600 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500' 
              placeholder='Your message here...' 
            />
          </div>
          <button 
            type="submit"
            disabled={loading}
            className='w-full px-4 py-3 bg-indigo-600 text-white font-semibold rounded-md hover:bg-indigo-700 transition-colors disabled:bg-indigo-400'
          >
            {loading ? 'Sending...' : 'Send Message'}
          </button>
        </form>
      </section>
    </>
  );
}
