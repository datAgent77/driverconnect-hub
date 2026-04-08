import { ReactNode } from "react";

interface StatCardProps {
  label: string;
  value: string | number;
  icon: ReactNode;
  trend?: string;
}

const StatCard = ({ label, value, icon, trend }: StatCardProps) => (
  <div className="glass rounded-lg p-5 animate-fade-in">
    <div className="flex items-center justify-between mb-2">
      <span className="text-sm text-muted-foreground">{label}</span>
      <div className="h-9 w-9 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
        {icon}
      </div>
    </div>
    <p className="text-2xl font-bold text-foreground">{value}</p>
    {trend && <p className="text-xs text-success mt-1">{trend}</p>}
  </div>
);

export default StatCard;
