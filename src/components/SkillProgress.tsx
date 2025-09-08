import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface SkillProgressProps {
  skills: {
    name: string;
    level: number;
    category: "technical" | "soft" | "domain";
    projects: number;
  }[];
}

const categoryColors = {
  technical: "primary",
  soft: "accent", 
  domain: "secondary"
} as const;

export const SkillProgress = ({ skills }: SkillProgressProps) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl font-semibold">Skills Development</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {skills.map((skill) => (
          <div key={skill.name} className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="font-medium text-foreground">{skill.name}</span>
                <Badge 
                  variant={categoryColors[skill.category]}
                  className="text-xs capitalize"
                >
                  {skill.category}
                </Badge>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <span>{skill.level}%</span>
                <span>•</span>
                <span>{skill.projects} projects</span>
              </div>
            </div>
            <Progress 
              value={skill.level} 
              className="h-2 bg-muted"
            />
          </div>
        ))}
      </CardContent>
    </Card>
  );
};