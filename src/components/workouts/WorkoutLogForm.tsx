"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Plus, Clock, Flame, FileText } from "lucide-react";
import { WorkoutPlan } from "@prisma/client";

interface WorkoutLogFormProps {
  workoutPlans: WorkoutPlan[];
}

export default function WorkoutLogForm({ workoutPlans }: WorkoutLogFormProps) {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    workoutPlanId: "",
    duration: "",
    calories: "",
    notes: ""
  });
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.duration) return;

    setLoading(true);
    try {
      const response = await fetch("/api/workouts/log", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setFormData({ workoutPlanId: "", duration: "", calories: "", notes: "" });
        router.refresh();
      } else {
        const data = await response.json();
        alert(data.message || "Failed to log workout");
      }
    } catch (error) {
      alert("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <div className="form-group" style={{ marginBottom: 0 }}>
        <label className="form-label">Protocol</label>
        <select 
          value={formData.workoutPlanId}
          onChange={(e) => setFormData({ ...formData, workoutPlanId: e.target.value })}
          className="auth-input"
          style={{ appearance: 'none' }}
        >
          <option value="">Custom Workout</option>
          {workoutPlans.map(plan => (
            <option key={plan.id} value={plan.id}>{plan.name}</option>
          ))}
        </select>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
        <div className="form-group" style={{ marginBottom: 0 }}>
          <label className="form-label"><Clock size={12} /> Duration (min)</label>
          <input 
            type="number"
            required
            placeholder="45"
            value={formData.duration}
            onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
            className="auth-input"
          />
        </div>
        <div className="form-group" style={{ marginBottom: 0 }}>
          <label className="form-label"><Flame size={12} /> Calories</label>
          <input 
            type="number"
            placeholder="350"
            value={formData.calories}
            onChange={(e) => setFormData({ ...formData, calories: e.target.value })}
            className="auth-input"
          />
        </div>
      </div>

      <div className="form-group" style={{ marginBottom: 0 }}>
        <label className="form-label"><FileText size={12} /> Notes</label>
        <textarea 
          placeholder="How did you feel?"
          value={formData.notes}
          onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
          className="auth-input"
          style={{ minHeight: '80px', resize: 'vertical' }}
        />
      </div>

      <button
        type="submit"
        disabled={loading || !formData.duration}
        className="btn btn-primary"
        style={{ width: '100%', marginTop: '0.5rem' }}
      >
        {loading ? <Loader2 className="animate-spin" size={20} /> : <><Plus size={16} /> Log Execution</>}
      </button>
    </form>
  );
}
