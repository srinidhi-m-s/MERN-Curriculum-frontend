import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/context/useAuth";

export const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = () => {
    login({
      id: "1",
      name: "Admin User",
      email: "admin@test.com",
      role: "admin",
    });

    navigate("/dashboard");
  };

  return (
    <div className="h-screen flex items-center justify-center">
      <div className="w-full max-w-sm border p-6 rounded space-y-4">
        <h1 className="text-xl font-bold text-center">Login</h1>

        <Input placeholder="Email" />
        <Input placeholder="Password" type="password" />

        <Button className="w-full" onClick={handleLogin}>
          Login
        </Button>
      </div>
    </div>
  );
};
