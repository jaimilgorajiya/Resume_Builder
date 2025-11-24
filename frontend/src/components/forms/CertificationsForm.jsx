import React from 'react';
import { Award, Plus, Trash2 } from 'lucide-react';

const CertificationsForm = ({ data = [], onChange }) => {
  const addCertification = () => {
    onChange([...data, { title: '', issuer: '', year: '' }]);
  };

  const removeCertification = (index) => {
    onChange(data.filter((_, i) => i !== index));
  };

  const updateCertification = (index, field, value) => {
    const updated = [...data];
    updated[index] = { ...updated[index], [field]: value };
    onChange(updated);
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
          <Award className="text-violet-600" size={24} />
          Certifications
        </h2>
        <button
          onClick={addCertification}
          className="flex items-center gap-2 px-4 py-2 bg-violet-600 text-white rounded-lg hover:bg-violet-700 transition-colors font-semibold"
        >
          <Plus size={18} />
          Add Certification
        </button>
      </div>

      <div className="space-y-4">
        {data.length === 0 ? (
          <p className="text-slate-500 text-center py-8">No certifications added yet. Click "Add Certification" to get started.</p>
        ) : (
          data.map((cert, index) => (
            <div key={index} className="relative border border-slate-200 rounded-xl p-4 hover:border-violet-300 transition-colors">
              <button
                onClick={() => removeCertification(index)}
                className="absolute top-4 right-4 p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
              >
                <Trash2 size={18} />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pr-12">
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Certification Title
                  </label>
                  <input
                    type="text"
                    value={cert.title || ''}
                    onChange={(e) => updateCertification(index, 'title', e.target.value)}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-violet-500 focus:border-transparent outline-none transition-all"
                    placeholder="AWS Certified Solutions Architect"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Year
                  </label>
                  <input
                    type="text"
                    value={cert.year || ''}
                    onChange={(e) => updateCertification(index, 'year', e.target.value)}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-violet-500 focus:border-transparent outline-none transition-all"
                    placeholder="2024"
                  />
                </div>

                <div className="md:col-span-3">
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Issuing Organization
                  </label>
                  <input
                    type="text"
                    value={cert.issuer || ''}
                    onChange={(e) => updateCertification(index, 'issuer', e.target.value)}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-violet-500 focus:border-transparent outline-none transition-all"
                    placeholder="Amazon Web Services"
                  />
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default CertificationsForm;
