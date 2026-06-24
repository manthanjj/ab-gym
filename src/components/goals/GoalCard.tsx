"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { 
  Trash2, 
  TrendingUp, 
  Calendar, 
  CheckCircle2, 
  Loader2,
  ChevronRight
} from "lucide-react";

export default function GoalCard({ goal }: { goal: any }) {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const progress = Math.min(100, Math.max(0, (goal.currentValue / goal.targetValue) * 100));
  
  const daysRemaining = goal.deadline 
    ? Math.max(0, Math.ceil((new Date(goal.deadline).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)))
    : null;

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to abort this mission?")) return;
    setLoading(true);
    try {
      const response = await fetch("/api/goals", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: goal.id }),
      });
      if (response.ok) router.refresh();
    } catch (error) {
      alert("Error deleting goal");
    } finally {
      setLoading(false);
    }
  };

  const handleToggleComplete = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/goals", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: goal.id, completed: !goal.completed }),
      });
      if (response.ok) router.refresh();
    } catch (error) {
      alert("Error updating goal");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`glass-panel p-6 ${goal.completed ? 'opacity-60' : ''}`} style={{ position: 'relative' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
        <div>
          <span style={{ fontSize: '0.7rem', fontWeight: 'bold', color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '1px' }}>{goal.category}</span>
          <h3 style={{ fontSize: '1.25rem', marginTop: '0.25rem', textDecoration: goal.completed ? 'line-through' : 'none' }}>{goal.title}</h3>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button 
            onClick={handleToggleComplete}
            className="btn btn-glass" 
            style={{ padding: '0.4rem', color: goal.completed ? '#10B981' : 'var(--text-muted)' }}
          >
            {loading ? <Loader2 className="animate-spin" size={18} /> : <CheckCircle2 size={18} />}
          </button>
          <button 
            onClick={handleDelete}
            className="btn btn-glass" 
            style={{ padding: '0.4rem', color: '#F87171' }}
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>

      <div style={{ marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem', fontSize: '0.9rem' }}>
           <span style={{ color: 'var(--text-muted)' }}>Progress ({progress.toFixed(1)}%)</span>
           <span style={{ fontWeight: 'bold' }}>{goal.currentValue} / {goal.targetValue} {goal.unit}</span>
        </div>
        <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '10px', overflow: 'hidden' }}>
           <div style={{ 
              width: `${progress}%`, 
              height: '100%', 
              background: 'linear-gradient(90deg, var(--primary), var(--accent))', 
              borderRadius: '10px',
              transition: 'width 1s cubic-bezier(0.4, 0, 0.2, 1)'
           }}></div>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.85rem' }}>
        <div style={{ display: 'flex', gap: '1.5rem' }}>
           <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-muted)' }}>
              <Calendar size={14} /> {daysRemaining !== null ? `${daysRemaining} days left` : "No deadline"}
           </span>
           <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--accent)' }}>
              <TrendingUp size={14} /> {goal.completed ? "Mission Complete" : "Operational"}
           </span>
        </div>
        <button className="btn btn-glass" style={{ fontSize: '0.7rem', padding: '0.3rem 0.6rem' }}>
           Adjust Values <ChevronRight size={12} />
        </button>
      </div>
    </div>
  );
}
