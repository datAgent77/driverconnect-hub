import { useState } from "react";
import { mockJobs } from "@/lib/mock-data";
import JobCard from "@/components/JobCard";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, MapPin, Filter } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const JobsPage = () => {
  const [search, setSearch] = useState("");
  const [locationFilter, setLocationFilter] = useState("");
  const [shiftFilter, setShiftFilter] = useState<string>("all");
  const { toast } = useToast();

  const filtered = mockJobs.filter((job) => {
    const matchSearch = job.title.toLowerCase().includes(search.toLowerCase()) || job.companyName.toLowerCase().includes(search.toLowerCase());
    const matchLocation = !locationFilter || job.location.toLowerCase().includes(locationFilter.toLowerCase());
    const matchShift = shiftFilter === "all" || job.shift === shiftFilter;
    return matchSearch && matchLocation && matchShift;
  });

  const handleApply = (jobTitle: string) => {
    toast({ title: "Application Submitted!", description: `You applied to "${jobTitle}". Good luck!` });
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8 animate-fade-in">
        <h1 className="text-3xl font-bold text-foreground mb-2">Job Listings</h1>
        <p className="text-muted-foreground">Find your next driving opportunity</p>
      </div>

      {/* Filters */}
      <div className="glass rounded-xl p-4 mb-8 animate-fade-in">
        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search jobs or companies..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10 bg-background/50" />
          </div>
          <div className="relative flex-1">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Location..." value={locationFilter} onChange={(e) => setLocationFilter(e.target.value)} className="pl-10 bg-background/50" />
          </div>
          <div className="flex gap-2">
            {["all", "day", "night", "flexible"].map((s) => (
              <Button key={s} size="sm" variant={shiftFilter === s ? "default" : "outline"} onClick={() => setShiftFilter(s)}
                className={shiftFilter === s ? "gradient-primary border-0 text-foreground" : ""}>
                {s === "all" ? "All" : s.charAt(0).toUpperCase() + s.slice(1)}
              </Button>
            ))}
          </div>
        </div>
      </div>

      <p className="text-sm text-muted-foreground mb-4">{filtered.length} jobs found</p>

      <div className="grid md:grid-cols-2 gap-4">
        {filtered.map((job) => (
          <JobCard key={job.id} job={job} onApply={() => handleApply(job.title)} />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16">
          <Filter className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <p className="text-lg text-muted-foreground">No jobs match your filters</p>
        </div>
      )}
    </div>
  );
};

export default JobsPage;
