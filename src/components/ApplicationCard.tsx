import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Application } from "@/lib/mock-data";
import { MapPin, DollarSign, Clock } from "lucide-react";

interface ApplicationCardProps {
  application: Application;
  isEmployerView?: boolean;
  onAccept?: () => void;
  onReject?: () => void;
}

const statusVariant = (status: string) => {
  switch (status) {
    case "accepted": return "success";
    case "rejected": return "destructive";
    default: return "warning";
  }
};

const ApplicationCard = ({ application, isEmployerView, onAccept, onReject }: ApplicationCardProps) => (
  <div className="glass rounded-lg p-6 animate-fade-in">
    <div className="flex items-start justify-between mb-3">
      <div>
        <h3 className="text-lg font-semibold text-foreground">{application.job.title}</h3>
        <p className="text-sm text-muted-foreground">{application.job.companyName}</p>
      </div>
      <Badge variant={statusVariant(application.status)}>{application.status}</Badge>
    </div>

    <div className="flex flex-wrap gap-3 text-sm text-muted-foreground mb-4">
      <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5" />{application.job.location}</span>
      <span className="flex items-center gap-1"><DollarSign className="h-3.5 w-3.5" />{application.job.pay}</span>
      <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" />{application.job.shift}</span>
    </div>

    <div className="flex items-center justify-between">
      <span className="text-xs text-muted-foreground">Applied {application.appliedAt}</span>
      {isEmployerView && application.status === "pending" && (
        <div className="flex gap-2">
          <Button size="sm" onClick={onAccept} className="gradient-accent border-0 text-accent-foreground font-semibold">
            Accept
          </Button>
          <Button size="sm" variant="destructive" onClick={onReject}>
            Reject
          </Button>
        </div>
      )}
    </div>
  </div>
);

export default ApplicationCard;
