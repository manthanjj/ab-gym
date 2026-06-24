"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Target } from "lucide-react";

export default function GoalForm() {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    category: "Weight Loss",
    targetValue: "",
    currentValue: "",
    unit: "kg",
    deadline: ""
  });
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch("/api/goals", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setFormData({ title: "", category: "Weight Loss", targetValue: "", currentValue: "", unit: "kg", deadline: "" });
        router.refresh();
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
        <label className="form-label">Objective Title</label>
        <input 
          type="text" required
          placeholder="e.g., Summer Shred"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          className="auth-input"
        />
      </div>

      <div className="form-group" style={{ marginBottom: 0 }}>
        <label className="form-label">Category</label>
        <select 
          value={formData.category}
          onChange={(e) => setFormData({ ...formData, category: e.target.value })}
          className="auth-input"
          style={{ appearance: 'none' }}
        >
          <option value="Weight Loss">Weight Loss</option>
          <option value="Muscle Gain">Muscle Gain</option>
          <option value="Strength">Strength</option>
          <option value="Endurance">Endurance</option>
        </select>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
        <div className="form-group" style={{ marginBottom: 0 }}>
          <label className="form-label">Target</label>
          <input 
            type="number" step="0.1" required
            placeholder="70"
            value={formData.targetValue}
            onChange={(e) => setFormData({ ...formData, targetValue: e.target.value })}
            className="auth-input"
          />
        </div>
        <div className="form-group" style={{ marginBottom: 0 }}>
          <label className="form-label">Unit</label>
          <input 
            type="text" required
            placeholder="kg"
            value={formData.unit}
            onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
            className="auth-input"
          />
        </div>
      </div>

      <div className="form-group" style={{ marginBottom: 0 }}>
        <label className="form-label">Deadline</label>
        <input 
          type="date"
          value={formData.deadline}
          onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
          className="auth-input"
        />
      </div>

      <button
        type="submit"
        disabled={loading || !formData.title}
        className="btn btn-primary"
        style={{ width: '100%', marginTop: '0.5rem' }}
      >
        {loading ? <Loader2 className="animate-spin" size={20} /> : <><Target size={16} /> Deploy Mission</>}
      </button>
    </form>
  );
}
