import React from 'react';
import { Code, Plus, Trash2 } from 'lucide-react';

const SkillsForm = ({ data = [], onChange }) => {
  const addSkill = () => {
    onChange([...data, { name: '', progress: 80 }]);
  };

  const removeSkill = (index) => {
    onChange(data.filter((_, i) => i !== index));
  };

  const updateSkill = (index, field, value) => {
    const updated = [...data];
    updated[index] = { ...updated[index], [field]: value };
    onChange(updated);
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
          <Code className="text-violet-600" size={24} />
          Skills
        </h2>
        <button
          onClick={addSkill}
          className="flex items-center gap-2 px-4 py-2 bg-violet-600 text-white rounded-lg hover:bg-violet-700 transition-colors font-semibold"
        >
          <Plus size={18} />
          Add Skill
        </button>
      </div>

      <div className="space-y-4">
        {data.length === 0 ? (
          <p className="text-slate-500 text-center py-8">No skills added yet. Click "Add Skill" to get started.</p>
        ) : (
          data.map((skill, index) => (
            <div key={index} className="relative border border-slate-200 rounded-xl p-4 hover:border-violet-300 transition-colors">
              <button
                onClick={() => removeSkill(index)}
                className="absolute top-4 right-4 p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
              >
                <Trash2 size={18} />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pr-12">
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Skill Name
                  </label>
                  <input
                    type="text"
                    value={skill.name || ''}
                    onChange={(e) => updateSkill(index, 'name', e.target.value)}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-violet-500 focus:border-transparent outline-none transition-all"
                    placeholder="JavaScript, React, Node.js..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Proficiency ({skill.progress || 0}%)
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={skill.progress || 0}
                    onChange={(e) => updateSkill(index, 'progress', parseInt(e.target.value))}
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-violet-600"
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

export default SkillsForm;
