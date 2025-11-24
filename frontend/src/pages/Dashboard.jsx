import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, FileText, Trash2, Edit } from 'lucide-react';
import DashboardLayout from '../components/DashboardLayout';
import { dashboardStyles as styles } from '../assets/dummystyle';
import axiosInstance from '../utils/axiosInstance';
import { API_PATHS } from '../utils/apiPaths';
import { UserContext } from '../context/userContext';
import Modal from '../components/Modal';
import TemplateSelector from '../components/TemplateSelector';

const Dashboard = () => {
  const navigate = useNavigate();
  const { user } = useContext(UserContext);
  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showTemplateSelector, setShowTemplateSelector] = useState(false);
  const [resumeToDelete, setResumeToDelete] = useState(null);

  useEffect(() => {
    fetchResumes();
  }, []);

  const fetchResumes = async () => {
    try {
      setLoading(true);
      const response = await axiosInstance.get(API_PATHS.RESUME.GET_ALL);
      setResumes(response.data);
    } catch (error) {
      console.error('Error fetching resumes:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateResume = async (templateId) => {
    try {
      const response = await axiosInstance.post(API_PATHS.RESUME.CREATE, {
        title: `Resume ${resumes.length + 1}`,
        template: {
          theme: templateId
        },
        profileInfo: {
          fullName: user?.name || '',
        }
      });
      setShowTemplateSelector(false);
      navigate(`/editor/${response.data._id}`);
    } catch (error) {
      console.error('Error creating resume:', error);
    }
  };

  const handleDeleteResume = async () => {
    if (!resumeToDelete) return;
    
    try {
      await axiosInstance.delete(API_PATHS.RESUME.DELETE(resumeToDelete));
      setResumes(resumes.filter(r => r._id !== resumeToDelete));
      setShowDeleteModal(false);
      setResumeToDelete(null);
    } catch (error) {
      console.error('Error deleting resume:', error);
    }
  };

  const openDeleteModal = (id) => {
    setResumeToDelete(id);
    setShowDeleteModal(true);
  };

  if (loading) {
    return (
      <DashboardLayout activeMenu="dashboard">
        <main className={styles.container}>
          <div className={styles.spinnerWrapper}>
            <div className={styles.spinner}></div>
          </div>
        </main>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout activeMenu="dashboard">
      <main className={styles.container}>
        <header className={styles.headerWrapper}>
          <div>
            <h1 className={styles.headerTitle}>My Resumes</h1>
            <p className={styles.headerSubtitle}>Create and manage your professional resumes</p>
          </div>
          <button className={styles.createButton} onClick={() => setShowTemplateSelector(true)}>
            <div className={styles.createButtonOverlay}></div>
            <span className={styles.createButtonContent}>
              <Plus size={20} />
              Create New Resume
            </span>
          </button>
        </header>

        {resumes.length === 0 ? (
          <div className={styles.emptyStateWrapper}>
            <div className={styles.emptyIconWrapper}>
              <FileText size={48} className="text-violet-600" />
            </div>
            <h2 className={styles.emptyTitle}>No resumes yet</h2>
            <p className={styles.emptyText}>
              Get started by creating your first professional resume
            </p>
            <button className={styles.createButton} onClick={() => setShowTemplateSelector(true)}>
              <div className={styles.createButtonOverlay}></div>
              <span className={styles.createButtonContent}>
                <Plus size={20} />
                Create Your First Resume
              </span>
            </button>
          </div>
        ) : (
          <div className={styles.grid}>
            {/* Create New Card */}
            <div className={styles.newResumeCard} onClick={() => setShowTemplateSelector(true)}>
              <div className={styles.newResumeIcon}>
                <Plus size={32} className="text-white" />
              </div>
              <h3 className={styles.newResumeTitle}>Create New</h3>
              <p className={styles.newResumeText}>Start building a new resume</p>
            </div>

            {/* Existing Resumes */}
            {resumes.map((resume) => (
              <div key={resume._id} className="group relative bg-white border border-slate-200 rounded-3xl overflow-hidden cursor-pointer transition-all duration-300 hover:shadow-xl hover:border-violet-300">
                <div className="p-6 flex flex-col h-full">
                  <div className="flex-1">
                    <div className="w-full h-48 bg-slate-50 rounded-2xl flex items-center justify-center mb-4 border border-slate-100">
                      <FileText size={64} className="text-slate-300" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 mb-2 truncate">
                      {resume.title || 'Untitled Resume'}
                    </h3>
                    <p className="text-sm text-slate-500">
                      Updated {new Date(resume.updatedAt).toLocaleDateString()}
                    </p>
                  </div>
                  
                  {/* Action Buttons */}
                  <div className="flex gap-2 mt-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/editor/${resume._id}`);
                      }}
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-violet-600 text-white rounded-xl hover:bg-violet-700 transition-colors"
                    >
                      <Edit size={16} />
                      Edit
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        openDeleteModal(resume._id);
                      }}
                      className="flex items-center justify-center px-4 py-2 bg-red-50 text-red-600 rounded-xl hover:bg-red-100 transition-colors"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Template Selector Modal */}
      <TemplateSelector
        isOpen={showTemplateSelector}
        onClose={() => setShowTemplateSelector(false)}
        onSelect={handleCreateResume}
      />

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={showDeleteModal}
        onClose={() => {
          setShowDeleteModal(false);
          setResumeToDelete(null);
        }}
        title="Delete Resume"
      >
        <div className="p-6">
          <div className={styles.deleteIconWrapper}>
            <Trash2 size={24} className="text-red-500" />
          </div>
          <h3 className={styles.deleteTitle}>Are you sure?</h3>
          <p className={styles.deleteText}>
            This action cannot be undone. This will permanently delete your resume.
          </p>
          <div className="flex gap-3">
            <button
              onClick={() => {
                setShowDeleteModal(false);
                setResumeToDelete(null);
              }}
              className="flex-1 px-4 py-2 bg-slate-100 text-slate-700 rounded-xl hover:bg-slate-200 transition-colors font-semibold"
            >
              Cancel
            </button>
            <button
              onClick={handleDeleteResume}
              className="flex-1 px-4 py-2 bg-red-600 text-white rounded-xl hover:bg-red-700 transition-colors font-semibold"
            >
              Delete
            </button>
          </div>
        </div>
      </Modal>
    </DashboardLayout>
  );
};

export default Dashboard;
