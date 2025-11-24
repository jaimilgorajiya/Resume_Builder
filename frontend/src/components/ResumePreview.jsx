import React from 'react';
import { Mail, Phone, MapPin, Linkedin, Github, Globe, ExternalLink } from 'lucide-react';

// Modern Template - Two column with accent bar
const ModernTemplate = ({ resume }) => {
  const { profileInfo, contactInfo, workExperience, education, skills, projects, certification } = resume;
  
  return (
    <div className="bg-white p-8 print:p-6" style={{ fontFamily: 'Arial, sans-serif' }}>
      {/* Header with accent */}
      <div className="flex gap-4 mb-6">
        <div className="w-1 bg-violet-600 flex-shrink-0"></div>
        <div className="flex-1">
          <h1 className="text-3xl font-bold text-slate-900 mb-1">
            {profileInfo?.fullName || 'Your Name'}
          </h1>
          {profileInfo?.designation && (
            <p className="text-lg text-violet-600 font-semibold mb-2">
              {profileInfo.designation}
            </p>
          )}
          <div className="text-sm text-slate-600 space-y-1">
            <div className="flex flex-wrap gap-x-4 gap-y-1">
              {contactInfo?.email && <span className="flex items-center gap-1"><Mail size={12} />{contactInfo.email}</span>}
              {contactInfo?.phone && <span className="flex items-center gap-1"><Phone size={12} />{contactInfo.phone}</span>}
              {contactInfo?.location && <span className="flex items-center gap-1"><MapPin size={12} />{contactInfo.location}</span>}
            </div>
            {contactInfo?.linkedin && <div className="flex items-center gap-1"><Linkedin size={12} />LinkedIn: {contactInfo.linkedin}</div>}
            {contactInfo?.github && <div className="flex items-center gap-1"><Github size={12} />GitHub: {contactInfo.github}</div>}
          </div>
        </div>
      </div>

      {/* Summary */}
      {profileInfo?.summary && (
        <div className="mb-5">
          <p className="text-sm text-slate-700 leading-relaxed">{profileInfo.summary}</p>
        </div>
      )}

      <div className="grid grid-cols-2 gap-6">
        {/* Left Column */}
        <div className="space-y-5">
          {/* Work Experience */}
          {workExperience && workExperience.length > 0 && (
            <div>
              <h2 className="text-base font-bold text-violet-600 mb-2 uppercase tracking-wide">Experience</h2>
              <div className="space-y-3">
                {workExperience.map((exp, index) => (
                  <div key={index}>
                    <h3 className="font-bold text-sm text-slate-900">{exp.role}</h3>
                    <p className="text-xs text-slate-600">{exp.company} | {exp.startDate} - {exp.endDate}</p>
                    {exp.description && <p className="text-xs text-slate-700 mt-1">{exp.description}</p>}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Projects */}
          {projects && projects.length > 0 && (
            <div>
              <h2 className="text-base font-bold text-violet-600 mb-2 uppercase tracking-wide">Projects</h2>
              <div className="space-y-2">
                {projects.map((project, index) => (
                  <div key={index}>
                    <h3 className="font-bold text-sm text-slate-900">{project.title}</h3>
                    {project.description && <p className="text-xs text-slate-700">{project.description}</p>}
                    <div className="text-xs mt-1 text-violet-600 space-y-0.5">
                      {project.github && <div>GitHub: {project.github}</div>}
                      {project.liveDemo && <div>Live: {project.liveDemo}</div>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Column */}
        <div className="space-y-5">
          {/* Education */}
          {education && education.length > 0 && (
            <div>
              <h2 className="text-base font-bold text-violet-600 mb-2 uppercase tracking-wide">Education</h2>
              <div className="space-y-2">
                {education.map((edu, index) => (
                  <div key={index}>
                    <h3 className="font-bold text-sm text-slate-900">{edu.degree}</h3>
                    <p className="text-xs text-slate-600">{edu.institution}</p>
                    <p className="text-xs text-slate-500">{edu.startDate} - {edu.endDate}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Skills */}
          {skills && skills.length > 0 && (
            <div>
              <h2 className="text-base font-bold text-violet-600 mb-2 uppercase tracking-wide">Skills</h2>
              <div className="space-y-2">
                {skills.map((skill, index) => (
                  <div key={index}>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="font-semibold text-slate-900">{skill.name}</span>
                      <span className="text-slate-500">{skill.progress}%</span>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-1.5">
                      <div className="bg-violet-600 h-1.5 rounded-full" style={{ width: `${skill.progress}%` }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Certifications */}
          {certification && certification.length > 0 && (
            <div>
              <h2 className="text-base font-bold text-violet-600 mb-2 uppercase tracking-wide">Certifications</h2>
              <div className="space-y-2">
                {certification.map((cert, index) => (
                  <div key={index}>
                    <h3 className="font-semibold text-sm text-slate-900">{cert.title}</h3>
                    <p className="text-xs text-slate-600">{cert.issuer} | {cert.year}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// Classic Template - Traditional single column
const ClassicTemplate = ({ resume }) => {
  const { profileInfo, contactInfo, workExperience, education, skills, projects, certification } = resume;
  
  return (
    <div className="bg-white p-8 print:p-6" style={{ fontFamily: 'Times New Roman, serif' }}>
      {/* Centered Header */}
      <div className="text-center mb-6 pb-4 border-b-2 border-slate-900">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">
          {profileInfo?.fullName || 'YOUR NAME'}
        </h1>
        {profileInfo?.designation && (
          <p className="text-base text-slate-700 mb-2">{profileInfo.designation}</p>
        )}
        <div className="text-sm text-slate-600 space-y-1">
          <div>
            {contactInfo?.email && <span>{contactInfo.email}</span>}
            {contactInfo?.phone && <span> | {contactInfo.phone}</span>}
            {contactInfo?.location && <span> | {contactInfo.location}</span>}
          </div>
          {contactInfo?.linkedin && <div>LinkedIn: {contactInfo.linkedin}</div>}
          {contactInfo?.github && <div>GitHub: {contactInfo.github}</div>}
        </div>
      </div>

      {/* Summary */}
      {profileInfo?.summary && (
        <div className="mb-5">
          <h2 className="text-lg font-bold text-slate-900 mb-2 uppercase border-b border-slate-900 pb-1">Professional Summary</h2>
          <p className="text-sm text-slate-700 leading-relaxed">{profileInfo.summary}</p>
        </div>
      )}

      {/* Work Experience */}
      {workExperience && workExperience.length > 0 && (
        <div className="mb-5">
          <h2 className="text-lg font-bold text-slate-900 mb-3 uppercase border-b border-slate-900 pb-1">Work Experience</h2>
          <div className="space-y-4">
            {workExperience.map((exp, index) => (
              <div key={index}>
                <div className="flex justify-between items-baseline mb-1">
                  <h3 className="font-bold text-base text-slate-900">{exp.role}</h3>
                  <span className="text-sm text-slate-600 italic">{exp.startDate} - {exp.endDate}</span>
                </div>
                <p className="text-sm text-slate-700 mb-1">{exp.company}</p>
                {exp.description && <p className="text-sm text-slate-700">{exp.description}</p>}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Education */}
      {education && education.length > 0 && (
        <div className="mb-5">
          <h2 className="text-lg font-bold text-slate-900 mb-3 uppercase border-b border-slate-900 pb-1">Education</h2>
          <div className="space-y-3">
            {education.map((edu, index) => (
              <div key={index}>
                <div className="flex justify-between items-baseline">
                  <h3 className="font-bold text-base text-slate-900">{edu.degree}</h3>
                  <span className="text-sm text-slate-600 italic">{edu.startDate} - {edu.endDate}</span>
                </div>
                <p className="text-sm text-slate-700">{edu.institution}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Skills */}
      {skills && skills.length > 0 && (
        <div className="mb-5">
          <h2 className="text-lg font-bold text-slate-900 mb-2 uppercase border-b border-slate-900 pb-1">Skills</h2>
          <p className="text-sm text-slate-700">{skills.map(s => s.name).join(', ')}</p>
        </div>
      )}

      {/* Projects */}
      {projects && projects.length > 0 && (
        <div className="mb-5">
          <h2 className="text-lg font-bold text-slate-900 mb-3 uppercase border-b border-slate-900 pb-1">Projects</h2>
          <div className="space-y-3">
            {projects.map((project, index) => (
              <div key={index}>
                <h3 className="font-bold text-base text-slate-900">{project.title}</h3>
                {project.description && <p className="text-sm text-slate-700">{project.description}</p>}
                <div className="text-xs text-slate-600 mt-1 space-y-0.5">
                  {project.github && <div>GitHub: {project.github}</div>}
                  {project.liveDemo && <div>Live: {project.liveDemo}</div>}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Certifications */}
      {certification && certification.length > 0 && (
        <div>
          <h2 className="text-lg font-bold text-slate-900 mb-3 uppercase border-b border-slate-900 pb-1">Certifications</h2>
          <div className="space-y-2">
            {certification.map((cert, index) => (
              <div key={index}>
                <h3 className="font-semibold text-sm text-slate-900">{cert.title}</h3>
                <p className="text-sm text-slate-700">{cert.issuer} ({cert.year})</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

// Minimal Template - Clean with left border
const MinimalTemplate = ({ resume }) => {
  const { profileInfo, contactInfo, workExperience, education, skills, projects, certification } = resume;
  
  return (
    <div className="bg-white p-8 print:p-6" style={{ fontFamily: 'Helvetica, Arial, sans-serif' }}>
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-4xl font-bold text-slate-900 mb-2">
          {profileInfo?.fullName || 'Your Name'}
        </h1>
        <div className="h-px bg-slate-300 mb-3"></div>
        {profileInfo?.designation && (
          <p className="text-base text-slate-600 mb-2">{profileInfo.designation}</p>
        )}
        <div className="text-sm text-slate-600 space-y-1">
          <div className="flex flex-wrap gap-3">
            {contactInfo?.email && <span>{contactInfo.email}</span>}
            {contactInfo?.phone && <span>{contactInfo.phone}</span>}
            {contactInfo?.location && <span>{contactInfo.location}</span>}
          </div>
          {contactInfo?.linkedin && <div>LinkedIn: {contactInfo.linkedin}</div>}
          {contactInfo?.github && <div>GitHub: {contactInfo.github}</div>}
        </div>
      </div>

      {/* Summary */}
      {profileInfo?.summary && (
        <div className="mb-6">
          <p className="text-sm text-slate-700 leading-relaxed">{profileInfo.summary}</p>
        </div>
      )}

      {/* Work Experience */}
      {workExperience && workExperience.length > 0 && (
        <div className="mb-6">
          <h2 className="text-sm font-bold text-slate-900 mb-3 uppercase tracking-wider">Experience</h2>
          <div className="space-y-4 border-l-2 border-slate-300 pl-4">
            {workExperience.map((exp, index) => (
              <div key={index}>
                <h3 className="font-bold text-base text-slate-900">{exp.role}</h3>
                <p className="text-sm text-slate-600">{exp.company} • {exp.startDate} - {exp.endDate}</p>
                {exp.description && <p className="text-sm text-slate-700 mt-1">{exp.description}</p>}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Education */}
      {education && education.length > 0 && (
        <div className="mb-6">
          <h2 className="text-sm font-bold text-slate-900 mb-3 uppercase tracking-wider">Education</h2>
          <div className="space-y-3 border-l-2 border-slate-300 pl-4">
            {education.map((edu, index) => (
              <div key={index}>
                <h3 className="font-bold text-base text-slate-900">{edu.degree}</h3>
                <p className="text-sm text-slate-600">{edu.institution} • {edu.startDate} - {edu.endDate}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Skills */}
      {skills && skills.length > 0 && (
        <div className="mb-6">
          <h2 className="text-sm font-bold text-slate-900 mb-3 uppercase tracking-wider">Skills</h2>
          <div className="border-l-2 border-slate-300 pl-4">
            <div className="flex flex-wrap gap-2">
              {skills.map((skill, index) => (
                <span key={index} className="text-sm text-slate-700">{skill.name}{index < skills.length - 1 ? ',' : ''}</span>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Projects */}
      {projects && projects.length > 0 && (
        <div className="mb-6">
          <h2 className="text-sm font-bold text-slate-900 mb-3 uppercase tracking-wider">Projects</h2>
          <div className="space-y-3 border-l-2 border-slate-300 pl-4">
            {projects.map((project, index) => (
              <div key={index}>
                <h3 className="font-bold text-base text-slate-900">{project.title}</h3>
                {project.description && <p className="text-sm text-slate-700">{project.description}</p>}
                <div className="text-xs text-slate-600 mt-1 space-y-0.5">
                  {project.github && <div>GitHub: {project.github}</div>}
                  {project.liveDemo && <div>Live: {project.liveDemo}</div>}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Certifications */}
      {certification && certification.length > 0 && (
        <div>
          <h2 className="text-sm font-bold text-slate-900 mb-3 uppercase tracking-wider">Certifications</h2>
          <div className="space-y-2 border-l-2 border-slate-300 pl-4">
            {certification.map((cert, index) => (
              <div key={index}>
                <h3 className="font-semibold text-sm text-slate-900">{cert.title}</h3>
                <p className="text-sm text-slate-600">{cert.issuer} • {cert.year}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

// Professional Template - Sidebar layout (like the uploaded image)
const ProfessionalTemplate = ({ resume }) => {
  const { profileInfo, contactInfo, workExperience, education, skills, projects, certification } = resume;
  
  return (
    <div className="bg-white flex" style={{ fontFamily: 'Arial, sans-serif', minHeight: '100vh' }}>
      {/* Left Sidebar - Dark */}
      <div className="w-1/3 bg-slate-800 text-white p-6 print:p-4">
        {/* Contact Info */}
        <div className="mb-6">
          <h2 className="text-sm font-bold mb-3 uppercase tracking-wider border-b border-white/30 pb-2">Contact</h2>
          <div className="space-y-2 text-xs">
            {contactInfo?.email && <p className="break-words">{contactInfo.email}</p>}
            {contactInfo?.phone && <p>{contactInfo.phone}</p>}
            {contactInfo?.location && <p>{contactInfo.location}</p>}
            {contactInfo?.linkedin && <p className="break-words">{contactInfo.linkedin}</p>}
            {contactInfo?.github && <p className="break-words">{contactInfo.github}</p>}
          </div>
        </div>

        {/* Skills */}
        {skills && skills.length > 0 && (
          <div className="mb-6">
            <h2 className="text-sm font-bold mb-3 uppercase tracking-wider border-b border-white/30 pb-2">Skills</h2>
            <div className="space-y-2">
              {skills.map((skill, index) => (
                <div key={index}>
                  <p className="text-xs font-semibold mb-1">{skill.name}</p>
                  <div className="w-full bg-white/20 rounded-full h-1.5">
                    <div className="bg-emerald-400 h-1.5 rounded-full" style={{ width: `${skill.progress}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Education */}
        {education && education.length > 0 && (
          <div className="mb-6">
            <h2 className="text-sm font-bold mb-3 uppercase tracking-wider border-b border-white/30 pb-2">Education</h2>
            <div className="space-y-3">
              {education.map((edu, index) => (
                <div key={index}>
                  <h3 className="font-bold text-xs">{edu.degree}</h3>
                  <p className="text-xs text-white/80">{edu.institution}</p>
                  <p className="text-xs text-white/60">{edu.startDate} - {edu.endDate}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Certifications */}
        {certification && certification.length > 0 && (
          <div>
            <h2 className="text-sm font-bold mb-3 uppercase tracking-wider border-b border-white/30 pb-2">Certifications</h2>
            <div className="space-y-2">
              {certification.map((cert, index) => (
                <div key={index}>
                  <h3 className="font-semibold text-xs">{cert.title}</h3>
                  <p className="text-xs text-white/70">{cert.issuer} ({cert.year})</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Right Content */}
      <div className="flex-1 p-8 print:p-6">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-slate-900 mb-1">
            {profileInfo?.fullName || 'Your Name'}
          </h1>
          {profileInfo?.designation && (
            <p className="text-lg text-emerald-600 font-semibold">{profileInfo.designation}</p>
          )}
        </div>

        {/* Summary */}
        {profileInfo?.summary && (
          <div className="mb-6">
            <h2 className="text-base font-bold text-slate-900 mb-2 uppercase tracking-wide">MCA Student</h2>
            <p className="text-sm text-slate-700 leading-relaxed">{profileInfo.summary}</p>
          </div>
        )}

        {/* Work Experience */}
        {workExperience && workExperience.length > 0 && (
          <div className="mb-6">
            <h2 className="text-base font-bold text-slate-900 mb-3 uppercase tracking-wide border-b-2 border-slate-900 pb-1">Work Experience</h2>
            <div className="space-y-4">
              {workExperience.map((exp, index) => (
                <div key={index}>
                  <div className="flex justify-between items-baseline mb-1">
                    <h3 className="font-bold text-sm text-slate-900">{exp.role}</h3>
                    <span className="text-xs text-slate-600 italic">{exp.startDate} - {exp.endDate}</span>
                  </div>
                  <p className="text-sm text-slate-700 mb-1">{exp.company}</p>
                  {exp.description && <p className="text-sm text-slate-700">{exp.description}</p>}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Projects */}
        {projects && projects.length > 0 && (
          <div>
            <h2 className="text-base font-bold text-slate-900 mb-3 uppercase tracking-wide border-b-2 border-slate-900 pb-1">Projects</h2>
            <div className="space-y-4">
              {projects.map((project, index) => (
                <div key={index}>
                  <h3 className="font-bold text-sm text-slate-900">{project.title}</h3>
                  {project.description && <p className="text-sm text-slate-700">{project.description}</p>}
                  <div className="text-xs mt-1 text-emerald-600 space-y-0.5">
                    {project.github && <div>GitHub: {project.github}</div>}
                    {project.liveDemo && <div>Live: {project.liveDemo}</div>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const ResumePreview = ({ resume }) => {
  if (!resume) return null;

  const templateId = resume.template?.theme || 'modern';

  // Render based on selected template
  switch (templateId) {
    case 'classic':
      return <ClassicTemplate resume={resume} />;
    case 'minimal':
      return <MinimalTemplate resume={resume} />;
    case 'professional':
      return <ProfessionalTemplate resume={resume} />;
    case 'modern':
    default:
      return <ModernTemplate resume={resume} />;
  }
};

export default ResumePreview;
