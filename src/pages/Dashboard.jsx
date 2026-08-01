import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const [user, setUser] = useState("");

  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  useEffect(() => {
    const savedUser = JSON.parse(localStorage.getItem("user"));

    if (savedUser) {
      setUser(savedUser);
    }
  }, []);

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="flex justify-between items-center px-10 py-5 bg-white shadow-sm">
        <h1 className="text-2xl font-bold text-blue-600">
          Prep<span className="text-indigo-500">AI</span>
        </h1>
        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-5 py-2 rounded-lg hover:bg-red-800"
        >
          Logout
        </button>
      </nav>

      <div className="px-10 py-10">
        <h1 className="text-4xl font-bold">
          Welcome back, <span className="text-blue-600">{user?.name}</span> 👋
        </h1>

        <p className="text-gray-600 text-lg mt-3">
          Ready to ace your next interview today?
        </p>
        <div className="grid grid-cols-2 gap-6 px-10 mt-10">
          <div
            onClick={() => navigate("/interview")}
            className="bg-white rounded-2xl p-6 shadow hover:shadow-lg transition cursor-pointer"
          >
            <h2 className="text-2xl font-bold">🤖 AI Interview</h2>

            <p className="text-gray-500 mt-3">
              Start a mock interview with AI.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
