import { Badge } from "@/components/ui/badge";
import { MapPin, Award, Phone } from "lucide-react";
import type { Driver } from "@/lib/mock-data";

interface DriverCardProps {
  driver: Driver;
  onClick?: () => void;
}

const DriverCard = ({ driver, onClick }: DriverCardProps) => (
  <div
    className="glass rounded-lg p-6 hover:border-primary/30 transition-all duration-300 cursor-pointer group animate-fade-in"
    onClick={onClick}
  >
    <div className="flex items-center gap-4 mb-4">
      <div className="h-14 w-14 rounded-full gradient-primary flex items-center justify-center text-lg font-bold text-foreground glow-primary">
        {driver.avatar}
      </div>
      <div className="flex-1">
        <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
          {driver.name}
        </h3>
        <p className="text-sm text-muted-foreground flex items-center gap-1">
          <MapPin className="h-3.5 w-3.5" />{driver.location}
        </p>
      </div>
      <Badge variant={driver.available ? "success" : "secondary"}>
        {driver.available ? "Available" : "Unavailable"}
      </Badge>
    </div>

    <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
      <span className="flex items-center gap-1"><Award className="h-3.5 w-3.5" />{driver.experience} yrs exp</span>
      <span className="flex items-center gap-1">{driver.licenseType}</span>
      <span className="flex items-center gap-1"><Phone className="h-3.5 w-3.5" />{driver.phone}</span>
    </div>
  </div>
);

export default DriverCard;
