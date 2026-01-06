import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FaUserGraduate, FaChalkboardTeacher, FaBook } from "react-icons/fa";
import { Link } from "react-router-dom";

export const DashBoardPage = () => {
  return (
    <div className="max-w-6xl mx-auto p-6">
      
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Welcome to the Dashboard</h1>
        <p className="text-gray-600">
          Quickly view statistics and manage your school.
        </p>
      </div>

      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link to="/students" className="block">
          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardHeader className="flex flex-row items-center gap-4">
              <FaUserGraduate className="text-blue-500 text-3xl" />
              <CardTitle>Students</CardTitle>
            </CardHeader>
            <CardContent>
              <span className="text-4xl font-bold">120</span>
              <p className="text-gray-500">Total enrolled</p>
            </CardContent>
          </Card>
        </Link>
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center gap-4">
            <FaChalkboardTeacher className="text-green-500 text-3xl" />
            <CardTitle>Teachers</CardTitle>
          </CardHeader>
          <CardContent>
            <span className="text-4xl font-bold">15</span>
            <p className="text-gray-500">Active staff</p>
          </CardContent>
        </Card>
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center gap-4">
            <FaBook className="text-purple-500 text-3xl" />
            <CardTitle>Courses</CardTitle>
          </CardHeader>
          <CardContent>
            <span className="text-4xl font-bold">8</span>
            <p className="text-gray-500">Available</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
