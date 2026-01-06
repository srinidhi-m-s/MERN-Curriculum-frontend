import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import { AuthProvider } from "./context/AuthProvider";
import { ProtectedRoute } from "./routes/ProtectedRoutes";
import { AppLayout } from "./components/layout/AppLayout";

import { RegisterPage } from "./pages/RegisterPage";
import { StudentPage } from "./pages/StudentPage";
import { StudentAddPage } from "./pages/StudentAddPage";
import { StudentEditPage } from "./pages/StudentEditPage";
import { LoginPage } from "./pages/LoginPage";
import { DashBoardPage } from "./pages/DashBoardPage";

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            {/* Public routes */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            {/* Protected routes */}
            <Route
              element={
                <ProtectedRoute>
                  <AppLayout />
                </ProtectedRoute>
              }
            >
              <Route path="/" element={<Navigate to="/dashboard" />} />
              <Route path="/dashboard" element={<DashBoardPage />} />
              <Route path="/students" element={<StudentPage />} />
              <Route path="/students/add" element={<StudentAddPage />} />
              <Route path="/students/:id/edit" element={<StudentEditPage />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
