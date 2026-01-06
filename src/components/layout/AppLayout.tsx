import { Outlet } from "react-router-dom";
import { Navbar } from "./Navbar";

export const AppLayout = () => {
  return (
    <div className="min-h-screen bg-muted/40">
      <Navbar />
      <main className="container mx-auto py-8">
        <Outlet />
      </main>
    </div>
  );
};
