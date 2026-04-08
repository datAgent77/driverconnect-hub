import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { Truck, Shield, Zap, Users, ArrowRight, MapPin, Briefcase } from "lucide-react";

const LandingPage = () => {
  const { user } = useAuth();

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
        <div className="container mx-auto px-4 py-20 md:py-32 relative">
          <div className="max-w-3xl mx-auto text-center space-y-6 animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-4">
              <Zap className="h-3.5 w-3.5" />
              The #1 Driver Marketplace
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold leading-tight">
              Connect with{" "}
              <span className="text-gradient">Top Drivers</span>
              <br />
              & Employers
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              DriverConnect bridges the gap between skilled drivers and companies looking to hire.
              Find your next opportunity or your next driver — fast.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center pt-4">
              <Link to={user ? "/dashboard" : "/signup"}>
                <Button size="lg" className="gradient-primary border-0 text-foreground font-semibold glow-primary gap-2 text-base px-8">
                  Get Started <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link to="/jobs">
                <Button size="lg" variant="outline" className="gap-2 text-base px-8">
                  Browse Jobs
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-border/50 bg-card/30">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: "10K+", label: "Active Drivers" },
              { value: "2.5K+", label: "Companies" },
              { value: "15K+", label: "Jobs Posted" },
              { value: "98%", label: "Match Rate" },
            ].map((stat) => (
              <div key={stat.label} className="text-center animate-fade-in">
                <p className="text-3xl md:text-4xl font-bold text-gradient">{stat.value}</p>
                <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">Why DriverConnect?</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">Everything you need to connect drivers with employers, all in one platform.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { icon: Users, title: "Smart Matching", desc: "Our algorithm connects drivers with the right employers based on experience, location, and preferences." },
            { icon: Shield, title: "Verified Profiles", desc: "Every driver and company is verified to ensure trust and safety across the platform." },
            { icon: MapPin, title: "Location-Based", desc: "Find drivers and jobs near you with our map-based search and location filters." },
          ].map((f) => (
            <div key={f.title} className="glass rounded-xl p-8 hover:border-primary/30 transition-all duration-300 group animate-fade-in">
              <div className="h-12 w-12 rounded-xl gradient-primary flex items-center justify-center mb-5 glow-primary group-hover:scale-110 transition-transform">
                <f.icon className="h-6 w-6 text-foreground" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">{f.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-4 pb-20">
        <div className="glass rounded-2xl p-10 md:p-16 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-accent/5" />
          <div className="relative">
            <Briefcase className="h-12 w-12 text-primary mx-auto mb-4" />
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">Ready to get started?</h2>
            <p className="text-muted-foreground mb-6 max-w-lg mx-auto">Join thousands of drivers and employers already using DriverConnect.</p>
            <Link to="/signup">
              <Button size="lg" className="gradient-primary border-0 text-foreground font-semibold glow-primary gap-2 text-base px-8">
                Create Free Account <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/50 py-8">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg gradient-primary flex items-center justify-center">
              <Truck className="h-4 w-4 text-foreground" />
            </div>
            <span className="font-semibold text-foreground">DriverConnect</span>
          </div>
          <p className="text-sm text-muted-foreground">© 2026 DriverConnect. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
