import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapPin, Clock, DollarSign, Users } from "lucide-react";
import type { Job } from "@/lib/mock-data";

interface JobCardProps {
  job: Job;
  onApply?: () => void;
  showApply?: boolean;
}

const JobCard = ({ job, onApply, showApply = true }: JobCardProps) => {
  const shiftVariant = job.shift === "night" ? "warning" : job.shift === "flexible" ? "info" : "success";

  return (
    <div className="glass rounded-lg p-6 hover:border-primary/30 transition-all duration-300 group animate-fade-in">
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
            {job.title}
          </h3>
          <p className="text-sm text-muted-foreground">{job.companyName}</p>
        </div>
        <Badge variant={shiftVariant}>{job.shift}</Badge>
      </div>

      <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{job.description}</p>

      <div className="flex flex-wrap gap-3 text-sm text-muted-foreground mb-4">
        <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5" />{job.location}</span>
        <span className="flex items-center gap-1"><DollarSign className="h-3.5 w-3.5" />{job.pay}</span>
        <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" />{job.shift} shift</span>
        <span className="flex items-center gap-1"><Users className="h-3.5 w-3.5" />{job.applicants} applicants</span>
      </div>

      <div className="flex items-center justify-between">
        <span className="text-xs text-muted-foreground">Posted {job.postedAt}</span>
        {showApply && (
          <Button size="sm" onClick={onApply} className="gradient-primary border-0 text-foreground font-semibold glow-primary">
            Apply Now
          </Button>
        )}
      </div>
    </div>
  );
};

export default JobCard;
