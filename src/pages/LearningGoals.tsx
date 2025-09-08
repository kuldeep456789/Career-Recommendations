import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Plus, Target, Calendar, TrendingUp } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";

const mockGoals = [
  {
    id: 1,
    title: "Complete Machine Learning Course",
    description: "Master ML fundamentals including supervised and unsupervised learning",
    progress: 75,
    targetDate: "Dec 2024",
    category: "Technical",
    status: "active"
  },
  {
    id: 2,
    title: "Build 3 Full-Stack Projects",
    description: "Create end-to-end web applications using modern tech stack",
    progress: 67,
    targetDate: "Jan 2025",
    category: "Project",
    status: "active"
  },
  {
    id: 3,
    title: "Learn TypeScript",
    description: "Master TypeScript for better code quality and development experience",
    progress: 100,
    targetDate: "Nov 2024",
    category: "Technical",
    status: "completed"
  }
];

export const LearningGoals = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [goals, setGoals] = useState(mockGoals);
  const [showAddForm, setShowAddForm] = useState(false);

  const handleAddGoal = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const newGoal = {
      id: goals.length + 1,
      title: formData.get('title') as string,
      description: formData.get('description') as string,
      progress: 0,
      targetDate: formData.get('targetDate') as string,
      category: formData.get('category') as string,
      status: 'active'
    };
    
    setGoals([...goals, newGoal]);
    setShowAddForm(false);
    toast({
      title: "Goal Added!",
      description: "Your new learning goal has been created successfully.",
    });
  };

  const updateProgress = (goalId: number, newProgress: number) => {
    setGoals(goals.map(goal => 
      goal.id === goalId 
        ? { ...goal, progress: newProgress, status: newProgress === 100 ? 'completed' : 'active' }
        : goal
    ));
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-4">
              <Button variant="ghost" onClick={() => navigate("/")} className="p-2">
                <ArrowLeft className="w-4 h-4" />
              </Button>
              <div>
                <h1 className="text-3xl font-bold text-foreground">Learning Goals</h1>
                <p className="text-muted-foreground">Track and manage your learning objectives</p>
              </div>
            </div>
            <Button onClick={() => setShowAddForm(true)}>
              <Plus className="w-4 h-4 mr-2" />
              Add New Goal
            </Button>
          </div>

          {/* Stats Overview */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-3">
                  <Target className="w-8 h-8 text-primary" />
                  <div>
                    <p className="text-2xl font-bold">{goals.filter(g => g.status === 'active').length}</p>
                    <p className="text-sm text-muted-foreground">Active Goals</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-3">
                  <TrendingUp className="w-8 h-8 text-accent" />
                  <div>
                    <p className="text-2xl font-bold">{goals.filter(g => g.status === 'completed').length}</p>
                    <p className="text-sm text-muted-foreground">Completed</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-3">
                  <Calendar className="w-8 h-8 text-secondary" />
                  <div>
                    <p className="text-2xl font-bold">{Math.round(goals.reduce((acc, goal) => acc + goal.progress, 0) / goals.length)}%</p>
                    <p className="text-sm text-muted-foreground">Avg Progress</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Add Goal Form */}
          {showAddForm && (
            <Card className="mb-8">
              <CardHeader>
                <CardTitle>Add New Learning Goal</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleAddGoal} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="title">Goal Title</Label>
                      <Input name="title" placeholder="Enter your learning goal" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="category">Category</Label>
                      <Input name="category" placeholder="e.g., Technical, Project, Certification" required />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="description">Description</Label>
                    <Textarea name="description" placeholder="Describe what you want to achieve" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="targetDate">Target Completion</Label>
                    <Input name="targetDate" placeholder="e.g., Dec 2024" required />
                  </div>
                  <div className="flex gap-4">
                    <Button type="submit">Add Goal</Button>
                    <Button type="button" variant="outline" onClick={() => setShowAddForm(false)}>
                      Cancel
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          )}

          {/* Goals List */}
          <div className="space-y-6">
            {goals.map((goal) => (
              <Card key={goal.id} className={goal.status === 'completed' ? 'opacity-75' : ''}>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div className="flex items-start justify-between">
                      <div className="space-y-2">
                        <div className="flex items-center gap-3">
                          <h3 className="text-lg font-semibold">{goal.title}</h3>
                          <Badge variant={goal.status === 'completed' ? 'default' : 'secondary'}>
                            {goal.category}
                          </Badge>
                        </div>
                        <p className="text-muted-foreground">{goal.description}</p>
                        <p className="text-sm text-muted-foreground">Target: {goal.targetDate}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-primary">{goal.progress}%</p>
                        <p className="text-sm text-muted-foreground">Progress</p>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <Progress value={goal.progress} className="h-2" />
                      <div className="flex gap-2">
                        {[25, 50, 75, 100].map((value) => (
                          <Button
                            key={value}
                            variant="outline"
                            size="sm"
                            onClick={() => updateProgress(goal.id, value)}
                            className={goal.progress >= value ? 'bg-primary/10' : ''}
                          >
                            {value}%
                          </Button>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};