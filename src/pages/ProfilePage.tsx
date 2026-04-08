import { useAuth } from "@/contexts/AuthContext";
import { Navigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { useState } from "react";
import { MapPin, Phone, Mail, Award, Clock, Save, Upload } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const ProfilePage = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [available, setAvailable] = useState(true);

  if (!user) return <Navigate to="/login" replace />;

  const handleSave = () => {
    toast({ title: "Profile Updated", description: "Your profile has been saved successfully." });
  };

  if (user.role === "driver") {
    return (
      <div className="container mx-auto px-4 py-8 max-w-2xl">
        <h1 className="text-3xl font-bold text-foreground mb-8 animate-fade-in">Driver Profile</h1>
        <div className="space-y-6">
          {/* Avatar & availability */}
          <div className="glass rounded-xl p-6 flex items-center justify-between animate-fade-in">
            <div className="flex items-center gap-4">
              <div className="h-16 w-16 rounded-full gradient-primary flex items-center justify-center text-2xl font-bold text-foreground glow-primary">
                {user.name.charAt(0)}
              </div>
              <div>
                <h2 className="text-xl font-semibold text-foreground">{user.name}</h2>
                <p className="text-sm text-muted-foreground">{user.email}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Badge variant={available ? "success" : "secondary"}>
                {available ? "Available" : "Unavailable"}
              </Badge>
              <Switch checked={available} onCheckedChange={setAvailable} />
            </div>
          </div>

          {/* Profile form */}
          <div className="glass rounded-xl p-6 space-y-5 animate-fade-in">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Full Name</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input defaultValue={user.name} className="pl-10 bg-background/50" />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Phone</Label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input defaultValue="+1 555-0101" className="pl-10 bg-background/50" />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Location</Label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input defaultValue="Los Angeles, CA" className="pl-10 bg-background/50" />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Experience (years)</Label>
                <div className="relative">
                  <Clock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input type="number" defaultValue="8" className="pl-10 bg-background/50" />
                </div>
              </div>
              <div className="space-y-2">
                <Label>License Type</Label>
                <div className="relative">
                  <Award className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input defaultValue="CDL-A" className="pl-10 bg-background/50" />
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <Label>Upload CV</Label>
              <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary/30 transition-colors cursor-pointer">
                <Upload className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                <p className="text-sm text-muted-foreground">Click or drag to upload your CV</p>
                <p className="text-xs text-muted-foreground mt-1">PDF, DOC up to 10MB</p>
              </div>
            </div>

            <Button onClick={handleSave} className="gradient-primary border-0 text-foreground font-semibold glow-primary gap-2">
              <Save className="h-4 w-4" /> Save Profile
            </Button>
          </div>
        </div>
      </div>
    );
  }

  // Employer profile
  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      <h1 className="text-3xl font-bold text-foreground mb-8 animate-fade-in">Company Profile</h1>
      <div className="space-y-6">
        <div className="glass rounded-xl p-6 flex items-center gap-4 animate-fade-in">
          <div className="h-16 w-16 rounded-full gradient-accent flex items-center justify-center text-2xl font-bold text-accent-foreground glow-accent">
            {user.name.charAt(0)}
          </div>
          <div>
            <h2 className="text-xl font-semibold text-foreground">{user.name}</h2>
            <p className="text-sm text-muted-foreground">{user.email}</p>
          </div>
        </div>

        <div className="glass rounded-xl p-6 space-y-5 animate-fade-in">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Company Name</Label>
              <Input defaultValue={user.name} className="bg-background/50" />
            </div>
            <div className="space-y-2">
              <Label>Location</Label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input defaultValue="Los Angeles, CA" className="pl-10 bg-background/50" />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Contact Email</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input defaultValue={user.email} className="pl-10 bg-background/50" />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Phone</Label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input defaultValue="+1 555-9999" className="pl-10 bg-background/50" />
              </div>
            </div>
          </div>
          <Button onClick={handleSave} className="gradient-primary border-0 text-foreground font-semibold glow-primary gap-2">
            <Save className="h-4 w-4" /> Save Profile
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
