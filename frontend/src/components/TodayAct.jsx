import React, { useEffect, useState } from "react";
import axios from "axios";

const TodayAct = () => {
  const [summary, setSummary] = useState({
    totalWalk: 0,
    totalMeals: 0,
    totalMeds: 0,
    walkGoal: 60,
  });

  useEffect(() => {
    const fetchSummary = async () => {
      try {
        const response = await axios.get("http://localhost:4000/summary");
        if (response.data.success) {
          setSummary(response.data.summary);
        }
      } catch (error) {
        console.error("Error fetching summary:", error);
      }
    };

    fetchSummary();
    const interval = setInterval(fetchSummary, 10000);
    return () => clearInterval(interval);
  }, []);

  const { totalWalk, totalMeals, totalMeds, walkGoal } = summary;
  const circumference = 2 * Math.PI * 45;
  const walkProgress = Math.min(totalWalk / walkGoal, 1);

  return (
    <div className="max-w-sm mx-auto bg-white p-6 rounded-2xl shadow-md mt-6">
      <h2 className="text-xl font-semibold mb-4 text-center text-gray-700">
        Today's Summary
      </h2>
      <div className="flex justify-around items-center space-x-4">
        <svg className="w-24 h-24">
          <circle
            cx="50%"
            cy="50%"
            r="45"
            stroke="#e5e7eb"
            strokeWidth="10"
            fill="none"
          />
          <circle
            cx="50%"
            cy="50%"
            r="45"
            stroke="#f472b6"
            strokeWidth="10"
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={circumference * (1 - walkProgress)}
            strokeLinecap="round"
            transform="rotate(-90 50 50)"
          />
          <text
            x="50%"
            y="50%"
            textAnchor="middle"
            dominantBaseline="middle"
            className="text-gray-700 font-semibold text-sm"
          >
            {totalWalk} min
          </text>
        </svg>

        <div className="flex flex-col justify-center space-y-2">
          <div className="flex items-center space-x-2">
            <span>Meals:</span>
            <div className="w-20 bg-gray-200 h-2 rounded-full">
              <div
                className="bg-green-400 h-2 rounded-full"
                style={{ width: `${Math.min(totalMeals * 20, 100)}%` }}
              />
            </div>
            <span>{totalMeals}</span>
          </div>

          <div className="flex items-center space-x-2">
            <span>Meds:</span>
            <div className="w-20 bg-gray-200 h-2 rounded-full">
              <div
                className="bg-blue-400 h-2 rounded-full"
                style={{ width: `${Math.min(totalMeds * 20, 100)}%` }}
              />
            </div>
            <span>{totalMeds}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TodayAct;
