import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Save, Eye, EyeOff, Download } from 'lucide-react';
import axiosInstance from '../utils/axiosInstance';
import { API_PATHS } from '../utils/apiPaths';

// Import components
import Navbar from '../components/Navbar';
import ResumePreview from '../components/ResumePreview';
import PersonalInfoForm from '../components/forms/PersonalInfoForm';
import EducationForm from '../components/forms/EducationForm';
import ExperienceForm from '../components/forms/ExperienceForm';
import SkillsForm from '../components/forms/SkillsForm';
import ProjectsForm from '../components/forms/ProjectsForm';
import CertificationsForm from '../components/forms/CertificationsForm';

const ResumeEditor = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [resume, setResume] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [exporting, setExporting] = useState(false);

  useEffect(() => {
    fetchResume();
  }, [id]);

  const fetchResume = async () => {
    try {
      setLoading(true);
      const response = await axiosInstance.get(API_PATHS.RESUME.GET_BY_ID(id));
      setResume(response.data);
    } catch (error) {
      console.error('Error fetching resume:', error);
      navigate('/dashboard');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    try {
      setSaving(true);
      await axiosInstance.put(API_PATHS.RESUME.UPDATE(id), resume);
    } catch (error) {
      console.error('Error saving resume:', error);
    } finally {
      setSaving(false);
    }
  };

  const handleExportPDF = () => {
    try {
      setExporting(true);
      
      // Use window.print() which is more reliable
      setTimeout(() => {
        window.print();
        setExporting(false);
      }, 100);
      
    } catch (error) {
      console.error('Error exporting PDF:', error);
      setExporting(false);
    }
  };

  const updateResumeField = (field, value) => {
    setResume(prev => ({
      ...prev,
      [field]: value
    }));
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Navbar />
        <div className="flex items-center justify-center h-screen">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-violet-600"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      
      {/* Header */}
      <div className="sticky top-20 z-40 bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => navigate('/dashboard')}
                className="flex items-center gap-2 px-4 py-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors"
              >
                <ArrowLeft size={20} />
                Back
              </button>
              <div>
                <input
                  type="text"
                  value={resume?.title || ''}
                  onChange={(e) => updateResumeField('title', e.target.value)}
                  className="text-xl font-bold text-slate-900 bg-transparent border-none outline-none focus:ring-2 focus:ring-violet-500 rounded px-2"
                  placeholder="Resume Title"
                />
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <button
                onClick={() => setShowPreview(!showPreview)}
                className="flex items-center gap-2 px-4 py-2 text-violet-600 bg-violet-50 hover:bg-violet-100 rounded-lg transition-colors font-semibold"
              >
                {showPreview ? <EyeOff size={20} /> : <Eye size={20} />}
                {showPreview ? 'Hide' : 'Show'} Preview
              </button>
              <button
                onClick={handleSave}
                disabled={saving}
                className="flex items-center gap-2 px-6 py-2 bg-violet-600 text-white rounded-lg hover:bg-violet-700 transition-colors font-semibold disabled:opacity-50"
              >
                <Save size={20} />
                {saving ? 'Saving...' : 'Save'}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className={`grid ${showPreview ? 'lg:grid-cols-2' : 'lg:grid-cols-1'} gap-8`}>
          {/* Forms Section */}
          <div className="space-y-6">
            <PersonalInfoForm
              data={resume?.profileInfo || {}}
              contactData={resume?.contactInfo || {}}
              onChange={(field, value) => updateResumeField('profileInfo', { ...resume.profileInfo, ...field })}
              onContactChange={(field, value) => updateResumeField('contactInfo', { ...resume.contactInfo, ...field })}
            />
            
            <EducationForm
              data={resume?.education || []}
              onChange={(value) => updateResumeField('education', value)}
            />
            
            <ExperienceForm
              data={resume?.workExperience || []}
              onChange={(value) => updateResumeField('workExperience', value)}
            />
            
            <SkillsForm
              data={resume?.skills || []}
              onChange={(value) => updateResumeField('skills', value)}
            />
            
            <ProjectsForm
              data={resume?.projects || []}
              onChange={(value) => updateResumeField('projects', value)}
            />
            
            <CertificationsForm
              data={resume?.certification || []}
              onChange={(value) => updateResumeField('certification', value)}
            />
          </div>

          {/* Preview Section */}
          {showPreview && (
            <div className="lg:sticky lg:top-32 h-fit">
              <div className="bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden">
                <div className="p-4 border-b border-slate-200 flex items-center justify-between bg-slate-50">
                  <h3 className="font-bold text-slate-900">Preview</h3>
                  <button
                    onClick={handleExportPDF}
                    disabled={exporting}
                    className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors text-sm font-semibold disabled:opacity-50"
                  >
                    <Download size={16} />
                    {exporting ? 'Exporting...' : 'Export PDF'}
                  </button>
                </div>
                <div className="p-8 bg-white overflow-auto max-h-[calc(100vh-200px)]">
                  <div className="resume-container">
                    <ResumePreview resume={resume} />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ResumeEditor;
