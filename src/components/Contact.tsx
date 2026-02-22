import { motion } from 'framer-motion';
import { Mail, MapPin, Phone, Send } from 'lucide-react';
import React, { useState } from 'react';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Add form submission logic here
    alert('Thank you for your message! I will get back to you soon.');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-3xl font-bold text-slate-900 sm:text-4xl"
          >
            Get In Touch
          </motion.h2>
          <p className="mt-4 text-xl text-slate-500 max-w-2xl mx-auto">
            Have a project in mind or just want to say hello? I'd love to hear from you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-2xl shadow-lg p-8"
          >
            <h3 className="text-2xl font-bold text-slate-900 mb-6">Send Me a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-slate-700">
                  Name
                </label>
                <input
                  type="text"
                  name="name"
                  id="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="mt-1 block w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                  placeholder="Your Name"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-700">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  id="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="mt-1 block w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-slate-700">
                  Message
                </label>
                <textarea
                  name="message"
                  id="message"
                  rows={4}
                  required
                  value={formData.message}
                  onChange={handleChange}
                  className="mt-1 block w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                  placeholder="How can I help you?"
                />
              </div>
              <button
                type="submit"
                className="w-full flex items-center justify-center px-8 py-4 border border-transparent text-base font-medium rounded-lg text-white bg-indigo-600 hover:bg-indigo-700 md:text-lg transition-colors"
              >
                Send Message
                <Send className="ml-2 h-5 w-5" />
              </button>
            </form>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-8 flex flex-col justify-center"
          >
            <div className="bg-white rounded-2xl shadow-md p-8 flex items-start gap-4">
              <div className="bg-indigo-50 p-3 rounded-lg text-indigo-600">
                <Mail className="h-6 w-6" />
              </div>
              <div>
                <h4 className="text-lg font-bold text-slate-900">Email</h4>
                <p className="text-slate-600 mt-1">contact@portfolio.com</p>
                <p className="text-sm text-slate-500 mt-1">Mon-Fri 9am-6pm</p>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-md p-8 flex items-start gap-4">
              <div className="bg-indigo-50 p-3 rounded-lg text-indigo-600">
                <Phone className="h-6 w-6" />
              </div>
              <div>
                <h4 className="text-lg font-bold text-slate-900">Phone</h4>
                <p className="text-slate-600 mt-1">+1 (555) 123-4567</p>
                <p className="text-sm text-slate-500 mt-1">Available for calls</p>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-md p-8 flex items-start gap-4">
              <div className="bg-indigo-50 p-3 rounded-lg text-indigo-600">
                <MapPin className="h-6 w-6" />
              </div>
              <div>
                <h4 className="text-lg font-bold text-slate-900">Location</h4>
                <p className="text-slate-600 mt-1">San Francisco, CA</p>
                <p className="text-sm text-slate-500 mt-1">Remote friendly</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
