import { useState } from "react";
import { useNavigate } from "react-router-dom";
import FoodInput from "../components/FoodInput";
import PredictionResult from "../components/PredictionResult";
import { logout } from "../services/api";

export default function Home() {
  const [results, setResults] = useState([]);
  const navigate = useNavigate();

  const handleNewResult = (data) => {
    setResults((prev) => [data, ...prev]);
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-white to-green-100">
      
      {/* Header */}
      <div className="w-full bg-white shadow-md sticky top-0 z-10">
        <div className="max-w-5xl mx-auto flex justify-between items-center px-6 py-4">
          <h1 className="text-2xl md:text-3xl font-bold text-blue-600">
            🍏 Diabetic Food Advisor
          </h1>

          <button
            onClick={handleLogout}
            className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 shadow transition duration-300"
          >
            Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex flex-col items-center px-4 py-8">
        
        {/* Input Card */}
        <div className="w-full max-w-xl bg-white rounded-2xl shadow-lg p-6 mb-8 hover:shadow-xl transition">
          <h2 className="text-xl font-semibold mb-4 text-gray-700">
            Enter Food Details
          </h2>
          <FoodInput onResult={handleNewResult} />
        </div>

        {/* Results Section */}
        <div className="w-full max-w-xl">
          <h2 className="text-xl font-semibold text-gray-700 mb-4">
            Prediction History
          </h2>

          {results.length === 0 ? (
            <div className="text-center text-gray-500 bg-white p-6 rounded-xl shadow">
              No predictions yet. Try adding food data 🍽️
            </div>
          ) : (
            <div className="space-y-4">
              {results.map((item, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl shadow-md p-4 hover:shadow-lg transition"
                >
                  <PredictionResult data={item} />
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}