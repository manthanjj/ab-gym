import { db } from "@/lib/db";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { 
  CreditCard, 
  Dumbbell, 
  Target, 
  TrendingUp, 
  Zap,
  ChevronRight
} from "lucide-react";
import Link from "next/link";

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);
  
  if (!session?.user?.id) return null;

  const userId = session.user.id;

  // Fetch some summary data
  const membershipCount = await db.membership.count({
    where: { userId }
  });
  
  const allLogs = await db.workoutLog.findMany({
    where: { userId },
    orderBy: { date: 'desc' }
  });

  // Calculate Streak
  let streak = 0;
  if (allLogs.length > 0) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    let currentCheckDate = new Date(allLogs[0].date);
    currentCheckDate.setHours(0, 0, 0, 0);

    // If latest workout is not today or yesterday, streak is 0
    const diffTime = Math.abs(today.getTime() - currentCheckDate.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays <= 1) {
      streak = 1;
      for (let i = 1; i < allLogs.length; i++) {
        const nextDate = new Date(allLogs[i].date);
        nextDate.setHours(0, 0, 0, 0);
        
        const dayDiff = (currentCheckDate.getTime() - nextDate.getTime()) / (1000 * 60 * 60 * 24);
        
        if (dayDiff === 1) {
          streak++;
          currentCheckDate = nextDate;
        } else if (dayDiff > 1) {
          break;
        }
      }
    }
  }

  const recentWorkoutLogs = await db.workoutLog.findMany({
    where: { userId },
    take: 3,
    orderBy: { date: 'desc' },
    include: { workoutPlan: true }
  });

  const activeFitnessGoals = await db.fitnessGoal.count({
    where: { userId, completed: false }
  });

  return (
    <div>
      <div style={{ marginBottom: '2.5rem' }}>
        <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Welcome back, <span className="text-gradient">{session?.user?.name}</span></h1>
        <p style={{ color: 'var(--text-muted)' }}>Here's your training overview for today.</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <span className="stat-label">Membership</span>
            <CreditCard size={18} className="text-gradient" />
          </div>
          <span className="stat-value">{membershipCount > 0 ? "Active" : "Inactive"}</span>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>{membershipCount > 0 ? "Premium Plan" : "No active plan"}</p>
        </div>

        <div className="stat-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <span className="stat-label">Fit Goals</span>
            <Target size={18} className="text-gradient" />
          </div>
          <span className="stat-value">{activeFitnessGoals}</span>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>In progress</p>
        </div>

        <div className="stat-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <span className="stat-label">Workout Streak</span>
            <Zap size={18} className="text-gradient" />
          </div>
          <span className="stat-value">{streak} Days</span>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>{streak > 0 ? "Keep it up!" : "Start training today!"}</p>
        </div>

        <div className="stat-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <span className="stat-label">Avg Complexity</span>
            <TrendingUp size={18} className="text-gradient" />
          </div>
          <span className="stat-value">Beginner</span>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>Based on recent activity</p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <h2 style={{ fontSize: '1.25rem' }}>Recent Workouts</h2>
            <Link href="/dashboard/workouts" style={{ fontSize: '0.8rem', color: 'var(--primary)', textDecoration: 'none', display: 'flex', alignItems: 'center' }}>
              View All <ChevronRight size={14} />
            </Link>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {recentWorkoutLogs.length > 0 ? (
              recentWorkoutLogs.map((log) => (
                <div key={log.id} className="glass-panel p-4" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                       <div style={{ padding: '0.5rem', background: 'rgba(255,255,255,0.05)', borderRadius: '0.5rem' }}>
                         <Dumbbell size={20} color="var(--primary)" />
                       </div>
                       <div>
                         <p style={{ fontWeight: '600' }}>{log.workoutPlan?.name || "Custom Session"}</p>
                         <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{new Date(log.date).toLocaleDateString()}</p>
                       </div>
                    </div>
                    <span style={{ fontSize: '0.9rem', fontWeight: 'bold' }}>{log.duration || 0} mins</span>
                </div>
              ))
            ) : (
              <div className="glass-panel p-8" style={{ textAlign: 'center', borderStyle: 'dashed' }}>
                <p style={{ color: 'var(--text-muted)', marginBottom: '1rem' }}>No recent workouts logged.</p>
                <Link href="/dashboard/workouts" className="btn btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.8rem' }}>Log Workout</Link>
              </div>
            )}
          </div>
        </div>

        <div>
          <h2 style={{ fontSize: '1.25rem', marginBottom: '1.5rem' }}>Current Strategy</h2>
          <div className="glass-panel p-6" style={{ background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.1), transparent)' }}>
            <div style={{ marginBottom: '1.5rem' }}>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Active Plan</p>
              <h3 style={{ fontSize: '1.5rem' }}>Fat Burn & HIIT</h3>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
                <span style={{ color: 'var(--text-muted)' }}>Next session:</span>
                <span style={{ color: 'var(--accent)' }}>Today, 6:00 PM</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
                <span style={{ color: 'var(--text-muted)' }}>Progress:</span>
                <span style={{ color: 'var(--primary)' }}>40% Complete</span>
              </div>
              <div style={{ width: '100%', height: '4px', background: 'rgba(255,255,255,0.1)', borderRadius: '10px', marginTop: '0.5rem' }}>
                <div style={{ width: '40%', height: '100%', background: 'var(--primary)', borderRadius: '10px', boxShadow: '0 0 10px var(--primary-glow)' }}></div>
              </div>
            </div>
            
            <Link href="/dashboard/workouts" className="btn btn-outline" style={{ width: '100%', marginTop: '2rem', fontSize: '0.8rem' }}>Review Protocol</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
