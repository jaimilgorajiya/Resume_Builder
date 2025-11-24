import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, ArrowRight } from 'lucide-react';
import Navbar from '../components/Navbar';
import { UserContext } from '../context/userContext';
import axiosInstance from '../utils/axiosInstance';
import { API_PATHS } from '../utils/apiPaths';

const templates = [
  {
    id: 'modern',
    name: 'Modern Professional',
    description: 'Clean and contemporary design perfect for tech and creative roles',
    color: 'violet',
    features: ['Two-column layout', 'Accent bar', 'Progress bars', 'Modern typography']
  },
  {
    id: 'classic',
    name: 'Classic ATS',
    description: 'Traditional format optimized for Applicant Tracking Systems',
    color: 'blue',
    features: ['Single-column', 'Underlined headings', 'ATS-friendly', 'Professional']
  },
  {
    id: 'minimal',
    name: 'Minimal Elegant',
    description: 'Simple and elegant design that highlights your experience',
    color: 'slate',
    features: ['Left border accents', 'Clean sections', 'Subtle design', 'Easy to read']
  },
  {
    id: 'professional',
    name: 'Professional Compact',
    description: 'Compact layout with sidebar, perfect for experienced professionals',
    color: 'emerald',
    features: ['Dark sidebar', 'Compact layout', 'Skills showcase', 'Modern design']
  }
];

const TemplatePreview = ({ template }) => {
  // Modern Template
  if (template.id === 'modern') {
    return (
      <div className="w-full h-full bg-white rounded-lg shadow-md p-6 space-y-3">
        <div className="flex gap-3">
          <div className="w-1.5 bg-violet-600 rounded"></div>
          <div className="flex-1 space-y-2">
            <div className="h-4 bg-slate-800 rounded w-3/4"></div>
            <div className="h-3 bg-violet-600 rounded w-1/2"></div>
            <div className="h-2 bg-slate-300 rounded w-full"></div>
            <div className="h-2 bg-slate-300 rounded w-5/6"></div>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3 mt-4">
          <div className="space-y-2">
            <div className="h-3 bg-violet-600 rounded w-2/3"></div>
            <div className="h-2 bg-slate-200 rounded"></div>
            <div className="h-2 bg-slate-200 rounded w-4/5"></div>
          </div>
          <div className="space-y-2">
            <div className="h-3 bg-violet-600 rounded w-2/3"></div>
            <div className="h-2 bg-slate-200 rounded"></div>
            <div className="h-2 bg-slate-200 rounded w-3/4"></div>
          </div>
        </div>
      </div>
    );
  }
  
  // Classic Template
  if (template.id === 'classic') {
    return (
      <div className="w-full h-full bg-white rounded-lg shadow-md p-6 space-y-3">
        <div className="text-center space-y-2 pb-3 border-b-2 border-slate-800">
          <div className="h-4 bg-slate-800 rounded w-3/4 mx-auto"></div>
          <div className="h-2 bg-slate-400 rounded w-1/2 mx-auto"></div>
        </div>
        <div className="space-y-3 mt-3">
          <div className="h-3 bg-slate-800 rounded w-1/3 border-b border-slate-800"></div>
          <div className="h-2 bg-slate-200 rounded"></div>
          <div className="h-2 bg-slate-200 rounded w-5/6"></div>
          <div className="h-3 bg-slate-800 rounded w-1/3 mt-4 border-b border-slate-800"></div>
          <div className="h-2 bg-slate-200 rounded"></div>
          <div className="h-2 bg-slate-200 rounded w-4/5"></div>
        </div>
      </div>
    );
  }
  
  // Minimal Template
  if (template.id === 'minimal') {
    return (
      <div className="w-full h-full bg-white rounded-lg shadow-md p-6 space-y-4">
        <div className="space-y-2">
          <div className="h-5 bg-slate-900 rounded w-2/3"></div>
          <div className="h-2 bg-slate-300 rounded w-full"></div>
        </div>
        <div className="space-y-3">
          <div className="h-2 bg-slate-700 rounded w-1/4"></div>
          <div className="pl-3 border-l-2 border-slate-300 space-y-2">
            <div className="h-2 bg-slate-200 rounded"></div>
            <div className="h-2 bg-slate-200 rounded w-5/6"></div>
          </div>
          <div className="h-2 bg-slate-700 rounded w-1/4 mt-3"></div>
          <div className="pl-3 border-l-2 border-slate-300 space-y-2">
            <div className="h-2 bg-slate-200 rounded"></div>
            <div className="h-2 bg-slate-200 rounded w-4/5"></div>
          </div>
        </div>
      </div>
    );
  }
  
  // Professional Template
  if (template.id === 'professional') {
    return (
      <div className="w-full h-full bg-white rounded-lg shadow-md overflow-hidden flex">
        <div className="w-2/5 bg-emerald-700 p-3 space-y-3">
          <div className="h-3 bg-white/90 rounded"></div>
          <div className="h-2 bg-white/70 rounded w-4/5"></div>
          <div className="h-2 bg-white/70 rounded w-3/4"></div>
          <div className="mt-4 space-y-2">
            <div className="h-2 bg-white/90 rounded w-2/3"></div>
            <div className="h-1.5 bg-white/60 rounded"></div>
            <div className="h-1.5 bg-white/60 rounded w-5/6"></div>
          </div>
        </div>
        <div className="flex-1 p-3 space-y-3">
          <div className="h-4 bg-slate-800 rounded w-3/4"></div>
          <div className="h-2 bg-emerald-600 rounded w-1/2"></div>
          <div className="space-y-2 mt-3">
            <div className="h-2 bg-slate-200 rounded"></div>
            <div className="h-2 bg-slate-200 rounded w-5/6"></div>
          </div>
        </div>
      </div>
    );
  }
};

