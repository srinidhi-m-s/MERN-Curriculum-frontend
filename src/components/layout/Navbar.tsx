import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/context/useAuth";

export const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <header className="bg-background border-b">
      <div className="container mx-auto flex p-4 h-16 items-center justify-between">
        {/* Logo */}
        <Link to="/dashboard" className="text-2xl font-bold text-black p-4">
          Student Management System
        </Link>

        {/* Navigation */}
        <nav className="flex items-center gap-6 ">
          <Link to="/students" className="text-sm font-medium  text-black p-4">
            Students
          </Link>

          {/* User Info */}
          <div className="flex items-center gap-4">
            <Badge variant="secondary">{user?.role}</Badge>
            <Button size="sm" variant="outline" onClick={logout}>
              Logout
            </Button>
          </div>
        </nav>
      </div>
    </header>
  );
};
