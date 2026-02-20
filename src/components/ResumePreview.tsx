import { ResumeData, ResumeTemplate, ColorTheme, COLOR_THEMES } from '@/types';

interface ResumePreviewProps {
  resume: ResumeData;
  template?: ResumeTemplate;
  colorTheme?: ColorTheme;
}

export default function ResumePreview({ resume, template = 'classic', colorTheme = 'teal' }: ResumePreviewProps) {
  const accentColor = COLOR_THEMES[colorTheme];
  // Check if section has content
  const hasPersonalInfo = resume.personalInfo.name || resume.personalInfo.email || 
                          resume.personalInfo.phone || resume.personalInfo.location;
  const hasLinks = resume.links.github.trim() || resume.links.linkedin.trim();
  const hasSummary = resume.summary.trim().length > 0;
  const hasExperience = resume.experience.length > 0 && 
                        resume.experience.some(e => e.company || e.title);
  const hasEducation = resume.education.length > 0 && 
                       resume.education.some(e => e.school);
  const hasProjects = resume.projects.length > 0 && 
                      resume.projects.some(p => p.name);
  const hasSkills = (resume.skills?.technical?.length || 0) > 0 || 
                    (resume.skills?.soft?.length || 0) > 0 || 
                    (resume.skills?.tools?.length || 0) > 0;

  const hasAnyContent = hasPersonalInfo || hasSummary || hasExperience || 
                        hasEducation || hasProjects || hasSkills;

  if (!hasAnyContent) {
    return (
      <div className="bg-white p-12 min-h-[800px] flex items-center justify-center text-neutral-400">
        <div className="text-center">
          <p className="text-lg mb-2">Your resume preview will appear here</p>
          <p className="text-sm">Start filling out the form to see your resume take shape</p>
        </div>
      </div>
    );
  }

  // Template-specific styles
  const getTemplateStyles = () => {
    switch (template) {
      case 'modern':
        return {
          container: 'bg-white min-h-[800px] max-w-[210mm] mx-auto shadow-sm resume-print-container flex',
          header: '',
          name: 'text-2xl font-bold tracking-tight mb-2',
          contact: 'flex flex-col gap-1 text-sm',
          sectionTitle: 'text-xs font-bold uppercase tracking-wider mb-3 pb-1 border-b-2',
          itemTitle: 'font-semibold',
          itemSubtitle: 'text-sm opacity-80',
          itemDate: 'text-xs opacity-70',
          description: 'text-sm leading-relaxed mt-1 opacity-90',
          skills: 'text-sm',
        };
      case 'minimal':
        return {
          container: 'bg-white p-12 min-h-[800px] max-w-[210mm] mx-auto shadow-sm resume-print-container',
          header: 'mb-8 print-spacing',
          name: 'text-3xl font-light tracking-tight mb-4 text-neutral-900',
          contact: 'flex flex-wrap gap-x-6 gap-y-1 text-sm text-neutral-500',
          sectionTitle: 'text-sm font-normal uppercase tracking-wider text-neutral-400 mb-4 border-b border-neutral-200 pb-2 print-spacing',
          itemTitle: 'font-medium text-neutral-900',
          itemSubtitle: 'text-sm text-neutral-500',
          itemDate: 'text-sm text-neutral-400',
          description: 'text-sm leading-relaxed text-neutral-600 mt-2',
          skills: 'text-sm text-neutral-600',
        };
      case 'classic':
      default:
        return {
          container: 'bg-white p-12 min-h-[800px] max-w-[210mm] mx-auto shadow-sm resume-print-container',
          header: 'mb-6 pb-6 border-b border-neutral-200 print-spacing',
          name: 'text-3xl font-medium tracking-tight mb-3 text-neutral-900',
          contact: 'flex flex-wrap gap-x-6 gap-y-1 text-sm text-neutral-500',
          sectionTitle: 'text-sm font-medium uppercase tracking-wider text-neutral-500 mb-4 print-spacing',
          itemTitle: 'font-medium text-neutral-900',
          itemSubtitle: 'text-sm text-neutral-500',
          itemDate: 'text-sm text-neutral-500',
          description: 'text-sm leading-relaxed text-neutral-700 mt-1',
          skills: 'text-sm text-neutral-700',
        };
    }
  };

  const styles = getTemplateStyles();

  // Modern template: two-column layout
  if (template === 'modern') {
    return (
      <div className={styles.container}>
        {/* Left Sidebar */}
        <aside 
          className="w-[35%] p-8 text-white"
          style={{ backgroundColor: accentColor }}
        >
          {/* Name */}
          {resume.personalInfo.name && (
            <h1 className={styles.name} style={{ color: 'white' }}>
              {resume.personalInfo.name}
            </h1>
          )}
          
          {/* Contact Info */}
          <div className={`${styles.contact} mt-6`} style={{ color: 'rgba(255,255,255,0.9)' }}>
            {resume.personalInfo.email && <span>{resume.personalInfo.email}</span>}
            {resume.personalInfo.phone && <span>{resume.personalInfo.phone}</span>}
            {resume.personalInfo.location && <span>{resume.personalInfo.location}</span>}
          </div>

          {/* Links */}
          {hasLinks && (
            <div className="mt-6 space-y-1 text-sm" style={{ color: 'rgba(255,255,255,0.85)' }}>
              {resume.links.github.trim() && <div>{resume.links.github}</div>}
              {resume.links.linkedin.trim() && <div>{resume.links.linkedin}</div>}
            </div>
          )}

          {/* Skills in sidebar */}
          {hasSkills && (
            <div className="mt-8">
              <h2 className={styles.sectionTitle} style={{ borderColor: 'rgba(255,255,255,0.3)', color: 'white' }}>
                Skills
              </h2>
              <div className="space-y-3">
                {(resume.skills?.technical?.length || 0) > 0 && (
                  <div>
                    <span className="text-xs font-medium uppercase opacity-80">Technical:</span>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {resume.skills.technical.map(skill => (
                        <span key={skill} className="text-sm opacity-90">{skill}</span>
                      ))}
                    </div>
                  </div>
                )}
                {(resume.skills?.soft?.length || 0) > 0 && (
                  <div>
                    <span className="text-xs font-medium uppercase opacity-80">Soft:</span>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {resume.skills.soft.map(skill => (
                        <span key={skill} className="text-sm opacity-90">{skill}</span>
                      ))}
                    </div>
                  </div>
                )}
                {(resume.skills?.tools?.length || 0) > 0 && (
                  <div>
                    <span className="text-xs font-medium uppercase opacity-80">Tools:</span>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {resume.skills.tools.map(skill => (
                        <span key={skill} className="text-sm opacity-90">{skill}</span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Education in sidebar */}
          {hasEducation && (
            <div className="mt-8">
              <h2 className={styles.sectionTitle} style={{ borderColor: 'rgba(255,255,255,0.3)', color: 'white' }}>
                Education
              </h2>
              <div className="space-y-3">
                {resume.education.filter(edu => edu.school).map((edu) => (
                  <div key={edu.id}>
                    <h3 className="font-medium text-sm">{edu.school}</h3>
                    <div className="text-sm opacity-80">{edu.degree}{edu.field && `, ${edu.field}`}</div>
                    <div className="text-xs opacity-70">{edu.startDate}{edu.startDate && edu.endDate && ' — '}{edu.endDate}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </aside>

        {/* Main Content */}
        <main className="w-[65%] p-8 bg-white">
          {/* Summary */}
          {hasSummary && (
            <section className="mb-6">
              <h2 className={styles.sectionTitle} style={{ borderColor: accentColor, color: accentColor }}>
                Summary
              </h2>
              <p className={styles.description} style={{ color: '#374151' }}>{resume.summary}</p>
            </section>
          )}

          {/* Experience */}
          {hasExperience && (
            <section className="mb-6">
              <h2 className={styles.sectionTitle} style={{ borderColor: accentColor, color: accentColor }}>
                Experience
              </h2>
              <div className="space-y-4">
                {resume.experience.filter(exp => exp.company || exp.title).map((exp) => (
                  <div key={exp.id}>
                    <div className="flex justify-between items-baseline">
                      <h3 className={styles.itemTitle} style={{ color: '#111827' }}>{exp.title}</h3>
                      <span className={styles.itemDate} style={{ color: '#6B7280' }}>
                        {exp.startDate}{exp.startDate && exp.endDate && ' — '}{exp.endDate}
                      </span>
                    </div>
                    <div className={styles.itemSubtitle} style={{ color: '#4B5563' }}>
                      {exp.company}{exp.location && exp.company && ', '}{exp.location}
                    </div>
                    {exp.description && (
                      <p className={styles.description} style={{ color: '#374151' }}>{exp.description}</p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Projects */}
          {hasProjects && (
            <section className="mb-6">
              <h2 className={styles.sectionTitle} style={{ borderColor: accentColor, color: accentColor }}>
                Projects
              </h2>
              <div className="space-y-4">
                {resume.projects.filter(proj => proj.name).map((proj) => (
                  <div key={proj.id}>
                    <div className="flex items-baseline justify-between">
                      <h3 className={styles.itemTitle} style={{ color: '#111827' }}>{proj.name}</h3>
                    </div>
                    {proj.description && (
                      <p className={styles.description} style={{ color: '#374151' }}>{proj.description}</p>
                    )}
                    {proj.techStack.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mt-1">
                        {proj.techStack.map(tech => (
                          <span key={tech} className="text-xs px-2 py-0.5 rounded" style={{ backgroundColor: `${accentColor}20`, color: accentColor }}>
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}
        </main>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      {/* Header - Personal Info */}
      {hasPersonalInfo && (
        <header className={styles.header}>
          {resume.personalInfo.name && (
            <h1 className={styles.name} style={template === 'classic' ? { color: accentColor } : undefined}>
              {resume.personalInfo.name}
            </h1>
          )}
          <div className={styles.contact}>
            {resume.personalInfo.email && <span>{resume.personalInfo.email}</span>}
            {resume.personalInfo.phone && <span>{resume.personalInfo.phone}</span>}
            {resume.personalInfo.location && <span>{resume.personalInfo.location}</span>}
          </div>
          {hasLinks && (
            <div className="flex gap-6 mt-2 text-sm text-neutral-500">
              {resume.links.github.trim() && (
                <span>{resume.links.github}</span>
              )}
              {resume.links.linkedin.trim() && (
                <span>{resume.links.linkedin}</span>
              )}
            </div>
          )}
        </header>
      )}

      {/* Summary */}
      {hasSummary && (
        <section className="mb-6">
          <h2 className={styles.sectionTitle} style={template !== 'minimal' ? { color: accentColor, borderColor: template === 'classic' ? accentColor : undefined } : undefined}>
            Summary
          </h2>
          <p className={styles.description}>{resume.summary}</p>
        </section>
      )}

      {/* Experience */}
      {hasExperience && (
        <section className="mb-6">
          <h2 className={styles.sectionTitle} style={template !== 'minimal' ? { color: accentColor, borderColor: template === 'classic' ? accentColor : undefined } : undefined}>
            Experience
          </h2>
          <div className={template === 'minimal' ? 'space-y-6' : 'space-y-5'}>
            {resume.experience
              .filter(exp => exp.company || exp.title)
              .map((exp) => (
                <div key={exp.id}>
                  <div className="flex justify-between items-baseline mb-1">
                    <h3 className={styles.itemTitle}>{exp.title}</h3>
                    {(exp.startDate || exp.endDate) && (
                      <span className={styles.itemDate}>
                        {exp.startDate}{exp.startDate && exp.endDate && ' — '}{exp.endDate}
                      </span>
                    )}
                  </div>
                  <div className={styles.itemSubtitle}>
                    {exp.company}{exp.location && exp.company && ', '}{exp.location}
                  </div>
                  {exp.description && (
                    <p className={styles.description}>{exp.description}</p>
                  )}
                </div>
              ))}
          </div>
        </section>
      )}

      {/* Education */}
      {hasEducation && (
        <section className="mb-6">
          <h2 className={styles.sectionTitle} style={template !== 'minimal' ? { color: accentColor, borderColor: template === 'classic' ? accentColor : undefined } : undefined}>
            Education
          </h2>
          <div className={template === 'minimal' ? 'space-y-6' : 'space-y-4'}>
            {resume.education
              .filter(edu => edu.school)
              .map((edu) => (
                <div key={edu.id}>
                  <div className="flex justify-between items-baseline mb-1">
                    <h3 className={styles.itemTitle}>{edu.school}</h3>
                    {(edu.startDate || edu.endDate) && (
                      <span className={styles.itemDate}>
                        {edu.startDate}{edu.startDate && edu.endDate && ' — '}{edu.endDate}
                      </span>
                    )}
                  </div>
                  <div className={styles.itemSubtitle}>
                    {edu.degree}{edu.field && (edu.degree ? ', ' : '')}{edu.field}
                  </div>
                </div>
              ))}
          </div>
        </section>
      )}

      {/* Projects */}
      {hasProjects && (
        <section className="mb-6">
          <h2 className={styles.sectionTitle} style={template !== 'minimal' ? { color: accentColor, borderColor: template === 'classic' ? accentColor : undefined } : undefined}>
            Projects
          </h2>
          <div className={template === 'minimal' ? 'space-y-6' : 'space-y-4'}>
            {resume.projects
              .filter(proj => proj.name)
              .map((proj) => (
                <div key={proj.id} className="p-4 border border-neutral-200 rounded-lg">
                  <div className="flex items-baseline justify-between mb-2">
                    <h3 className={styles.itemTitle}>{proj.name}</h3>
                    <div className="flex gap-2">
                      {proj.liveUrl.trim() && (
                        <span className="text-neutral-400" title="Live URL">
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                            <polyline points="15 3 21 3 21 9" />
                            <line x1="10" y1="14" x2="21" y2="3" />
                          </svg>
                        </span>
                      )}
                      {proj.githubUrl.trim() && (
                        <span className="text-neutral-400" title="GitHub">
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                          </svg>
                        </span>
                      )}
                    </div>
                  </div>
                  {proj.description && (
                    <p className={`${styles.description} mb-2`}>{proj.description}</p>
                  )}
                  {proj.techStack.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {proj.techStack.map(tech => (
                        <span key={tech} className="px-2 py-0.5 bg-neutral-100 text-neutral-600 text-xs rounded">
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
          </div>
        </section>
      )}

      {/* Skills */}
      {hasSkills && (
        <section>
          <h2 className={styles.sectionTitle} style={template !== 'minimal' ? { color: accentColor, borderColor: template === 'classic' ? accentColor : undefined } : undefined}>
            Skills
          </h2>
          <div className="space-y-3">
            {(resume.skills?.technical?.length || 0) > 0 && (
              <div>
                <span className="text-xs font-medium text-neutral-500 uppercase">Technical:</span>
                <div className="flex flex-wrap gap-1.5 mt-1">
                  {resume.skills.technical.map(skill => (
                    <span key={skill} className="px-2 py-0.5 bg-neutral-100 text-neutral-700 text-sm rounded">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}
            {(resume.skills?.soft?.length || 0) > 0 && (
              <div>
                <span className="text-xs font-medium text-neutral-500 uppercase">Soft Skills:</span>
                <div className="flex flex-wrap gap-1.5 mt-1">
                  {resume.skills.soft.map(skill => (
                    <span key={skill} className="px-2 py-0.5 bg-neutral-100 text-neutral-700 text-sm rounded">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}
            {(resume.skills?.tools?.length || 0) > 0 && (
              <div>
                <span className="text-xs font-medium text-neutral-500 uppercase">Tools:</span>
                <div className="flex flex-wrap gap-1.5 mt-1">
                  {resume.skills.tools.map(skill => (
                    <span key={skill} className="px-2 py-0.5 bg-neutral-100 text-neutral-700 text-sm rounded">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  );
}
