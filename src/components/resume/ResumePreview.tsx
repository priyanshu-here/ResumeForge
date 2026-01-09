import { forwardRef } from 'react';
import { ResumeData } from '@/types/resume';
import { Mail, Phone, MapPin, Linkedin, Globe, Calendar } from 'lucide-react';

interface ResumePreviewProps {
  data: ResumeData;
}

function formatDate(dateStr: string): string {
  if (!dateStr) return '';
  const [year, month] = dateStr.split('-');
  const date = new Date(parseInt(year), parseInt(month) - 1);
  return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
}

export const ResumePreview = forwardRef<HTMLDivElement, ResumePreviewProps>(
  ({ data }, ref) => {
    const { personalInfo, education, experience, skills, projects } = data;
    const hasContent = personalInfo.fullName || education.length > 0 || experience.length > 0 || skills.length > 0;

    return (
      <div
        ref={ref}
        className="resume-font bg-card text-card-foreground p-8 min-h-[1056px] w-full max-w-[816px] mx-auto shadow-lg"
        style={{ fontSize: '11pt', lineHeight: '1.4' }}
      >
        {!hasContent ? (
          <div className="flex flex-col items-center justify-center h-full text-muted-foreground">
            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
              <span className="text-2xl">📝</span>
            </div>
            <p className="text-lg font-medium">Your resume preview will appear here</p>
            <p className="text-sm">Start filling in your details on the left</p>
          </div>
        ) : (
          <div className="space-y-5">
            {/* Header / Personal Info */}
            <header className="border-b-2 border-primary pb-4">
              <h1 className="text-3xl font-bold text-foreground tracking-tight">
                {personalInfo.fullName || 'Your Name'}
              </h1>
              <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2 text-sm text-muted-foreground">
                {personalInfo.email && (
                  <span className="flex items-center gap-1">
                    <Mail className="h-3 w-3" />
                    {personalInfo.email}
                  </span>
                )}
                {personalInfo.phone && (
                  <span className="flex items-center gap-1">
                    <Phone className="h-3 w-3" />
                    {personalInfo.phone}
                  </span>
                )}
                {personalInfo.location && (
                  <span className="flex items-center gap-1">
                    <MapPin className="h-3 w-3" />
                    {personalInfo.location}
                  </span>
                )}
                {personalInfo.linkedin && (
                  <span className="flex items-center gap-1">
                    <Linkedin className="h-3 w-3" />
                    {personalInfo.linkedin}
                  </span>
                )}
                {personalInfo.website && (
                  <span className="flex items-center gap-1">
                    <Globe className="h-3 w-3" />
                    {personalInfo.website}
                  </span>
                )}
              </div>
              {personalInfo.summary && (
                <p className="mt-3 text-sm text-foreground/80 leading-relaxed">
                  {personalInfo.summary}
                </p>
              )}
            </header>

            {/* Experience */}
            {experience.length > 0 && (
              <section>
                <h2 className="text-lg font-bold text-primary uppercase tracking-wide border-b border-border pb-1 mb-3">
                  Experience
                </h2>
                <div className="space-y-4">
                  {experience.map((exp) => (
                    <div key={exp.id}>
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-semibold text-foreground">{exp.position}</h3>
                          <p className="text-sm text-muted-foreground">
                            {exp.company}{exp.location && ` • ${exp.location}`}
                          </p>
                        </div>
                        <span className="text-xs text-muted-foreground flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {formatDate(exp.startDate)} — {exp.current ? 'Present' : formatDate(exp.endDate)}
                        </span>
                      </div>
                      {exp.description && (
                        <p className="mt-1 text-sm text-foreground/80 whitespace-pre-line">
                          {exp.description}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Education */}
            {education.length > 0 && (
              <section>
                <h2 className="text-lg font-bold text-primary uppercase tracking-wide border-b border-border pb-1 mb-3">
                  Education
                </h2>
                <div className="space-y-3">
                  {education.map((edu) => (
                    <div key={edu.id} className="flex justify-between items-start">
                      <div>
                        <h3 className="font-semibold text-foreground">
                          {edu.degree} in {edu.field}
                        </h3>
                        <p className="text-sm text-muted-foreground">{edu.institution}</p>
                      </div>
                      <span className="text-xs text-muted-foreground flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {formatDate(edu.startDate)} — {formatDate(edu.endDate)}
                      </span>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Projects */}
            {projects.length > 0 && (
              <section>
                <h2 className="text-lg font-bold text-primary uppercase tracking-wide border-b border-border pb-1 mb-3">
                  Projects
                </h2>
                <div className="space-y-3">
                  {projects.map((project) => (
                    <div key={project.id}>
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold text-foreground">{project.name}</h3>
                        {project.link && (
                          <span className="text-xs text-primary">({project.link})</span>
                        )}
                      </div>
                      <p className="text-sm text-foreground/80 mt-0.5">{project.description}</p>
                      {project.technologies && (
                        <p className="text-xs text-muted-foreground mt-1">
                          <span className="font-medium">Tech:</span> {project.technologies}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Skills */}
            {skills.length > 0 && (
              <section>
                <h2 className="text-lg font-bold text-primary uppercase tracking-wide border-b border-border pb-1 mb-3">
                  Skills
                </h2>
                <div className="flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <span
                      key={skill.id}
                      className="px-2 py-0.5 bg-secondary text-secondary-foreground rounded text-sm"
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>
              </section>
            )}
          </div>
        )}
      </div>
    );
  }
);

ResumePreview.displayName = 'ResumePreview';
