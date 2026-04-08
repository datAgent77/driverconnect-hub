import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Home } from "lucide-react";

const NotFound = () => (
  <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center">
    <div className="text-center animate-fade-in">
      <h1 className="text-6xl font-bold text-gradient mb-4">404</h1>
      <p className="text-xl text-muted-foreground mb-6">Page not found</p>
      <Link to="/">
        <Button className="gradient-primary border-0 text-foreground font-semibold glow-primary gap-2">
          <Home className="h-4 w-4" /> Back to Home
        </Button>
      </Link>
    </div>
  </div>
);

export default NotFound;
