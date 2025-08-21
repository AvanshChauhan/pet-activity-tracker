import express from "express";
import cors from "cors";
import bodyParser from "body-parser";

const app = express();
const PORT = 4000;
app.use(cors());
app.use(bodyParser.json());
let activities = [];
app.post("/activities", (req, res) => {
  const { petName, activityType, duration, dateTime } = req.body;

  if (!petName || !activityType || !duration || !dateTime) {
    return res
      .status(400)
      .json({ success: false, message: "All fields required" });
  }

  const newActivity = { petName, activityType, duration, dateTime };
  activities.push(newActivity);
  res.json({
    success: true,
    message: "Activity logged successfully!",
    activity: newActivity,
  });
});
app.get("/activities", (req, res) => {
  res.json({ success: true, activities });
});
app.get("/summary", (req, res) => {
  const today = new Date().toISOString().slice(0, 10);
  const todayActivities = activities.filter((a) =>
    a.dateTime.startsWith(today)
  );

  const totalWalk = todayActivities
    .filter((a) => a.activityType === "walk")
    .reduce((sum, a) => sum + Number(a.duration), 0);

  const totalMeals = todayActivities.filter(
    (a) => a.activityType === "meal"
  ).length;
  const totalMeds = todayActivities.filter(
    (a) => a.activityType === "medication"
  ).length;

  res.json({
    success: true,
    summary: { totalWalk, totalMeals, totalMeds, walkGoal: 60 },
  });
});
app.delete("/activities", (req, res) => {
  activities = [];
  res.json({ success: true, message: "All activities cleared" });
});

app.listen(PORT, () =>
  console.log(`Server running on http://localhost:${PORT}`)
);
