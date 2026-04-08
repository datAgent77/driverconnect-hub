import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth, UserRole } from "@/contexts/AuthContext";
import { Truck, Mail, Lock, User, Loader2, Building2 } from "lucide-react";

const SignupPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [role, setRole] = useState<UserRole>("driver");
  const { signup, isLoading } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    signup(email, password, name, role);
    setTimeout(() => navigate("/dashboard"), 900);
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-md space-y-8 animate-fade-in">
        <div className="text-center">
          <div className="h-14 w-14 rounded-xl gradient-primary flex items-center justify-center mx-auto mb-4 glow-primary">
            <Truck className="h-7 w-7 text-foreground" />
          </div>
          <h1 className="text-2xl font-bold text-foreground">Create your account</h1>
          <p className="text-muted-foreground mt-1">Join DriverConnect today</p>
        </div>

        <form onSubmit={handleSubmit} className="glass rounded-xl p-8 space-y-5">
          {/* Role selector */}
          <div className="space-y-2">
            <Label>I am a</Label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setRole("driver")}
                className={`flex flex-col items-center gap-2 p-4 rounded-lg border transition-all ${
                  role === "driver"
                    ? "border-primary bg-primary/10 glow-primary"
                    : "border-border bg-background/50 hover:border-muted-foreground/30"
                }`}
              >
                <Truck className={`h-6 w-6 ${role === "driver" ? "text-primary" : "text-muted-foreground"}`} />
                <span className={`text-sm font-medium ${role === "driver" ? "text-primary" : "text-muted-foreground"}`}>Driver</span>
              </button>
              <button
                type="button"
                onClick={() => setRole("employer")}
                className={`flex flex-col items-center gap-2 p-4 rounded-lg border transition-all ${
                  role === "employer"
                    ? "border-primary bg-primary/10 glow-primary"
                    : "border-border bg-background/50 hover:border-muted-foreground/30"
                }`}
              >
                <Building2 className={`h-6 w-6 ${role === "employer" ? "text-primary" : "text-muted-foreground"}`} />
                <span className={`text-sm font-medium ${role === "employer" ? "text-primary" : "text-muted-foreground"}`}>Employer</span>
              </button>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="name">{role === "employer" ? "Company Name" : "Full Name"}</Label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input id="name" placeholder={role === "employer" ? "Your Company" : "John Doe"} value={name} onChange={(e) => setName(e.target.value)} className="pl-10 bg-background/50" required />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input id="email" type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} className="pl-10 bg-background/50" required />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input id="password" type="password" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} className="pl-10 bg-background/50" required />
            </div>
          </div>

          <Button type="submit" className="w-full gradient-primary border-0 text-foreground font-semibold glow-primary" disabled={isLoading}>
            {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Create Account"}
          </Button>
        </form>

        <p className="text-center text-sm text-muted-foreground">
          Already have an account?{" "}
          <Link to="/login" className="text-primary hover:underline font-medium">Sign in</Link>
        </p>
      </div>
    </div>
  );
};

export default SignupPage;
