import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github, Calendar, User } from "lucide-react";

interface ProjectCardProps {
  title: string;
  description: string;
  skills: string[];
  status: "completed" | "in-progress" | "planning";
  startDate: string;
  student: string;
  githubUrl?: string;
  liveUrl?: string;
}

const statusColors = {
  completed: "success",
  "in-progress": "warning", 
  planning: "secondary"
} as const;

export const ProjectCard = ({ 
  title, 
  description, 
  skills, 
  status, 
  startDate, 
  student, 
  githubUrl, 
  liveUrl 
}: ProjectCardProps) => {
  return (
    <Card className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-border/50 hover:border-primary/20">
      <CardHeader>
        <div className="flex items-start justify-between">
          <CardTitle className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
            {title}
          </CardTitle>
          <Badge 
            variant={statusColors[status]} 
            className="capitalize"
          >
            {status.replace('-', ' ')}
          </Badge>
        </div>
        <p className="text-muted-foreground text-sm leading-relaxed">
          {description}
        </p>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <div className="flex flex-wrap gap-2">
          {skills.map((skill) => (
            <Badge key={skill} variant="outline" className="text-xs border-primary/20 text-primary hover:bg-primary/10">
              {skill}
            </Badge>
          ))}
        </div>
        
        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <User className="w-3 h-3" />
            {student}
          </div>
          <div className="flex items-center gap-1">
            <Calendar className="w-3 h-3" />
            {startDate}
          </div>
        </div>
        
        <div className="flex gap-2 pt-2">
          {githubUrl && (
            <Button variant="outline" size="sm" className="flex items-center gap-1">
              <Github className="w-3 h-3" />
              Code
            </Button>
          )}
          {liveUrl && (
            <Button variant="outline" size="sm" className="flex items-center gap-1">
              <ExternalLink className="w-3 h-3" />
              Live Demo
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
};