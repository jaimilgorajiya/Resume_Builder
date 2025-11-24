import React from 'react';
import { FolderGit2, Plus, Trash2 } from 'lucide-react';

const ProjectsForm = ({ data = [], onChange }) => {
  const addProject = () => {
    onChange([...data, { title: '', description: '', github: '', liveDemo: '' }]);
  };

  const removeProject = (index) => {
    onChange(data.filter((_, i) => i !== index));
  };

  const updateProject = (index, field, value) => {
    const updated = [...data];
    updated[index] = { ...updated[index], [field]: value };
    onChange(updated);
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
          <FolderGit2 className="text-violet-600" size={24} />
          Projects
        </h2>
        <button
          onClick={addProject}
          className="flex items-center gap-2 px-4 py-2 bg-violet-600 text-white rounded-lg hover:bg-violet-700 transition-colors font-semibold"
        >
          <Plus size={18} />
          Add Project
        </button>
      </div>

      <div className="space-y-4">
        {data.length === 0 ? (
          <p className="text-slate-500 text-center py-8">No projects added yet. Click "Add Project" to get started.</p>
        ) : (
          data.map((project, index) => (
            <div key={index} className="relative border border-slate-200 rounded-xl p-4 hover:border-violet-300 transition-colors">
              <button
                onClick={() => removeProject(index)}
                className="absolute top-4 right-4 p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
              >
                <Trash2 size={18} />
              </button>

              <div className="grid grid-cols-1 gap-4 pr-12">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Project Title
                  </label>
                  <input
                    type="text"
                    value={project.title || ''}
                    onChange={(e) => updateProject(index, 'title', e.target.value)}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-violet-500 focus:border-transparent outline-none transition-all"
                    placeholder="E-commerce Platform"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Description
                  </label>
                  <textarea
                    value={project.description || ''}
                    onChange={(e) => updateProject(index, 'description', e.target.value)}
                    rows={3}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-violet-500 focus:border-transparent outline-none transition-all resize-none"
                    placeholder="Brief description of the project..."
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      GitHub URL
                    </label>
                    <input
                      type="url"
                      value={project.github || ''}
                      onChange={(e) => updateProject(index, 'github', e.target.value)}
                      className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-violet-500 focus:border-transparent outline-none transition-all"
                      placeholder="https://github.com/..."
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Live Demo URL
                    </label>
                    <input
                      type="url"
                      value={project.liveDemo || ''}
                      onChange={(e) => updateProject(index, 'liveDemo', e.target.value)}
                      className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-violet-500 focus:border-transparent outline-none transition-all"
                      placeholder="https://demo.com"
                    />
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ProjectsForm;
