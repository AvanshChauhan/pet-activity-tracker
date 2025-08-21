import React, { useState } from "react";
import axios from "axios";

const PetChatHistory = ({ chatHistory, setChatHistory }) => {
  const [input, setInput] = useState("");

  const handleSend = async (e) => {
    if (e.key === "Enter" && input.trim()) {
      const userMsg = { role: "user", content: input };

      try {
        // Fetch today's summary from backend
        const response = await axios.get("http://localhost:4000/summary");
        const { totalWalk, totalMeals, totalMeds } = response.data.summary;

        // Create AI response dynamically
        const aiResponse = {
          role: "assistant",
          content: `Today: ${totalWalk} mins walk, ${totalMeals} meals, ${totalMeds} meds. Keep it up!`,
        };

        setChatHistory([...chatHistory, userMsg, aiResponse]);
        setInput("");
      } catch (error) {
        console.error("Error fetching summary:", error);
        const aiResponse = {
          role: "assistant",
          content: "Sorry, I couldn't fetch today's stats. Please try again later.",
        };
        setChatHistory([...chatHistory, userMsg, aiResponse]);
        setInput("");
      }
    }
  };

  return (
    <div>
      <div className="max-w-sm mx-auto bg-white p-6 rounded-2xl shadow-md mt-6">
        <h2 className="text-xl font-semibold mb-4 text-center text-gray-700">
          Pet Chat
        </h2>
        <div className="h-40 overflow-y-auto border p-2 rounded-md mb-2">
          {chatHistory.map((msg, idx) => (
            <div
              key={idx}
              className={msg.role === "user" ? "text-right" : "text-left"}
            >
              <span
                className={
                  msg.role === "user" ? "text-pink-500" : "text-blue-500"
                }
              >
                {msg.content}
              </span>
            </div>
          ))}
        </div>
        <input
          type="text"
          placeholder="Ask about Rex..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleSend}
          className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400"
        />
      </div>
    </div>
  );
};

export default PetChatHistory;
