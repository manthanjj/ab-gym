"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Save } from "lucide-react";

export default function ProgressLogForm() {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    weight: "",
    height: "",
    chest: "",
    waist: "",
    hips: "",
    bodyFat: "",
    notes: ""
  });
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch("/api/progress", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setFormData({ weight: "", height: "", chest: "", waist: "", hips: "", bodyFat: "", notes: "" });
        router.refresh();
      } else {
        const data = await response.json();
        alert(data.message || "Failed to log progress");
      }
    } catch (error) {
      alert("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
        <div className="form-group" style={{ marginBottom: 0 }}>
          <label className="form-label">Weight (kg)</label>
          <input 
            type="number" step="0.1" required
            placeholder="75.5"
            value={formData.weight}
            onChange={(e) => setFormData({ ...formData, weight: e.target.value })}
            className="auth-input"
          />
        </div>
        <div className="form-group" style={{ marginBottom: 0 }}>
          <label className="form-label">Height (cm)</label>
          <input 
            type="number" step="0.1"
            placeholder="180"
            value={formData.height}
            onChange={(e) => setFormData({ ...formData, height: e.target.value })}
            className="auth-input"
          />
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
        <div className="form-group" style={{ marginBottom: 0 }}>
          <label className="form-label">Chest</label>
          <input 
            type="number" step="0.1"
            placeholder="100"
            value={formData.chest}
            onChange={(e) => setFormData({ ...formData, chest: e.target.value })}
            className="auth-input"
          />
        </div>
        <div className="form-group" style={{ marginBottom: 0 }}>
          <label className="form-label">Waist</label>
          <input 
            type="number" step="0.1"
            placeholder="85"
            value={formData.waist}
            onChange={(e) => setFormData({ ...formData, waist: e.target.value })}
            className="auth-input"
          />
        </div>
        <div className="form-group" style={{ marginBottom: 0 }}>
          <label className="form-label">Body Fat %</label>
          <input 
            type="number" step="0.1"
            placeholder="15"
            value={formData.bodyFat}
            onChange={(e) => setFormData({ ...formData, bodyFat: e.target.value })}
            className="auth-input"
          />
        </div>
      </div>

      <div className="form-group" style={{ marginBottom: 0 }}>
        <label className="form-label">Photo Notes</label>
        <textarea 
          placeholder="Morning check-in..."
          value={formData.notes}
          onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
          className="auth-input"
          style={{ minHeight: '80px', resize: 'vertical' }}
        />
      </div>

      <button
        type="submit"
        disabled={loading || !formData.weight}
        className="btn btn-primary"
        style={{ width: '100%', marginTop: '0.5rem' }}
      >
        {loading ? <Loader2 className="animate-spin" size={20} /> : <><Save size={16} /> Save Evolution</>}
      </button>
    </form>
  );
}
