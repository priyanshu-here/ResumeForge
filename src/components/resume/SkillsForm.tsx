import { useState } from 'react';
import { Skill } from '@/types/resume';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Plus, X, Sparkles } from 'lucide-react';

interface SkillsFormProps {
  data: Skill[];
  onAdd: (skill: Skill) => void;
  onUpdate: (id: string, skill: Partial<Skill>) => void;
  onRemove: (id: string) => void;
}

const levelColors = {
  beginner: 'bg-muted text-muted-foreground',
  intermediate: 'bg-primary/20 text-primary',
  advanced: 'bg-primary/40 text-primary',
  expert: 'bg-primary text-primary-foreground',
};

export function SkillsForm({ data, onAdd, onRemove }: SkillsFormProps) {
  const [newSkill, setNewSkill] = useState('');
  const [newLevel, setNewLevel] = useState<Skill['level']>('intermediate');

  const handleAdd = () => {
    if (newSkill.trim()) {
      onAdd({
        id: crypto.randomUUID(),
        name: newSkill.trim(),
        level: newLevel,
      });
      setNewSkill('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAdd();
    }
  };

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="flex gap-2">
        <div className="flex-1">
          <Input
            placeholder="Enter a skill (e.g., JavaScript)"
            value={newSkill}
            onChange={(e) => setNewSkill(e.target.value)}
            onKeyDown={handleKeyDown}
            className="transition-all focus:shadow-glow"
          />
        </div>
        <Select value={newLevel} onValueChange={(v) => setNewLevel(v as Skill['level'])}>
          <SelectTrigger className="w-[130px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="beginner">Beginner</SelectItem>
            <SelectItem value="intermediate">Intermediate</SelectItem>
            <SelectItem value="advanced">Advanced</SelectItem>
            <SelectItem value="expert">Expert</SelectItem>
          </SelectContent>
        </Select>
        <Button onClick={handleAdd} size="icon" variant="default">
          <Plus className="h-4 w-4" />
        </Button>
      </div>

      {data.length > 0 ? (
        <div className="flex flex-wrap gap-2">
          {data.map((skill, index) => (
            <Badge
              key={skill.id}
              variant="secondary"
              className={`${levelColors[skill.level]} px-3 py-1.5 text-sm font-medium animate-scale-in flex items-center gap-2`}
              style={{ animationDelay: `${index * 30}ms` }}
            >
              {skill.name}
              <button
                onClick={() => onRemove(skill.id)}
                className="ml-1 hover:text-destructive transition-colors"
              >
                <X className="h-3 w-3" />
              </button>
            </Badge>
          ))}
        </div>
      ) : (
        <div className="text-center py-8 text-muted-foreground">
          <Sparkles className="h-8 w-8 mx-auto mb-2 opacity-50" />
          <p className="text-sm">Add your skills to showcase your expertise</p>
        </div>
      )}

      <div className="flex gap-2 text-xs text-muted-foreground pt-2">
        <span className="flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-muted"></span> Beginner
        </span>
        <span className="flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-primary/20"></span> Intermediate
        </span>
        <span className="flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-primary/40"></span> Advanced
        </span>
        <span className="flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-primary"></span> Expert
        </span>
      </div>
    </div>
  );
}
