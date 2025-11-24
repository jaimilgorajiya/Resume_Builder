import React from 'react';
import { User, Mail, Phone, MapPin, Linkedin, Github, Globe } from 'lucide-react';

const PersonalInfoForm = ({ data, contactData, onChange, onContactChange }) => {
  const handleChange = (field, value) => {
    onChange({ [field]: value }, value);
  };

  const handleContactChange = (field, value) => {
    onContactChange({ [field]: value }, value);
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
      <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2">
        <User className="text-violet-600" size={24} />
        Personal Information
      </h2>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            Full Name
          </label>
          <input
            type="text"
            value={data?.fullName || ''}
            onChange={(e) => handleChange('fullName', e.target.value)}
            className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-violet-500 focus:border-transparent outline-none transition-all"
            placeholder="John Doe"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            Professional Title
          </label>
          <input
            type="text"
            value={data?.designation || ''}
            onChange={(e) => handleChange('designation', e.target.value)}
            className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-violet-500 focus:border-transparent outline-none transition-all"
            placeholder="Software Engineer"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            Professional Summary
          </label>
          <textarea
            value={data?.summary || ''}
            onChange={(e) => handleChange('summary', e.target.value)}
            rows={4}
            className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-violet-500 focus:border-transparent outline-none transition-all resize-none"
            placeholder="Brief summary of your professional background and goals..."
          />
        </div>

        <div className="border-t border-slate-200 pt-4 mt-6">
          <h3 className="text-lg font-bold text-slate-900 mb-4">Contact Information</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2 flex items-center gap-2">
                <Mail size={16} className="text-violet-600" />
                Email
              </label>
              <input
                type="email"
                value={contactData?.email || ''}
                onChange={(e) => handleContactChange('email', e.target.value)}
                className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-violet-500 focus:border-transparent outline-none transition-all"
                placeholder="john@example.com"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2 flex items-center gap-2">
                <Phone size={16} className="text-violet-600" />
                Phone
              </label>
              <input
                type="tel"
                value={contactData?.phone || ''}
                onChange={(e) => handleContactChange('phone', e.target.value)}
                className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-violet-500 focus:border-transparent outline-none transition-all"
                placeholder="+1 (555) 123-4567"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2 flex items-center gap-2">
                <MapPin size={16} className="text-violet-600" />
                Location
              </label>
              <input
                type="text"
                value={contactData?.location || ''}
                onChange={(e) => handleContactChange('location', e.target.value)}
                className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-violet-500 focus:border-transparent outline-none transition-all"
                placeholder="San Francisco, CA"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2 flex items-center gap-2">
                <Linkedin size={16} className="text-violet-600" />
                LinkedIn
              </label>
              <input
                type="url"
                value={contactData?.linkedin || ''}
                onChange={(e) => handleContactChange('linkedin', e.target.value)}
                className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-violet-500 focus:border-transparent outline-none transition-all"
                placeholder="linkedin.com/in/johndoe"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2 flex items-center gap-2">
                <Github size={16} className="text-violet-600" />
                GitHub
              </label>
              <input
                type="url"
                value={contactData?.github || ''}
                onChange={(e) => handleContactChange('github', e.target.value)}
                className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-violet-500 focus:border-transparent outline-none transition-all"
                placeholder="github.com/johndoe"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2 flex items-center gap-2">
                <Globe size={16} className="text-violet-600" />
                Website
              </label>
              <input
                type="url"
                value={contactData?.website || ''}
                onChange={(e) => handleContactChange('website', e.target.value)}
                className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-violet-500 focus:border-transparent outline-none transition-all"
                placeholder="johndoe.com"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PersonalInfoForm;
