import React from 'react';
import { Check } from 'lucide-react';

const templates = [
  {
    id: 'modern',
    name: 'Modern Professional',
    description: 'Clean and contemporary design perfect for tech and creative roles',
    color: 'violet'
  },
  {
    id: 'classic',
    name: 'Classic ATS',
    description: 'Traditional format optimized for Applicant Tracking Systems',
    color: 'blue'
  },
  {
    id: 'minimal',
    name: 'Minimal Elegant',
    description: 'Simple and elegant design that highlights your experience',
    color: 'slate'
  },
  {
    id: 'professional',
    name: 'Professional Compact',
    description: 'Compact layout with sidebar, perfect for experienced professionals',
    color: 'emerald'
  }
];

const TemplatePreview = ({ template, isSelected }) => {
  // Modern Template - Two column with accent
  if (template.id === 'modern') {
    return (
      <div className="w-full h-full bg-white rounded-lg shadow-md p-4 space-y-2">
        <div className="flex gap-2">
          <div className="w-1 bg-violet-600 rounded"></div>
          <div className="flex-1 space-y-2">
            <div className="h-3 bg-slate-800 rounded w-3/4"></div>
            <div className="h-2 bg-violet-600 rounded w-1/2"></div>
            <div className="h-1.5 bg-slate-300 rounded w-full"></div>
            <div className="h-1.5 bg-slate-300 rounded w-5/6"></div>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2 mt-3">
          <div className="space-y-1">
            <div className="h-2 bg-violet-600 rounded w-2/3"></div>
            <div className="h-1.5 bg-slate-200 rounded"></div>
            <div className="h-1.5 bg-slate-200 rounded w-4/5"></div>
          </div>
          <div className="space-y-1">
            <div className="h-2 bg-violet-600 rounded w-2/3"></div>
            <div className="h-1.5 bg-slate-200 rounded"></div>
            <div className="h-1.5 bg-slate-200 rounded w-3/4"></div>
          </div>
        </div>
      </div>
    );
  }
  
  // Classic Template - Traditional single column
  if (template.id === 'classic') {
    return (
      <div className="w-full h-full bg-white rounded-lg shadow-md p-4 space-y-2">
        <div className="text-center space-y-1 pb-2 border-b-2 border-slate-800">
          <div className="h-3 bg-slate-800 rounded w-3/4 mx-auto"></div>
          <div className="h-1.5 bg-slate-400 rounded w-1/2 mx-auto"></div>
        </div>
        <div className="space-y-2 mt-2">
          <div className="h-2 bg-slate-800 rounded w-1/3"></div>
          <div className="h-1.5 bg-slate-200 rounded"></div>
          <div className="h-1.5 bg-slate-200 rounded w-5/6"></div>
          <div className="h-2 bg-slate-800 rounded w-1/3 mt-3"></div>
          <div className="h-1.5 bg-slate-200 rounded"></div>
          <div className="h-1.5 bg-slate-200 rounded w-4/5"></div>
        </div>
      </div>
    );
  }
  
  // Minimal Template - Clean with subtle lines
  if (template.id === 'minimal') {
    return (
      <div className="w-full h-full bg-white rounded-lg shadow-md p-4 space-y-3">
        <div className="space-y-1">
          <div className="h-4 bg-slate-900 rounded w-2/3"></div>
          <div className="h-1.5 bg-slate-300 rounded w-full"></div>
        </div>
        <div className="space-y-2">
          <div className="h-1.5 bg-slate-700 rounded w-1/4"></div>
          <div className="pl-2 border-l border-slate-300 space-y-1">
            <div className="h-1.5 bg-slate-200 rounded"></div>
            <div className="h-1.5 bg-slate-200 rounded w-5/6"></div>
          </div>
          <div className="h-1.5 bg-slate-700 rounded w-1/4 mt-2"></div>
          <div className="pl-2 border-l border-slate-300 space-y-1">
            <div className="h-1.5 bg-slate-200 rounded"></div>
            <div className="h-1.5 bg-slate-200 rounded w-4/5"></div>
          </div>
        </div>
      </div>
    );
  }
  
  // Professional Template - Sidebar layout
  if (template.id === 'professional') {
    return (
      <div className="w-full h-full bg-white rounded-lg shadow-md overflow-hidden flex">
        <div className="w-1/3 bg-emerald-700 p-2 space-y-2">
          <div className="h-2 bg-white/90 rounded"></div>
          <div className="h-1.5 bg-white/70 rounded w-4/5"></div>
          <div className="h-1.5 bg-white/70 rounded w-3/4"></div>
          <div className="mt-3 space-y-1">
            <div className="h-1.5 bg-white/90 rounded w-2/3"></div>
            <div className="h-1 bg-white/60 rounded"></div>
            <div className="h-1 bg-white/60 rounded w-5/6"></div>
          </div>
        </div>
        <div className="flex-1 p-2 space-y-2">
          <div className="h-3 bg-slate-800 rounded w-3/4"></div>
          <div className="h-1.5 bg-emerald-600 rounded w-1/2"></div>
          <div className="space-y-1 mt-2">
            <div className="h-1.5 bg-slate-200 rounded"></div>
            <div className="h-1.5 bg-slate-200 rounded w-5/6"></div>
          </div>
        </div>
      </div>
    );
  }
};

const TemplateSelector = ({ isOpen, onClose, onSelect }) => {
  const [selectedTemplate, setSelectedTemplate] = React.useState('modern');

  const handleSelect = () => {
    onSelect(selectedTemplate);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-white rounded-3xl shadow-2xl max-w-6xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="p-6 border-b border-slate-200 bg-gradient-to-r from-white to-violet-50">
          <h2 className="text-2xl font-bold text-slate-900">Choose Your Template</h2>
          <p className="text-slate-600 mt-1">Select an ATS-friendly template to get started</p>
        </div>

        {/* Templates Grid */}
        <div className="p-6 overflow-y-auto max-h-[60vh]">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {templates.map((template) => (
              <div
                key={template.id}
                onClick={() => setSelectedTemplate(template.id)}
                className={`relative cursor-pointer rounded-2xl border-2 transition-all duration-300 overflow-hidden group ${
                  selectedTemplate === template.id
                    ? 'border-violet-600 shadow-lg shadow-violet-200'
                    : 'border-slate-200 hover:border-violet-300'
                }`}
              >
                {/* Selection Indicator */}
                {selectedTemplate === template.id && (
                  <div className="absolute top-4 right-4 z-10 w-8 h-8 bg-violet-600 rounded-full flex items-center justify-center shadow-lg">
                    <Check size={18} className="text-white" />
                  </div>
                )}

                {/* Template Preview */}
                <div className="aspect-[3/4] bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center p-6">
                  <TemplatePreview template={template} isSelected={selectedTemplate === template.id} />
                </div>

                {/* Template Info */}
                <div className="p-4 bg-white">
                  <h3 className="font-bold text-slate-900 mb-1">{template.name}</h3>
                  <p className="text-xs text-slate-600">{template.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-slate-200 bg-slate-50 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-6 py-3 bg-white border border-slate-200 text-slate-700 rounded-xl hover:bg-slate-50 transition-colors font-semibold"
          >
            Cancel
          </button>
          <button
            onClick={handleSelect}
            className="px-6 py-3 bg-violet-600 text-white rounded-xl hover:bg-violet-700 transition-colors font-semibold shadow-lg shadow-violet-600/20"
          >
            Continue with {templates.find(t => t.id === selectedTemplate)?.name}
          </button>
        </div>
      </div>
    </div>
  );
};

export default TemplateSelector;
