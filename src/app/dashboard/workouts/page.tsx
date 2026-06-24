import { db } from "@/lib/db";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { Dumbbell, Plus, Clock, Flame, BookOpen, Zap } from "lucide-react";
import WorkoutLogForm from "@/components/workouts/WorkoutLogForm";
import Link from "next/link";

export default async function WorkoutsPage() {
  const session = await getServerSession(authOptions);
  
  if (!session) return null;

  // Fetch workout plans
  const workoutPlans = await db.workoutPlan.findMany({
    include: {
      exercises: {
        include: {
          exercise: true
        }
      }
    }
  });

  // Fetch recent logs
  const recentLogs = await db.workoutLog.findMany({
    where: { userId: session.user.id },
    orderBy: { date: 'desc' },
    take: 10,
    include: {
      workoutPlan: true
    }
  });

  // Stats Calculation
  const totalWorkouts = recentLogs.length;
  const totalMinutes = recentLogs.reduce((acc, log) => acc + (log.duration || 0), 0);
  const totalCalories = recentLogs.reduce((acc, log) => acc + (log.calories || 0), 0);

  return (
    <div>
      <div style={{ marginBottom: '2.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Training Protocols</h1>
          <p style={{ color: 'var(--text-muted)' }}>Execute your strategy and track every repetition.</p>
        </div>
        <Link href="/dashboard/workouts/history" className="btn btn-outline" style={{ fontSize: '0.8rem' }}>
          View Full History
        </Link>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem', marginBottom: '2.5rem' }}>
         <div className="glass-panel p-5" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(139, 92, 246, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
               <Dumbbell size={20} className="text-gradient" />
            </div>
            <div>
               <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Recent Logs</p>
               <p style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>{totalWorkouts} Sessions</p>
            </div>
         </div>
         <div className="glass-panel p-5" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(6, 182, 212, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
               <Clock size={20} className="text-gradient" />
            </div>
            <div>
               <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Time Invested</p>
               <p style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>{totalMinutes} mins</p>
            </div>
         </div>
         <div className="glass-panel p-5" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(139, 92, 246, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
               <Flame size={20} className="text-gradient" />
            </div>
            <div>
               <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Energy Expended</p>
               <p style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>{totalCalories} kcal</p>
            </div>
         </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2.5rem' }}>
        {/* Left Col: Log Form */}
        <div>
           <div className="glass-panel p-6 sticky" style={{ top: '2rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
                <Plus size={20} className="text-gradient" />
                <h2 style={{ fontSize: '1.25rem' }}>Log Session</h2>
              </div>
              <WorkoutLogForm workoutPlans={workoutPlans} />
           </div>
        </div>

        {/* Right Col: Plans & History */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
           <section>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <BookOpen size={18} className="text-gradient" /> Active Strategies
              </h3>
              <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem' }}>
                {workoutPlans.map((plan) => (
                  <div key={plan.id} className="glass-panel p-6">
                    <h4 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>{plan.name}</h4>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>{plan.description}</p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                      {plan.exercises.map((we, idx) => (
                        <span key={idx} style={{ fontSize: '0.7rem', background: 'rgba(255,255,255,0.05)', padding: '0.2rem 0.5rem', borderRadius: '4px' }}>
                          {we.exercise.name}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
           </section>

           <section>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                 <Dumbbell size={18} className="text-gradient" /> Execution History
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {recentLogs.length > 0 ? (
                  recentLogs.map((log) => (
                    <div key={log.id} className="glass-panel p-5" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
                         <div style={{ width: '45px', height: '45px', borderRadius: '12px', background: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <Zap size={20} color="var(--primary)" />
                         </div>
                         <div>
                            <p style={{ fontWeight: '600' }}>{log.workoutPlan?.name || "Custom Workout"}</p>
                            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{new Date(log.date).toLocaleDateString()} at {new Date(log.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                         </div>
                      </div>
                      <div style={{ display: 'flex', gap: '1.5rem', textAlign: 'right' }}>
                        <div>
                           <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Duration</p>
                           <p style={{ fontWeight: '700', color: 'var(--foreground)' }}>{log.duration}m</p>
                        </div>
                        {log.calories && (
                          <div>
                            <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Burned</p>
                            <p style={{ fontWeight: '700', color: 'var(--accent)' }}>{log.calories} kcal</p>
                          </div>
                        )}
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="glass-panel p-12 text-center" style={{ borderStyle: 'dotted' }}>
                    <p style={{ color: 'var(--text-muted)' }}>No training data found. Execute your first protocol today.</p>
                  </div>
                )}
              </div>
           </section>
        </div>
      </div>
    </div>
  );
}
