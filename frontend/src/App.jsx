import React, { useState, useEffect } from "react";
import ActivityForm from "./components/ActivityForm";
import TodayAct from "./components/TodayAct";
import PetChatHistory from "./components/PetChatHistory";
function App() {
  const [activities, setActivities] = useState([]);
  const [chatHistory, setChatHistory] = useState([]);
  useEffect(() => {
    const now = new Date();
    if (now.getHours() >= 18) {
      const today = now.toISOString().slice(0, 10);
      const walkedToday = activities.some(
        (a) => a.activityType === "walk" && a.dateTime.startsWith(today)
      );
      if (!walkedToday) {
        alert("Your pet still needs exercise today!");
      }
    }
  }, [activities]);

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center pt-10 space-y-6">
      <ActivityForm activities={activities} setActivities={setActivities} />
      <TodayAct activities={activities} />
      <PetChatHistory
        chatHistory={chatHistory}
        setChatHistory={setChatHistory}
        activities={activities}
      />
    </div>
  );
}

export default App;
