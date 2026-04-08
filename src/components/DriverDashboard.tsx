import { mockApplications, mockJobs } from "@/lib/mock-data";
import ApplicationCard from "@/components/ApplicationCard";
import StatCard from "@/components/StatCard";
import { Briefcase, CheckCircle, Clock, Eye } from "lucide-react";

const DriverDashboard = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8 animate-fade-in">
        <h1 className="text-3xl font-bold text-foreground">Driver Dashboard</h1>
        <p className="text-muted-foreground mt-1">Track your applications and opportunities</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <StatCard label="Applications" value={3} icon={<Briefcase className="h-5 w-5" />} />
        <StatCard label="Accepted" value={1} icon={<CheckCircle className="h-5 w-5" />} trend="+1 this week" />
        <StatCard label="Pending" value={1} icon={<Clock className="h-5 w-5" />} />
        <StatCard label="Profile Views" value={24} icon={<Eye className="h-5 w-5" />} trend="+8 this week" />
      </div>

      {/* Applications */}
      <div className="mb-8">
        <h2 className="text-xl font-semibold text-foreground mb-4">Your Applications</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {mockApplications.map((app) => (
            <ApplicationCard key={app.id} application={app} />
          ))}
        </div>
      </div>

      {/* Recommended */}
      <div>
        <h2 className="text-xl font-semibold text-foreground mb-4">Recommended for You</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {mockJobs.slice(0, 2).map((job) => (
            <div key={job.id} className="glass rounded-lg p-5 animate-fade-in">
              <h3 className="font-semibold text-foreground">{job.title}</h3>
              <p className="text-sm text-muted-foreground">{job.companyName} · {job.location}</p>
              <p className="text-sm text-primary font-medium mt-1">{job.pay}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DriverDashboard;
