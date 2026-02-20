'use client';

import { useState, useEffect, useCallback } from 'react';
import { ResumeData, ResumeTemplate, ColorTheme, Project, sampleResumeData } from '@/types';
import { saveResumeData, loadResumeData, clearResumeData, saveTemplate, loadTemplate, saveColorTheme, loadColorTheme } from '@/lib/storage';
import { calculateATSScore, ATSScoreResult } from '@/lib/atsScoreNew';
import ResumePreview from '@/components/ResumePreview';
import ATSScore from '@/components/ATSScoreNew';
import TemplateTabs from '@/components/TemplateTabs';
import BulletGuidance from '@/components/BulletGuidance';
import SkillCategory from '@/components/SkillCategory';
import ProjectCard from '@/components/ProjectCard';
import TemplatePicker from '@/components/TemplatePicker';
import ColorThemePicker from '@/components/ColorThemePicker';

export default function BuilderPage() {
  const [resume, setResume] = useState<ResumeData>({
    personalInfo: { name: '', email: '', phone: '', location: '' },
    summary: '',
    education: [],
    experience: [],
    projects: [],
    skills: { technical: [], soft: [], tools: [] },
    links: { github: '', linkedin: '' },
  });
  const [suggestingSkills, setSuggestingSkills] = useState(false);
  const [template, setTemplate] = useState<ResumeTemplate>('classic');
  const [colorTheme, setColorTheme] = useState<ColorTheme>('teal');
  const [showPdfToast, setShowPdfToast] = useState(false);
  const [atsResult, setAtsResult] = useState<ATSScoreResult>({
    score: 0,
    maxScore: 100,
    breakdown: {
      name: 0,
      email: 0,
      phone: 0,
      linkedin: 0,
      github: 0,
      summary: 0,
      summaryActionVerbs: 0,
      experience: 0,
      education: 0,
      skills: 0,
      projects: 0,
    },
    suggestions: [],
    label: 'Needs Work',
    color: '#EF4444',
  });
  const [mounted, setMounted] = useState(false);
  const [lastSaved, setLastSaved] = useState<Date | null>(null);

  // Load data from localStorage on mount
  useEffect(() => {
    const savedData = loadResumeData();
    const savedTemplate = loadTemplate();
    const savedColor = loadColorTheme();
    setResume(savedData);
    setTemplate(savedTemplate);
    setColorTheme(savedColor);
    setMounted(true);
  }, []);

  // Calculate ATS score whenever resume changes
  useEffect(() => {
    if (mounted) {
      const result = calculateATSScore(resume);
      setAtsResult(result);
    }
  }, [resume, mounted]);

  // Auto-save to localStorage whenever resume changes
  useEffect(() => {
    if (mounted) {
      saveResumeData(resume);
      setLastSaved(new Date());
    }
  }, [resume, mounted]);

  const updateResume = useCallback((updater: (prev: ResumeData) => ResumeData) => {
    setResume(prev => updater(prev));
  }, []);

  const handleTemplateChange = (newTemplate: ResumeTemplate) => {
    setTemplate(newTemplate);
    saveTemplate(newTemplate);
  };

  const handleColorChange = (newColor: ColorTheme) => {
    setColorTheme(newColor);
    saveColorTheme(newColor);
  };

  const handleDownloadPDF = () => {
    setShowPdfToast(true);
    setTimeout(() => setShowPdfToast(false), 3000);
  };

  const loadSampleData = () => {
    setResume(sampleResumeData);
  };

  const clearData = () => {
    if (confirm('Are you sure you want to clear all data?')) {
      clearResumeData();
      setResume({
        personalInfo: { name: '', email: '', phone: '', location: '' },
        summary: '',
        education: [],
        experience: [],
        projects: [],
        skills: { technical: [], soft: [], tools: [] },
        links: { github: '', linkedin: '' },
      });
    }
  };

  const updatePersonalInfo = (field: keyof ResumeData['personalInfo'], value: string) => {
    updateResume(prev => ({
      ...prev,
      personalInfo: { ...prev.personalInfo, [field]: value }
    }));
  };

  const updateSummary = (value: string) => {
    updateResume(prev => ({ ...prev, summary: value }));
  };

  const addEducation = () => {
    const newEducation = {
      id: Date.now().toString(),
      school: '',
      degree: '',
      field: '',
      startDate: '',
      endDate: '',
    };
    updateResume(prev => ({ ...prev, education: [...prev.education, newEducation] }));
  };

  const updateEducation = (id: string, field: string, value: string) => {
    updateResume(prev => ({
      ...prev,
      education: prev.education.map(edu => 
        edu.id === id ? { ...edu, [field]: value } : edu
      )
    }));
  };

  const removeEducation = (id: string) => {
    updateResume(prev => ({
      ...prev,
      education: prev.education.filter(edu => edu.id !== id)
    }));
  };

  const addExperience = () => {
    const newExperience = {
      id: Date.now().toString(),
      company: '',
      title: '',
      location: '',
      startDate: '',
      endDate: '',
      description: '',
    };
    updateResume(prev => ({ ...prev, experience: [...prev.experience, newExperience] }));
  };

  const updateExperience = (id: string, field: string, value: string) => {
    updateResume(prev => ({
      ...prev,
      experience: prev.experience.map(exp => 
        exp.id === id ? { ...exp, [field]: value } : exp
      )
    }));
  };

  const removeExperience = (id: string) => {
    updateResume(prev => ({
      ...prev,
      experience: prev.experience.filter(exp => exp.id !== id)
    }));
  };

  const addProject = () => {
    const newProject: Project = {
      id: Date.now().toString(),
      name: '',
      description: '',
      techStack: [],
      liveUrl: '',
      githubUrl: '',
    };
    updateResume(prev => ({ ...prev, projects: [...prev.projects, newProject] }));
  };

  const updateProject = (id: string, field: keyof Project, value: string | string[]) => {
    updateResume(prev => ({
      ...prev,
      projects: prev.projects.map(proj => 
        proj.id === id ? { ...proj, [field]: value } : proj
      )
    }));
  };

  const removeProject = (id: string) => {
    updateResume(prev => ({
      ...prev,
      projects: prev.projects.filter(proj => proj.id !== id)
    }));
  };

  // Skills management
  const addSkill = (category: 'technical' | 'soft' | 'tools', skill: string) => {
    updateResume(prev => ({
      ...prev,
      skills: {
        ...prev.skills,
        [category]: [...prev.skills[category], skill]
      }
    }));
  };

  const removeSkill = (category: 'technical' | 'soft' | 'tools', skill: string) => {
    updateResume(prev => ({
      ...prev,
      skills: {
        ...prev.skills,
        [category]: prev.skills[category].filter(s => s !== skill)
      }
    }));
  };

  const suggestSkills = () => {
    setSuggestingSkills(true);
    setTimeout(() => {
      updateResume(prev => ({
        ...prev,
        skills: {
          technical: [...new Set([...prev.skills.technical, 'TypeScript', 'React', 'Node.js', 'PostgreSQL', 'GraphQL'])],
          soft: [...new Set([...prev.skills.soft, 'Team Leadership', 'Problem Solving'])],
          tools: [...new Set([...prev.skills.tools, 'Git', 'Docker', 'AWS'])],
        }
      }));
      setSuggestingSkills(false);
    }, 1000);
  };

  const updateLinks = (field: keyof ResumeData['links'], value: string) => {
    updateResume(prev => ({
      ...prev,
      links: { ...prev.links, [field]: value }
    }));
  };

  if (!mounted) {
    return (
      <main className="min-h-screen pt-16 flex items-center justify-center">
        <p className="text-neutral-500">Loading...</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen pt-16">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[calc(100vh-4rem)]">
          {/* Left: Form */}
          <div className="p-6 lg:p-8 border-r border-neutral-200 overflow-y-auto">
            <div className="max-w-xl mx-auto space-y-8 pb-20">
              {/* Header */}
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-2xl font-medium text-neutral-900">Resume Builder</h1>
                  {lastSaved && (
                    <p className="text-xs text-neutral-400 mt-1">
                      Auto-saved {lastSaved.toLocaleTimeString()}
                    </p>
                  )}
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={loadSampleData}
                    className="text-sm text-neutral-500 hover:text-neutral-900 transition-colors px-3 py-1.5"
                  >
                    Load Sample
                  </button>
                  <button
                    onClick={clearData}
                    className="text-sm text-red-500 hover:text-red-600 transition-colors px-3 py-1.5"
                  >
                    Clear
                  </button>
                </div>
              </div>

              {/* ATS Score */}
              <ATSScore result={atsResult} />

              {/* Personal Info */}
              <section className="space-y-4">
                <h2 className="text-sm font-medium text-neutral-500 uppercase tracking-wider">Personal Information</h2>
                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2">
                    <input
                      type="text"
                      placeholder="Full Name"
                      value={resume.personalInfo.name}
                      onChange={(e) => updatePersonalInfo('name', e.target.value)}
                      className="w-full px-4 py-3 border border-neutral-200 rounded-lg focus:outline-none focus:border-neutral-900 transition-colors"
                    />
                  </div>
                  <input
                    type="email"
                    placeholder="Email"
                    value={resume.personalInfo.email}
                    onChange={(e) => updatePersonalInfo('email', e.target.value)}
                    className="w-full px-4 py-3 border border-neutral-200 rounded-lg focus:outline-none focus:border-neutral-900 transition-colors"
                  />
                  <input
                    type="tel"
                    placeholder="Phone"
                    value={resume.personalInfo.phone}
                    onChange={(e) => updatePersonalInfo('phone', e.target.value)}
                    className="w-full px-4 py-3 border border-neutral-200 rounded-lg focus:outline-none focus:border-neutral-900 transition-colors"
                  />
                  <div className="col-span-2">
                    <input
                      type="text"
                      placeholder="Location"
                      value={resume.personalInfo.location}
                      onChange={(e) => updatePersonalInfo('location', e.target.value)}
                      className="w-full px-4 py-3 border border-neutral-200 rounded-lg focus:outline-none focus:border-neutral-900 transition-colors"
                    />
                  </div>
                </div>
              </section>

              {/* Summary */}
              <section className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-medium text-neutral-500 uppercase tracking-wider">Professional Summary</h2>
                  <span className="text-xs text-neutral-400">
                    {resume.summary.trim().split(/\s+/).filter(w => w.length > 0).length} words
                  </span>
                </div>
                <textarea
                  placeholder="Write a brief summary of your professional background (40-120 words recommended)..."
                  value={resume.summary}
                  onChange={(e) => updateSummary(e.target.value)}
                  rows={4}
                  className="w-full px-4 py-3 border border-neutral-200 rounded-lg focus:outline-none focus:border-neutral-900 transition-colors resize-none"
                />
              </section>

              {/* Experience */}
              <section className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-medium text-neutral-500 uppercase tracking-wider">Experience</h2>
                  <button
                    onClick={addExperience}
                    className="text-sm px-3 py-1.5 border border-neutral-200 rounded-lg hover:border-neutral-900 transition-colors"
                  >
                    + Add
                  </button>
                </div>
                <div className="space-y-4">
                  {resume.experience.map((exp) => (
                    <div key={exp.id} className="p-4 border border-neutral-200 rounded-lg space-y-3">
                      <div className="grid grid-cols-2 gap-3">
                        <input
                          type="text"
                          placeholder="Company"
                          value={exp.company}
                          onChange={(e) => updateExperience(exp.id, 'company', e.target.value)}
                          className="w-full px-3 py-2 border border-neutral-200 rounded-lg focus:outline-none focus:border-neutral-900 transition-colors"
                        />
                        <input
                          type="text"
                          placeholder="Title"
                          value={exp.title}
                          onChange={(e) => updateExperience(exp.id, 'title', e.target.value)}
                          className="w-full px-3 py-2 border border-neutral-200 rounded-lg focus:outline-none focus:border-neutral-900 transition-colors"
                        />
                      </div>
                      <div className="grid grid-cols-3 gap-3">
                        <input
                          type="text"
                          placeholder="Location"
                          value={exp.location}
                          onChange={(e) => updateExperience(exp.id, 'location', e.target.value)}
                          className="w-full px-3 py-2 border border-neutral-200 rounded-lg focus:outline-none focus:border-neutral-900 transition-colors"
                        />
                        <input
                          type="text"
                          placeholder="Start Date"
                          value={exp.startDate}
                          onChange={(e) => updateExperience(exp.id, 'startDate', e.target.value)}
                          className="w-full px-3 py-2 border border-neutral-200 rounded-lg focus:outline-none focus:border-neutral-900 transition-colors"
                        />
                        <input
                          type="text"
                          placeholder="End Date"
                          value={exp.endDate}
                          onChange={(e) => updateExperience(exp.id, 'endDate', e.target.value)}
                          className="w-full px-3 py-2 border border-neutral-200 rounded-lg focus:outline-none focus:border-neutral-900 transition-colors"
                        />
                      </div>
                      <textarea
                        placeholder="Description (include numbers for impact: 50%, 10k, $1M, etc.)"
                        value={exp.description}
                        onChange={(e) => updateExperience(exp.id, 'description', e.target.value)}
                        rows={3}
                        className="w-full px-3 py-2 border border-neutral-200 rounded-lg focus:outline-none focus:border-neutral-900 transition-colors resize-none"
                      />
                      <BulletGuidance text={exp.description} />
                      <button
                        onClick={() => removeExperience(exp.id)}
                        className="text-sm text-red-500 hover:text-red-600"
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
              </section>

              {/* Education */}
              <section className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-medium text-neutral-500 uppercase tracking-wider">Education</h2>
                  <button
                    onClick={addEducation}
                    className="text-sm px-3 py-1.5 border border-neutral-200 rounded-lg hover:border-neutral-900 transition-colors"
                  >
                    + Add
                  </button>
                </div>
                <div className="space-y-4">
                  {resume.education.map((edu) => (
                    <div key={edu.id} className="p-4 border border-neutral-200 rounded-lg space-y-3">
                      <div className="grid grid-cols-2 gap-3">
                        <input
                          type="text"
                          placeholder="School"
                          value={edu.school}
                          onChange={(e) => updateEducation(edu.id, 'school', e.target.value)}
                          className="w-full px-3 py-2 border border-neutral-200 rounded-lg focus:outline-none focus:border-neutral-900 transition-colors"
                        />
                        <input
                          type="text"
                          placeholder="Degree"
                          value={edu.degree}
                          onChange={(e) => updateEducation(edu.id, 'degree', e.target.value)}
                          className="w-full px-3 py-2 border border-neutral-200 rounded-lg focus:outline-none focus:border-neutral-900 transition-colors"
                        />
                      </div>
                      <div className="grid grid-cols-3 gap-3">
                        <input
                          type="text"
                          placeholder="Field of Study"
                          value={edu.field}
                          onChange={(e) => updateEducation(edu.id, 'field', e.target.value)}
                          className="w-full px-3 py-2 border border-neutral-200 rounded-lg focus:outline-none focus:border-neutral-900 transition-colors"
                        />
                        <input
                          type="text"
                          placeholder="Start Date"
                          value={edu.startDate}
                          onChange={(e) => updateEducation(edu.id, 'startDate', e.target.value)}
                          className="w-full px-3 py-2 border border-neutral-200 rounded-lg focus:outline-none focus:border-neutral-900 transition-colors"
                        />
                        <input
                          type="text"
                          placeholder="End Date"
                          value={edu.endDate}
                          onChange={(e) => updateEducation(edu.id, 'endDate', e.target.value)}
                          className="w-full px-3 py-2 border border-neutral-200 rounded-lg focus:outline-none focus:border-neutral-900 transition-colors"
                        />
                      </div>
                      <button
                        onClick={() => removeEducation(edu.id)}
                        className="text-sm text-red-500 hover:text-red-600"
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
              </section>

              {/* Projects */}
              <section className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-medium text-neutral-500 uppercase tracking-wider">Projects</h2>
                  <button
                    onClick={addProject}
                    className="text-sm px-3 py-1.5 border border-neutral-200 rounded-lg hover:border-neutral-900 transition-colors"
                  >
                    + Add Project
                  </button>
                </div>
                <div className="space-y-4">
                  {resume.projects.map((proj) => (
                    <ProjectCard
                      key={proj.id}
                      project={proj}
                      onUpdate={updateProject}
                      onRemove={removeProject}
                    />
                  ))}
                </div>
              </section>

              {/* Skills */}
              <section className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-medium text-neutral-500 uppercase tracking-wider">Skills</h2>
                  <button
                    onClick={suggestSkills}
                    disabled={suggestingSkills}
                    className="flex items-center gap-2 text-sm px-3 py-1.5 border border-neutral-200 rounded-lg hover:border-neutral-900 transition-colors disabled:opacity-50"
                  >
                    {suggestingSkills ? (
                      <>
                        <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/>
                        </svg>
                        Suggesting...
                      </>
                    ) : (
                      <>
                        <span>✨</span>
                        Suggest Skills
                      </>
                    )}
                  </button>
                </div>
                
                <div className="space-y-6">
                  <SkillCategory
                    title="Technical Skills"
                    skills={resume.skills.technical}
                    onAdd={(skill) => addSkill('technical', skill)}
                    onRemove={(skill) => removeSkill('technical', skill)}
                    placeholder="Add a technical skill..."
                  />
                  <SkillCategory
                    title="Soft Skills"
                    skills={resume.skills.soft}
                    onAdd={(skill) => addSkill('soft', skill)}
                    onRemove={(skill) => removeSkill('soft', skill)}
                    placeholder="Add a soft skill..."
                  />
                  <SkillCategory
                    title="Tools & Technologies"
                    skills={resume.skills.tools}
                    onAdd={(skill) => addSkill('tools', skill)}
                    onRemove={(skill) => removeSkill('tools', skill)}
                    placeholder="Add a tool or technology..."
                  />
                </div>
              </section>

              {/* Links */}
              <section className="space-y-4">
                <h2 className="text-sm font-medium text-neutral-500 uppercase tracking-wider">Links</h2>
                <div className="space-y-3">
                  <input
                    type="text"
                    placeholder="GitHub URL"
                    value={resume.links.github}
                    onChange={(e) => updateLinks('github', e.target.value)}
                    className="w-full px-4 py-3 border border-neutral-200 rounded-lg focus:outline-none focus:border-neutral-900 transition-colors"
                  />
                  <input
                    type="text"
                    placeholder="LinkedIn URL"
                    value={resume.links.linkedin}
                    onChange={(e) => updateLinks('linkedin', e.target.value)}
                    className="w-full px-4 py-3 border border-neutral-200 rounded-lg focus:outline-none focus:border-neutral-900 transition-colors"
                  />
                </div>
              </section>
            </div>
          </div>

          {/* Right: Preview */}
          <div className="hidden lg:block bg-neutral-100 p-8 overflow-y-auto">
            <div className="sticky top-0 space-y-4">
              {/* Template Picker */}
              <TemplatePicker 
                currentTemplate={template} 
                onTemplateChange={handleTemplateChange} 
              />
              
              {/* Color Theme Picker */}
              <ColorThemePicker 
                currentColor={colorTheme} 
                onColorChange={handleColorChange} 
              />
              
              {/* Download PDF Button */}
              <button
                onClick={handleDownloadPDF}
                className="w-full py-2.5 bg-neutral-900 text-white rounded-lg hover:bg-neutral-700 transition-colors text-sm font-medium flex items-center justify-center gap-2"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M8 2V10M8 10L5 7M8 10L11 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M2 10V12C2 13.1046 2.89543 14 4 14H12C13.1046 14 14 13.1046 14 12V10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                Download PDF
              </button>
              
              {/* Resume Preview */}
              <ResumePreview resume={resume} template={template} colorTheme={colorTheme} />
            </div>
          </div>
        </div>
      </div>
      
      {/* PDF Toast Notification */}
      {showPdfToast && (
        <div className="fixed bottom-6 right-6 bg-neutral-900 text-white px-4 py-3 rounded-lg shadow-lg flex items-center gap-3 z-50 animate-in fade-in slide-in-from-bottom-2">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M10 2V12M10 12L6 8M10 12L14 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M3 12V16C3 17.6569 4.34315 19 6 19H14C15.6569 19 17 17.6569 17 16V12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <span className="text-sm font-medium">PDF export ready! Check your downloads.</span>
        </div>
      )}
    </main>
  );
}
