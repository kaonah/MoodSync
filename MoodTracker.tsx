import React, { useState, useEffect } from "react";
import {
  Container,
  TextField,
  Button,
  Typography,
  Stack,
  Card
} from "@mui/material";
import { collection, addDoc, getDocs } from "firebase/firestore";
import { getFirestore } from "firebase/firestore";
import app from "./firebaseConfig";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer
} from "recharts";

const db = getFirestore(app);

interface MoodEntry {
  id: string;
  mood?: string;
  date?: string;
}

const MoodTracker: React.FC = () => {
  const [mood, setMood] = useState("");
  const [moods, setMoods] = useState<MoodEntry[]>([]);

  const handleAddMood = async () => {
    if (!mood.trim()) return;

    const newMood = {
      mood,
      date: new Date().toLocaleString()
    };

    try {
      await addDoc(collection(db, "moods"), newMood);
      setMoods((prev) => [...prev, { id: Date.now().toString(), ...newMood }]);
      setMood("");
    } catch (err) {
      console.error("Error adding mood:", err);
    }
  };

  useEffect(() => {
    const fetchMoods = async () => {
      try {
        const snapshot = await getDocs(collection(db, "moods"));
        const data = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data()
        })) as MoodEntry[];
        setMoods(data);
      } catch (err) {
        console.error("Error fetching moods:", err);
      }
    };

    fetchMoods();
  }, []);

  const chartData = moods.map((m, i) => ({
    name: m.date ? m.date.split(",")[0] : "unknown",
    mood: i + 1
  }));

  return (
    <Container
      maxWidth="sm"
      sx={{
        textAlign: "center",
        mt: 6,
        p: 4,
        borderRadius: 5,
        background: "linear-gradient(135deg, #ffffff, #f8faff)",
        boxShadow: "0 10px 25px rgba(0,0,0,0.1)"
      }}
    >
      <Typography
        variant="h4"
        sx={{ fontWeight: "bold", mb: 2, color: "#333" }}
      >
        MoodSync 🌙
      </Typography>

      <Stack spacing={2}>
        <TextField
          label="How are you feeling today?"
          variant="outlined"
          value={mood}
          onChange={(e) => setMood(e.target.value)}
          fullWidth
          sx={{ backgroundColor: "#fff", borderRadius: 2 }}
        />

        <Button
          variant="contained"
          onClick={handleAddMood}
          sx={{
            background: "linear-gradient(90deg, #6a11cb 0%, #2575fc 100%)",
            fontWeight: "bold",
            borderRadius: 2,
            textTransform: "none",
            py: 1.2,
            "&:hover": {
              background: "linear-gradient(90deg, #5c0eb4 0%, #206be5 100%)"
            }
          }}
        >
          Add Mood
        </Button>

        {moods.map((m) => {
          const moodText = m.mood ? m.mood.toLowerCase() : "";
          let bgColor = "#dee2e6";

          if (moodText.includes("happy")) bgColor = "#ffec99";
          else if (moodText.includes("calm")) bgColor = "#a3daff";
          else if (moodText.includes("angry")) bgColor = "#ff6b6b";
          else if (moodText.includes("tired")) bgColor = "#ced4da";

          return (
            <Card
              key={m.id}
              sx={{
                background: bgColor,
                p: 2,
                borderRadius: 3,
                textAlign: "left",
                boxShadow: "0 3px 10px rgba(0,0,0,0.1)"
              }}
            >
              <Typography sx={{ fontWeight: 500 }}>
                {m.mood || "Unknown mood"}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {m.date || "Unknown date"}
              </Typography>
            </Card>
          );
        })}

        <Typography variant="h6" sx={{ mt: 4, fontWeight: 600, color: "#333" }}>
          Weekly Mood Trend 📈
        </Typography>

        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={chartData}>
            <defs>
              <linearGradient id="moodGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#6a11cb" stopOpacity={0.9} />
                <stop offset="95%" stopColor="#2575fc" stopOpacity={0.3} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
            <XAxis dataKey="name" stroke="#888" />
            <YAxis hide />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="mood"
              stroke="url(#moodGradient)"
              strokeWidth={3}
              dot={{
                r: 7,
                fill: "#6a11cb",
                stroke: "#fff",
                strokeWidth: 2,
                filter: "drop-shadow(0 0 4px rgba(106,17,203,0.6))"
              }}
              activeDot={{
                r: 9,
                fill: "#2575fc",
                stroke: "#fff",
                strokeWidth: 2
              }}
              isAnimationActive
            />
          </LineChart>
        </ResponsiveContainer>
      </Stack>
    </Container>
  );
};

export default MoodTracker;
