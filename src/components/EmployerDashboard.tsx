import { mockJobs, mockDrivers, mockApplications } from "@/lib/mock-data";
import DriverCard from "@/components/DriverCard";
import StatCard from "@/components/StatCard";
import { Badge } from "@/components/ui/badge";
import { Briefcase, Users, CheckCircle, Clock, MapPin, DollarSign } from "lucide-react";

const EmployerDashboard = () => {
  const myJobs = mockJobs.filter((j) => j.employerId === "e1");

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8 animate-fade-in">
        <h1 className="text-3xl font-bold text-foreground">Employer Dashboard</h1>
        <p className="text-muted-foreground mt-1">Manage your job posts and find drivers</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <StatCard label="Active Jobs" value={myJobs.length} icon={<Briefcase className="h-5 w-5" />} />
        <StatCard label="Total Applicants" value={17} icon={<Users className="h-5 w-5" />} trend="+5 this week" />
        <StatCard label="Hired" value={3} icon={<CheckCircle className="h-5 w-5" />} />
        <StatCard label="Pending Review" value={8} icon={<Clock className="h-5 w-5" />} />
      </div>

      {/* My Jobs */}
      <div className="mb-8">
        <h2 className="text-xl font-semibold text-foreground mb-4">Your Job Posts</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {myJobs.map((job) => (
            <div key={job.id} className="glass rounded-lg p-5 animate-fade-in">
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-semibold text-foreground">{job.title}</h3>
                <Badge variant="info">{job.applicants} applicants</Badge>
              </div>
              <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
                <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5" />{job.location}</span>
                <span className="flex items-center gap-1"><DollarSign className="h-3.5 w-3.5" />{job.pay}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Available Drivers */}
      <div>
        <h2 className="text-xl font-semibold text-foreground mb-4">Available Drivers</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {mockDrivers.filter((d) => d.available).slice(0, 4).map((driver) => (
            <DriverCard key={driver.id} driver={driver} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default EmployerDashboard;
