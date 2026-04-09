import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Driver } from "@/lib/mock-data";

interface DriverCardProps {
  driver: Driver;
  onClick?: () => void;
  onHire?: () => void;
}

const DriverCard = ({ driver, onClick, onHire }: DriverCardProps) => (
  <div className="bg-gradient-to-br from-card to-secondary rounded-2xl p-5 shadow-lg hover:shadow-accent/20 transition-all duration-300 hover:-translate-y-1 border border-border w-full max-w-md">
    {/* Top Section */}
    <div className="flex items-center gap-4">
      {driver.avatarUrl ? (
        <img
          src={driver.avatarUrl}
          alt={driver.name}
          className="w-14 h-14 rounded-full border-2 border-accent object-cover"
        />
      ) : (
        <div className="w-14 h-14 rounded-full border-2 border-accent bg-accent/20 flex items-center justify-center text-lg font-bold text-foreground">
          {driver.avatar}
        </div>
      )}
      <div className="flex-1">
        <h3 className="text-foreground text-lg font-semibold">{driver.name}</h3>
        <p className="text-sm text-muted-foreground">{driver.location}</p>
      </div>
      <Badge variant={driver.available ? "success" : "secondary"}>
        {driver.available ? "Available" : "Unavailable"}
      </Badge>
    </div>

    {/* Divider */}
    <div className="border-t border-border my-4" />

    {/* Info Section */}
    <div className="grid grid-cols-2 gap-4 text-sm">
      <div>
        <p className="text-muted-foreground">Experience</p>
        <p className="text-foreground font-medium">{driver.experience}+ years</p>
      </div>
      <div>
        <p className="text-muted-foreground">License</p>
        <p className="text-foreground font-medium">{driver.licenseType}</p>
      </div>
      <div>
        <p className="text-muted-foreground">Type</p>
        <p className="text-foreground font-medium">{driver.type ?? "General"}</p>
      </div>
      <div>
        <p className="text-muted-foreground">Rating</p>
        <p className="text-warning font-medium">⭐ {driver.rating ?? "N/A"}</p>
      </div>
    </div>

    {/* Skills */}
    {driver.skills && driver.skills.length > 0 && (
      <div className="mt-4 flex flex-wrap gap-2">
        {driver.skills.map((skill) => (
          <span
            key={skill}
            className="bg-secondary text-secondary-foreground text-xs px-2 py-1 rounded"
          >
            {skill}
          </span>
        ))}
      </div>
    )}

    {/* Actions */}
    <div className="flex gap-3 mt-5">
      <Button
        className="flex-1"
        variant="default"
        onClick={onHire}
      >
        Hire
      </Button>
      <Button
        className="flex-1"
        variant="outline"
        onClick={onClick}
      >
        View Profile
      </Button>
    </div>
  </div>
);

export default DriverCard;
