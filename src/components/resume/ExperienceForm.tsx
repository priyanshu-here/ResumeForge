import { useState } from 'react';
import { Experience } from '@/types/resume';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Plus, Trash2, Briefcase, Building, MapPin, Calendar } from 'lucide-react';

interface ExperienceFormProps {
  data: Experience[];
  onAdd: (experience: Experience) => void;
  onUpdate: (id: string, experience: Partial<Experience>) => void;
  onRemove: (id: string) => void;
}

export function ExperienceForm({ data, onAdd, onUpdate, onRemove }: ExperienceFormProps) {
  const [isAdding, setIsAdding] = useState(false);
  const [newExperience, setNewExperience] = useState<Partial<Experience>>({
    company: '',
    position: '',
    location: '',
    startDate: '',
    endDate: '',
    current: false,
    description: '',
  });

  const handleAdd = () => {
    if (newExperience.company && newExperience.position) {
      onAdd({
        id: crypto.randomUUID(),
        company: newExperience.company || '',
        position: newExperience.position || '',
        location: newExperience.location || '',
        startDate: newExperience.startDate || '',
        endDate: newExperience.endDate || '',
        current: newExperience.current || false,
        description: newExperience.description || '',
      });
      setNewExperience({
        company: '',
        position: '',
        location: '',
        startDate: '',
        endDate: '',
        current: false,
        description: '',
      });
      setIsAdding(false);
    }
  };

  return (
    <div className="space-y-4 animate-fade-in">
      {data.map((exp, index) => (
        <Card key={exp.id} className="p-4 animate-scale-in" style={{ animationDelay: `${index * 50}ms` }}>
          <div className="flex justify-between items-start mb-3">
            <div>
              <div className="flex items-center gap-2 text-primary font-medium">
                <Briefcase className="h-4 w-4" />
                {exp.position}
              </div>
              <div className="text-sm text-muted-foreground">{exp.company}</div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onRemove(exp.id)}
              className="h-8 w-8 text-destructive hover:text-destructive hover:bg-destructive/10"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label className="text-xs text-muted-foreground">Company</Label>
                <Input
                  value={exp.company}
                  onChange={(e) => onUpdate(exp.id, { company: e.target.value })}
                  className="h-9"
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs text-muted-foreground">Position</Label>
                <Input
                  value={exp.position}
                  onChange={(e) => onUpdate(exp.id, { position: e.target.value })}
                  className="h-9"
                />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs text-muted-foreground">Location</Label>
              <Input
                value={exp.location}
                onChange={(e) => onUpdate(exp.id, { location: e.target.value })}
                className="h-9"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label className="text-xs text-muted-foreground">Start Date</Label>
                <Input
                  type="month"
                  value={exp.startDate}
                  onChange={(e) => onUpdate(exp.id, { startDate: e.target.value })}
                  className="h-9"
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs text-muted-foreground">End Date</Label>
                <Input
                  type="month"
                  value={exp.endDate}
                  onChange={(e) => onUpdate(exp.id, { endDate: e.target.value })}
                  disabled={exp.current}
                  className="h-9"
                />
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox
                id={`current-${exp.id}`}
                checked={exp.current}
                onCheckedChange={(checked) => onUpdate(exp.id, { current: checked as boolean })}
              />
              <Label htmlFor={`current-${exp.id}`} className="text-sm text-muted-foreground cursor-pointer">
                I currently work here
              </Label>
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs text-muted-foreground">Description</Label>
              <Textarea
                value={exp.description}
                onChange={(e) => onUpdate(exp.id, { description: e.target.value })}
                placeholder="Describe your responsibilities and achievements..."
                className="min-h-[80px] resize-none"
              />
            </div>
          </div>
        </Card>
      ))}

      {isAdding ? (
        <Card className="p-4 border-dashed border-primary/30 bg-primary/5 animate-scale-in">
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label className="text-xs flex items-center gap-1">
                  <Building className="h-3 w-3" /> Company
                </Label>
                <Input
                  placeholder="Company name"
                  value={newExperience.company}
                  onChange={(e) => setNewExperience({ ...newExperience, company: e.target.value })}
                  className="h-9"
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs flex items-center gap-1">
                  <Briefcase className="h-3 w-3" /> Position
                </Label>
                <Input
                  placeholder="Job title"
                  value={newExperience.position}
                  onChange={(e) => setNewExperience({ ...newExperience, position: e.target.value })}
                  className="h-9"
                />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs flex items-center gap-1">
                <MapPin className="h-3 w-3" /> Location
              </Label>
              <Input
                placeholder="City, Country"
                value={newExperience.location}
                onChange={(e) => setNewExperience({ ...newExperience, location: e.target.value })}
                className="h-9"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label className="text-xs flex items-center gap-1">
                  <Calendar className="h-3 w-3" /> Start Date
                </Label>
                <Input
                  type="month"
                  value={newExperience.startDate}
                  onChange={(e) => setNewExperience({ ...newExperience, startDate: e.target.value })}
                  className="h-9"
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs flex items-center gap-1">
                  <Calendar className="h-3 w-3" /> End Date
                </Label>
                <Input
                  type="month"
                  value={newExperience.endDate}
                  onChange={(e) => setNewExperience({ ...newExperience, endDate: e.target.value })}
                  disabled={newExperience.current}
                  className="h-9"
                />
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox
                id="current-new"
                checked={newExperience.current}
                onCheckedChange={(checked) => setNewExperience({ ...newExperience, current: checked as boolean })}
              />
              <Label htmlFor="current-new" className="text-sm text-muted-foreground cursor-pointer">
                I currently work here
              </Label>
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs">Description</Label>
              <Textarea
                placeholder="Describe your responsibilities and achievements..."
                value={newExperience.description}
                onChange={(e) => setNewExperience({ ...newExperience, description: e.target.value })}
                className="min-h-[80px] resize-none"
              />
            </div>
            <div className="flex gap-2 pt-2">
              <Button onClick={handleAdd} size="sm" className="flex-1">
                Add Experience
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
          Add Experience
        </Button>
      )}
    </div>
  );
}
