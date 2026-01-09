import { useState } from 'react';
import { Project } from '@/types/resume';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Plus, Trash2, FolderKanban, Link as LinkIcon, Code } from 'lucide-react';

interface ProjectsFormProps {
  data: Project[];
  onAdd: (project: Project) => void;
  onUpdate: (id: string, project: Partial<Project>) => void;
  onRemove: (id: string) => void;
}

export function ProjectsForm({ data, onAdd, onUpdate, onRemove }: ProjectsFormProps) {
  const [isAdding, setIsAdding] = useState(false);
  const [newProject, setNewProject] = useState<Partial<Project>>({
    name: '',
    description: '',
    technologies: '',
    link: '',
  });

  const handleAdd = () => {
    if (newProject.name && newProject.description) {
      onAdd({
        id: crypto.randomUUID(),
        name: newProject.name || '',
        description: newProject.description || '',
        technologies: newProject.technologies || '',
        link: newProject.link,
      });
      setNewProject({
        name: '',
        description: '',
        technologies: '',
        link: '',
      });
      setIsAdding(false);
    }
  };

  return (
    <div className="space-y-4 animate-fade-in">
      {data.map((project, index) => (
        <Card key={project.id} className="p-4 animate-scale-in" style={{ animationDelay: `${index * 50}ms` }}>
          <div className="flex justify-between items-start mb-3">
            <div className="flex items-center gap-2 text-primary font-medium">
              <FolderKanban className="h-4 w-4" />
              {project.name}
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onRemove(project.id)}
              className="h-8 w-8 text-destructive hover:text-destructive hover:bg-destructive/10"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
          <div className="space-y-3">
            <div className="space-y-1.5">
              <Label className="text-xs text-muted-foreground">Project Name</Label>
              <Input
                value={project.name}
                onChange={(e) => onUpdate(project.id, { name: e.target.value })}
                className="h-9"
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs text-muted-foreground">Description</Label>
              <Textarea
                value={project.description}
                onChange={(e) => onUpdate(project.id, { description: e.target.value })}
                className="min-h-[60px] resize-none"
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs text-muted-foreground">Technologies Used</Label>
              <Input
                value={project.technologies}
                onChange={(e) => onUpdate(project.id, { technologies: e.target.value })}
                placeholder="e.g., React, Node.js, MongoDB"
                className="h-9"
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs text-muted-foreground">Project Link (optional)</Label>
              <Input
                value={project.link || ''}
                onChange={(e) => onUpdate(project.id, { link: e.target.value })}
                placeholder="https://github.com/..."
                className="h-9"
              />
            </div>
          </div>
        </Card>
      ))}

      {isAdding ? (
        <Card className="p-4 border-dashed border-primary/30 bg-primary/5 animate-scale-in">
          <div className="space-y-3">
            <div className="space-y-1.5">
              <Label className="text-xs flex items-center gap-1">
                <FolderKanban className="h-3 w-3" /> Project Name
              </Label>
              <Input
                placeholder="My Awesome Project"
                value={newProject.name}
                onChange={(e) => setNewProject({ ...newProject, name: e.target.value })}
                className="h-9"
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs">Description</Label>
              <Textarea
                placeholder="Describe what the project does and your role..."
                value={newProject.description}
                onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
                className="min-h-[60px] resize-none"
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs flex items-center gap-1">
                <Code className="h-3 w-3" /> Technologies
              </Label>
              <Input
                placeholder="React, TypeScript, Tailwind CSS"
                value={newProject.technologies}
                onChange={(e) => setNewProject({ ...newProject, technologies: e.target.value })}
                className="h-9"
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs flex items-center gap-1">
                <LinkIcon className="h-3 w-3" /> Link (optional)
              </Label>
              <Input
                placeholder="https://github.com/..."
                value={newProject.link}
                onChange={(e) => setNewProject({ ...newProject, link: e.target.value })}
                className="h-9"
              />
            </div>
            <div className="flex gap-2 pt-2">
              <Button onClick={handleAdd} size="sm" className="flex-1">
                Add Project
              </Button>
              <Button onClick={() => setIsAdding(false)} variant="outline" size="sm">
                Cancel
              </Button>
            </div>
          </div>
        </Card>
      ) : (
        <Button
          onClick={() => setIsAdding(true)}
          variant="outline"
          className="w-full border-dashed hover:border-primary hover:bg-primary/5"
        >
          <Plus className="h-4 w-4 mr-2" />
          Add Project
        </Button>
      )}
    </div>
  );
}