const TemplatesPage = () => {
  const navigate = useNavigate();
  const { user } = useContext(UserContext);
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [creating, setCreating] = useState(false);

  const handleSelectTemplate = async (templateId) => {
    if (!user) {
      navigate('/', { state: { openAuth: true } });
      return;
    }

    try {
      setCreating(true);
      const response = await axiosInstance.post(API_PATHS.RESUME.CREATE, {
        title: `New Resume`,
        template: {
          theme: templateId
        },
        profileInfo: {
          fullName: user?.name || '',
        }
      });
      navigate(`/editor/${response.data._id}`);
    } catch (error) {
      console.error('Error creating resume:', error);
    } finally {
      setCreating(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-violet-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Choose Your Perfect Template
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Select from our collection of professionally designed, ATS-friendly resume templates
          </p>
        </div>

        {/* Templates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {templates.map((template) => (
            <div
              key={template.id}
              className={`group relative bg-white rounded-3xl border-2 transition-all duration-300 overflow-hidden cursor-pointer ${
                selectedTemplate === template.id
                  ? 'border-violet-600 shadow-2xl shadow-violet-200 scale-105'
                  : 'border-slate-200 hover:border-violet-300 hover:shadow-xl'
              }`}
              onClick={() => setSelectedTemplate(template.id)}
            >
              {/* Selection Indicator */}
              {selectedTemplate === template.id && (
                <div className="absolute top-4 right-4 z-10 w-10 h-10 bg-violet-600 rounded-full flex items-center justify-center shadow-lg">
                  <Check size={20} className="text-white" />
                </div>
              )}

              {/* Template Preview */}
              <div className="aspect-[3/4] bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center p-8">
                <TemplatePreview template={template} />
              </div>

              {/* Template Info */}
              <div className="p-6 bg-white">
                <h3 className="text-xl font-bold text-slate-900 mb-2">{template.name}</h3>
                <p className="text-sm text-slate-600 mb-4">{template.description}</p>
                
                {/* Features */}
                <ul className="space-y-1 mb-4">
                  {template.features.map((feature, index) => (
                    <li key={index} className="text-xs text-slate-500 flex items-center gap-2">
                      <div className="w-1 h-1 bg-violet-600 rounded-full"></div>
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* Action Button */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleSelectTemplate(template.id);
                  }}
                  disabled={creating}
                  className={`w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-semibold transition-all ${
                    selectedTemplate === template.id
                      ? 'bg-violet-600 text-white hover:bg-violet-700'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {creating ? 'Creating...' : 'Use This Template'}
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center bg-gradient-to-r from-violet-600 to-fuchsia-600 rounded-3xl p-12 text-white">
          <h2 className="text-3xl font-bold mb-4">Not sure which template to choose?</h2>
          <p className="text-lg mb-6 text-white/90">
            All our templates are ATS-friendly and professionally designed. Pick the one that best matches your style!
          </p>
          <button
            onClick={() => navigate('/dashboard')}
            className="px-8 py-3 bg-white text-violet-600 rounded-xl font-semibold hover:bg-slate-100 transition-colors"
          >
            Go to Dashboard
          </button>
        </div>
      </div>
    </div>
  );
};

export default TemplatesPage;
