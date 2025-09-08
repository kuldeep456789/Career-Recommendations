import { Card, CardContent } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  gradient?: boolean;
}

export const StatsCard = ({ title, value, icon: Icon, trend, gradient = false }: StatsCardProps) => {
  return (
    <Card className={`relative overflow-hidden transition-all duration-300 hover:shadow-md ${gradient ? 'bg-gradient-to-br from-primary to-accent text-primary-foreground' : ''}`}>
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div className="space-y-2">
            <p className={`text-sm font-medium ${gradient ? 'text-primary-foreground/80' : 'text-muted-foreground'}`}>
              {title}
            </p>
            <p className={`text-2xl font-bold ${gradient ? 'text-primary-foreground' : 'text-foreground'}`}>
              {value}
            </p>
            {trend && (
              <p className={`text-xs flex items-center gap-1 ${
                gradient 
                  ? 'text-primary-foreground/80' 
                  : trend.isPositive ? 'text-success' : 'text-destructive'
              }`}>
                <span>{trend.isPositive ? '↗' : '↘'}</span>
                {Math.abs(trend.value)}% from last month
              </p>
            )}
          </div>
          <div className={`p-3 rounded-full ${
            gradient 
              ? 'bg-white/10' 
              : 'bg-primary/10'
          }`}>
            <Icon className={`w-6 h-6 ${gradient ? 'text-primary-foreground' : 'text-primary'}`} />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};