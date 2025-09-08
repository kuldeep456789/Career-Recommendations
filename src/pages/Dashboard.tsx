import { ProjectCard } from "@/components/ProjectCard";
import { SkillProgress } from "@/components/SkillProgress";
import { StatsCard } from "@/components/StatsCard";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  BookOpen, 
  Code, 
  Trophy, 
  TrendingUp, 
  Users, 
  Target,
  Plus,
  Filter,
  Search
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import heroImage from "@/assets/hero-image.jpg";

const mockProjects = [
  {
    title: "E-commerce Analytics Dashboard",
    description: "Built a comprehensive analytics dashboard for tracking customer behavior and sales performance using React, D3.js, and Node.js.",
    skills: ["React", "D3.js", "Node.js", "MongoDB", "Data Analysis"],
    status: "completed" as const,
    startDate: "Jan 2024",
    student: "Priya Sharma",
    githubUrl: "https://github.com",
    liveUrl: "https://demo.com"
  },
  {
    title: "AI-Powered Chatbot Integration",
    description: "Developing a customer service chatbot using natural language processing and machine learning algorithms.",
    skills: ["Python", "NLP", "TensorFlow", "Flask", "API Integration"],
    status: "in-progress" as const,
    startDate: "Feb 2024",
    student: "Amit Kumar",
    githubUrl: "https://github.com"
  },
  {
    title: "Mobile Banking App UI/UX Redesign",
    description: "Planning a complete redesign of a mobile banking application focusing on user experience and accessibility.",
    skills: ["Figma", "User Research", "Prototyping", "React Native"],
    status: "planning" as const,
    startDate: "Mar 2024",
    student: "Sneha Patel"
  }
];

const mockSkills = [
  { name: "JavaScript", level: 85, category: "technical" as const, projects: 12 },
  { name: "React", level: 78, category: "technical" as const, projects: 8 },
  { name: "Data Analysis", level: 72, category: "domain" as const, projects: 6 },
  { name: "Problem Solving", level: 88, category: "soft" as const, projects: 15 },
  { name: "Python", level: 65, category: "technical" as const, projects: 5 },
  { name: "Team Collaboration", level: 92, category: "soft" as const, projects: 10 }
];

export const Dashboard = () => {
  const navigate = useNavigate();
  
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-accent/5">
        <div className="container mx-auto px-4 py-12 lg:py-20">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div className="space-y-6">
              <div className="space-y-2">
                <Badge variant="primary" className="mb-4">
                  Labmentix Student Portal
                </Badge>
                <h1 className="text-4xl lg:text-5xl font-bold text-foreground leading-tight">
                  Transform Your Skills Into 
                  <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent"> Real-World Impact</span>
                </h1>
                <p className="text-xl text-muted-foreground leading-relaxed">
                  Track your journey from learning to building. Showcase projects, monitor skill development, and connect with industry mentors.
                </p>
              </div>
              <div className="flex flex-wrap gap-4">
                <Button 
                  variant="hero" 
                  size="lg" 
                  className="group"
                  onClick={() => navigate("/new-project")}
                >
                  <Plus className="w-4 h-4 mr-2 group-hover:rotate-90 transition-transform" />
                  Start New Project
                </Button>
                <Button 
                  variant="outline" 
                  size="lg"
                  onClick={() => navigate("/learning-goals")}
                >
                  <Target className="w-4 h-4 mr-2" />
                  Set Learning Goals
                </Button>
              </div>
            </div>
            <div className="relative">
              <img 
                src={heroImage}
                alt="Students working on technical projects"
                className="rounded-2xl shadow-2xl w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent rounded-2xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 border-b border-border/50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <StatsCard
              title="Active Projects"
              value={12}
              icon={Code}
              trend={{ value: 15, isPositive: true }}
            />
            <StatsCard
              title="Completed Projects"
              value={47}
              icon={Trophy}
              trend={{ value: 8, isPositive: true }}
              gradient
            />
            <StatsCard
              title="Skills Developed"
              value={23}
              icon={BookOpen}
              trend={{ value: 12, isPositive: true }}
            />
            <StatsCard
              title="Peer Collaborations"
              value={156}
              icon={Users}
              trend={{ value: 22, isPositive: true }}
            />
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Projects Section */}
            <div className="lg:col-span-2 space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-foreground">Recent Projects</h2>
                <div className="flex gap-2">
                  <Button variant="ghost" size="sm">
                    <Filter className="w-4 h-4 mr-2" />
                    Filter
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Search className="w-4 h-4 mr-2" />
                    Search
                  </Button>
                </div>
              </div>
              
              <div className="grid gap-6">
                {mockProjects.map((project, index) => (
                  <ProjectCard key={index} {...project} />
                ))}
              </div>
            </div>

            {/* Skills & Progress Sidebar */}
            <div className="space-y-6">
              <SkillProgress skills={mockSkills} />
              
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-primary" />
                    Learning Goals
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Complete Machine Learning Course</span>
                      <span className="text-muted-foreground">75%</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div className="bg-primary h-2 rounded-full" style={{ width: '75%' }}></div>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Build 3 Full-Stack Projects</span>
                      <span className="text-muted-foreground">67%</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div className="bg-accent h-2 rounded-full" style={{ width: '67%' }}></div>
                    </div>
                  </div>
                  
                  <Button 
                    variant="outline" 
                    className="w-full mt-4"
                    onClick={() => navigate("/learning-goals")}
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Add New Goal
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};