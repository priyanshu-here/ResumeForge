import { PersonalInfo } from '@/types/resume';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { User, Mail, Phone, MapPin, Linkedin, Globe } from 'lucide-react';

interface PersonalInfoFormProps {
  data: PersonalInfo;
  onChange: (field: string, value: string) => void;
}

export function PersonalInfoForm({ data, onChange }: PersonalInfoFormProps) {
  return (
    <div className="space-y-4 animate-fade-in">
      <div className="grid gap-4">
        <div className="space-y-2">
          <Label htmlFor="fullName" className="flex items-center gap-2 text-foreground/80">
            <User className="h-4 w-4 text-primary" />
            Full Name
          </Label>
          <Input
            id="fullName"
            placeholder="John Doe"
            value={data.fullName}
            onChange={(e) => onChange('fullName', e.target.value)}
            className="transition-all focus:shadow-glow"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="email" className="flex items-center gap-2 text-foreground/80">
              <Mail className="h-4 w-4 text-primary" />
              Email
            </Label>
            <Input
              id="email"
              type="email"
              placeholder="john@example.com"
              value={data.email}
              onChange={(e) => onChange('email', e.target.value)}
              className="transition-all focus:shadow-glow"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone" className="flex items-center gap-2 text-foreground/80">
              <Phone className="h-4 w-4 text-primary" />
              Phone
            </Label>
            <Input
              id="phone"
              type="tel"
              placeholder="+1 (555) 123-4567"
              value={data.phone}
              onChange={(e) => onChange('phone', e.target.value)}
              className="transition-all focus:shadow-glow"
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="location" className="flex items-center gap-2 text-foreground/80">
            <MapPin className="h-4 w-4 text-primary" />
            Location
          </Label>
          <Input
            id="location"
            placeholder="New York, NY"
            value={data.location}
            onChange={(e) => onChange('location', e.target.value)}
            className="transition-all focus:shadow-glow"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="linkedin" className="flex items-center gap-2 text-foreground/80">
              <Linkedin className="h-4 w-4 text-primary" />
              LinkedIn (optional)
            </Label>
            <Input
              id="linkedin"
              placeholder="linkedin.com/in/johndoe"
              value={data.linkedin || ''}
              onChange={(e) => onChange('linkedin', e.target.value)}
              className="transition-all focus:shadow-glow"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="website" className="flex items-center gap-2 text-foreground/80">
              <Globe className="h-4 w-4 text-primary" />
              Website (optional)
            </Label>
            <Input
              id="website"
              placeholder="johndoe.com"
              value={data.website || ''}
              onChange={(e) => onChange('website', e.target.value)}
              className="transition-all focus:shadow-glow"
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="summary" className="text-foreground/80">
            Professional Summary
          </Label>
          <Textarea
            id="summary"
            placeholder="A brief summary of your professional background and career objectives..."
            value={data.summary}
            onChange={(e) => onChange('summary', e.target.value)}
            className="min-h-[100px] resize-none transition-all focus:shadow-glow"
          />
        </div>
      </div>
    </div>
  );
}
