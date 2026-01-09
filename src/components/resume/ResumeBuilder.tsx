import { useRef, useState } from 'react';
import html2pdf from 'html2pdf.js';
import { useResumeData } from '@/hooks/useResumeData';
import { PersonalInfoForm } from './PersonalInfoForm';
import { EducationForm } from './EducationForm';
import { ExperienceForm } from './ExperienceForm';
import { SkillsForm } from './SkillsForm';
import { ProjectsForm } from './ProjectsForm';
import { ResumePreview } from './ResumePreview';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import { toast } from '@/hooks/use-toast';
import {
  User,
  GraduationCap,
  Briefcase,
  Sparkles,
  FolderKanban,
  Download,
  RotateCcw,
  FileText,
} from 'lucide-react';

export function ResumeBuilder() {
  const resumeRef = useRef<HTMLDivElement>(null);
  const [isExporting, setIsExporting] = useState(false);
  const {
    resumeData,
    updatePersonalInfo,
    addEducation,
    updateEducation,
    removeEducation,
    addExperience,
    updateExperience,
    removeExperience,
    addSkill,
    updateSkill,
    removeSkill,
    addProject,
    updateProject,
    removeProject,
    resetData,
  } = useResumeData();

  const handleExportPDF = async () => {
    if (!resumeRef.current) return;

    setIsExporting(true);
    try {
      const element = resumeRef.current;
      const opt = {
        margin: 0,
        filename: `${resumeData.personalInfo.fullName || 'resume'}.pdf`,
        image: { type: 'jpeg' as const, quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true },
        jsPDF: { unit: 'in' as const, format: 'letter' as const, orientation: 'portrait' as const },
      };

      await html2pdf().set(opt).from(element).save();
      toast({
        title: 'Resume exported!',
        description: 'Your resume has been downloaded as a PDF.',
      });
    } catch (error) {
      toast({
        title: 'Export failed',
        description: 'There was an error exporting your resume.',
        variant: 'destructive',
      });
    } finally {
      setIsExporting(false);
    }
  };

  const handleReset = () => {
    if (confirm('Are you sure you want to reset all data? This cannot be undone.')) {
      resetData();
      toast({
        title: 'Data reset',
        description: 'All resume data has been cleared.',
      });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 glass-effect border-b border-border">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="gradient-primary p-2 rounded-lg">
                <FileText className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">ResumeForge</h1>
                <p className="text-xs text-muted-foreground">Build your perfect resume</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={handleReset}
                className="text-muted-foreground hover:text-destructive"
              >
                <RotateCcw className="h-4 w-4 mr-2" />
                Reset
              </Button>
              <Button
                onClick={handleExportPDF}
                disabled={isExporting}
                className="gradient-primary text-primary-foreground shadow-glow"
              >
                <Download className="h-4 w-4 mr-2" />
                {isExporting ? 'Exporting...' : 'Download PDF'}
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6">
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Form Panel */}
          <Card className="p-0 overflow-hidden animate-slide-up">
            <Tabs defaultValue="personal" className="h-full">
              <div className="border-b border-border bg-muted/30 px-4">
                <TabsList className="h-14 bg-transparent gap-1 justify-start">
                  <TabsTrigger
                    value="personal"
                    className="data-[state=active]:bg-background data-[state=active]:shadow-sm gap-2"
                  >
                    <User className="h-4 w-4" />
                    <span className="hidden sm:inline">Personal</span>
                  </TabsTrigger>
                  <TabsTrigger
                    value="experience"
                    className="data-[state=active]:bg-background data-[state=active]:shadow-sm gap-2"
                  >
                    <Briefcase className="h-4 w-4" />
                    <span className="hidden sm:inline">Experience</span>
                  </TabsTrigger>
                  <TabsTrigger
                    value="education"
                    className="data-[state=active]:bg-background data-[state=active]:shadow-sm gap-2"
                  >
                    <GraduationCap className="h-4 w-4" />
                    <span className="hidden sm:inline">Education</span>
                  </TabsTrigger>
                  <TabsTrigger
                    value="skills"
                    className="data-[state=active]:bg-background data-[state=active]:shadow-sm gap-2"
                  >
                    <Sparkles className="h-4 w-4" />
                    <span className="hidden sm:inline">Skills</span>
                  </TabsTrigger>
                  <TabsTrigger
                    value="projects"
                    className="data-[state=active]:bg-background data-[state=active]:shadow-sm gap-2"
                  >
                    <FolderKanban className="h-4 w-4" />
                    <span className="hidden sm:inline">Projects</span>
                  </TabsTrigger>
                </TabsList>
              </div>
              <ScrollArea className="h-[calc(100vh-220px)]">
                <div className="p-6">
                  <TabsContent value="personal" className="mt-0">
                    <PersonalInfoForm
                      data={resumeData.personalInfo}
                      onChange={updatePersonalInfo}
                    />
                  </TabsContent>
                  <TabsContent value="experience" className="mt-0">
                    <ExperienceForm
                      data={resumeData.experience}
                      onAdd={addExperience}
                      onUpdate={updateExperience}
                      onRemove={removeExperience}
                    />
                  </TabsContent>
                  <TabsContent value="education" className="mt-0">
                    <EducationForm
                      data={resumeData.education}
                      onAdd={addEducation}
                      onUpdate={updateEducation}
                      onRemove={removeEducation}
                    />
                  </TabsContent>
                  <TabsContent value="skills" className="mt-0">
                    <SkillsForm
                      data={resumeData.skills}
                      onAdd={addSkill}
                      onUpdate={updateSkill}
                      onRemove={removeSkill}
                    />
                  </TabsContent>
                  <TabsContent value="projects" className="mt-0">
                    <ProjectsForm
                      data={resumeData.projects}
                      onAdd={addProject}
                      onUpdate={updateProject}
                      onRemove={removeProject}
                    />
                  </TabsContent>
                </div>
              </ScrollArea>
            </Tabs>
          </Card>

          {/* Preview Panel */}
          <div className="animate-slide-up" style={{ animationDelay: '100ms' }}>
            <div className="sticky top-24">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-foreground flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-success animate-pulse"></span>
                  Live Preview
                </h2>
                <span className="text-xs text-muted-foreground">Updates automatically</span>
              </div>
              <div className="bg-muted/50 rounded-xl p-4 overflow-auto max-h-[calc(100vh-180px)]">
                <div className="transform scale-[0.65] origin-top-left" style={{ width: '153.8%' }}>
                  <ResumePreview ref={resumeRef} data={resumeData} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
