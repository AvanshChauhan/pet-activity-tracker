import React, { useState } from "react";
import axios from "axios";

const ActivityForm = ({ activities, setActivities }) => {
  const [petName, setPetName] = useState("");
  const [activityType, setActivityType] = useState("walk");
  const [duration, setDuration] = useState("");
  const [dateTime, setDateTime] = useState(new Date().toISOString().slice(0, 16));
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");

  const errorChecker = () => {
    const storeError = {};
    if (!petName.trim()) storeError.petName = "Pet name is required";
    if (!duration || duration <= 0)
      storeError.duration = "Duration/Quantity must be greater than 0";
    return storeError;
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    const storeError = errorChecker();
    if (Object.keys(storeError).length > 0) {
      setErrors(storeError);
      return;
    }
    setErrors({});

    try {
      const response = await axios.post("http://localhost:4000/activities", {
        petName,
        activityType,
        duration,
        dateTime,
      });

      if (response.data.success) {
        setActivities([...activities, response.data.activity]); // Update local state for UI
        setMessage("Activity logged successfully!");
        setPetName("");
        setActivityType("walk");
        setDuration("");
        setDateTime(new Date().toISOString().slice(0, 16));
      }
    } catch (error) {
      console.error("Error logging activity:", error);
      setMessage("Failed to log activity. Try again.");
    }
  };

  return (
    <div className="max-w-sm mx-auto bg-white p-6 rounded-2xl shadow-md mb-6">
      <h2 className="text-xl font-semibold mb-4 text-center text-gray-700">
        Log Pet Activity
      </h2>
      <form onSubmit={submitHandler} className="space-y-4">
        <input
          type="text"
          placeholder="Enter your pet's name"
          value={petName}
          onChange={(e) => setPetName(e.target.value)}
          className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400"
        />
        {errors.petName && <p className="text-red-500 text-sm">{errors.petName}</p>}

        <select
          value={activityType}
          onChange={(e) => setActivityType(e.target.value)}
          className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400"
        >
          <option value="walk">Walk</option>
          <option value="meal">Meal</option>
          <option value="medication">Medication</option>
        </select>

        <input
          type="number"
          placeholder="Duration/Quantity"
          value={duration}
          onChange={(e) => setDuration(e.target.value)}
          className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400"
        />
        {errors.duration && <p className="text-red-500 text-sm">{errors.duration}</p>}

        <input
          type="datetime-local"
          value={dateTime}
          onChange={(e) => setDateTime(e.target.value)}
          className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400"
        />

        <button
          type="submit"
          className="w-full bg-pink-500 text-white py-2 rounded-lg hover:bg-pink-600 transition-all"
        >
          Save Activity
        </button>
      </form>
      {message && <p className="mt-4 text-center text-gray-700 font-medium">{message}</p>}
    </div>
  );
};

export default ActivityForm;
