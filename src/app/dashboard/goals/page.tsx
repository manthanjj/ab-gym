import { db } from "@/lib/db";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { Target, Plus, TrendingUp, Calendar, Trash2, CheckCircle2 } from "lucide-react";
import GoalForm from "@/components/goals/GoalForm";
import GoalCard from "@/components/goals/GoalCard";

export default async function GoalsPage() {
  const session = await getServerSession(authOptions);
  if (!session) return null;

  const goals = await db.fitnessGoal.findMany({
    where: { userId: session.user.id },
    orderBy: { createdAt: 'desc' }
  });

  return (
    <div>
      <div style={{ marginBottom: '2.5rem' }}>
        <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Mission Control</h1>
        <p style={{ color: 'var(--text-muted)' }}>Define your objectives and track your strategic progress.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2.5rem' }}>
        {/* Left: Create Goal */}
        <div>
           <div className="glass-panel p-6 sticky" style={{ top: '2rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
                <Plus size={20} className="text-gradient" />
                <h2 style={{ fontSize: '1.25rem' }}>New Mission</h2>
              </div>
              <GoalForm />
           </div>
        </div>

        {/* Right: Goals List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {goals.length > 0 ? (
            goals.map((goal) => (
              <GoalCard key={goal.id} goal={goal} />
            ))
          ) : (
            <div className="glass-panel p-20 text-center">
               <Target size={48} className="text-gradient" style={{ marginBottom: '1.5rem', opacity: 0.5 }} />
               <h2 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>No Active Missions</h2>
               <p style={{ color: 'var(--text-muted)' }}>Define your first performance goal to begin tracking.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
