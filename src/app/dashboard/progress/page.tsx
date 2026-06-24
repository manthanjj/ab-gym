import { db } from "@/lib/db";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { Activity, Ruler, Camera, TrendingDown, Clock, Flame, Dumbbell } from "lucide-react";
import ProgressLogForm from "@/components/progress/ProgressLogForm";
import ProgressCharts from "@/components/progress/ProgressCharts";

export default async function ProgressPage() {
  const session = await getServerSession(authOptions);
  if (!session) return null;

  // Fetch progress entries
  const entries = await db.progressEntry.findMany({
    where: { userId: session.user.id },
    orderBy: { date: 'asc' }
  });

  // Fetch workout logs for consistency chart
  const workoutLogs = await db.workoutLog.findMany({
    where: { userId: session.user.id },
    orderBy: { date: 'asc' }
  });

  // Fetch fitness goals for completion chart
  const goals = await db.fitnessGoal.findMany({
    where: { userId: session.user.id }
  });

  // Calculate BMI if height and latest weight exist
  const latestEntry = entries[entries.length - 1];
  let bmi = null;
  let bmiStatus = "";

  if (latestEntry?.weight && latestEntry?.height) {
    const heightInMeters = latestEntry.height / 100;
    bmi = latestEntry.weight / (heightInMeters * heightInMeters);
    
    if (bmi < 18.5) bmiStatus = "Underweight";
    else if (bmi < 25) bmiStatus = "Healthy";
    else if (bmi < 30) bmiStatus = "Overweight";
    else bmiStatus = "Obese";
  }

  // Transformation Metrics
  const firstEntry = entries[0];
  const totalWeightChange = latestEntry && firstEntry ? latestEntry.weight! - firstEntry.weight! : 0;
  
  const overallProgressPercent = goals.length > 0 
    ? (goals.filter(g => g.completed).length / goals.length) * 100 
    : 0;

  return (
    <div>
      <div style={{ marginBottom: '2.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Evolution Tracking</h1>
          <p style={{ color: 'var(--text-muted)' }}>Analyze your transformation with data-driven insights.</p>
        </div>
        <div style={{ textAlign: 'right' }}>
           <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px' }}>Global Completion</p>
           <p style={{ fontSize: '1.5rem', fontWeight: '800', color: 'var(--primary)' }}>{overallProgressPercent.toFixed(0)}%</p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem', marginBottom: '2.5rem' }}>
         <div className="glass-panel p-5" style={{ background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.1), transparent)' }}>
            <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Net Change</p>
            <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: totalWeightChange <= 0 ? '#10B981' : '#F87171' }}>
               {totalWeightChange > 0 ? '+' : ''}{totalWeightChange.toFixed(1)} kg
            </p>
         </div>
         <div className="glass-panel p-5">
            <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Body BMI</p>
            <p style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{bmi ? bmi.toFixed(1) : "--"}</p>
         </div>
         <div className="glass-panel p-5">
            <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Body Fat</p>
            <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--accent)' }}>{latestEntry?.bodyFat || "--"}%</p>
         </div>
         <div className="glass-panel p-5">
            <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Entries</p>
            <p style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{entries.length}</p>
         </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 2fr) minmax(0, 1fr)', gap: '2.5rem' }}>
        <div>
          <ProgressCharts entries={entries} workoutLogs={workoutLogs} goals={goals} />
          
          <div className="glass-panel p-8 mt-10">
             <h3 style={{ fontSize: '1.25rem', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Camera size={18} className="text-gradient" /> Evolution Gallery
             </h3>
             <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '1.5rem' }}>
                {entries.filter(e => e.imageUrl).length > 0 ? (
                  entries.filter(e => e.imageUrl).map((e, idx) => (
                    <div key={idx} className="glass-panel" style={{ overflow: 'hidden', aspectRatio: '3/4' }}>
                       <img src={e.imageUrl!} alt="Progress" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                       <div style={{ padding: '0.5rem', fontSize: '0.7rem', background: 'rgba(0,0,0,0.5)', position: 'absolute', bottom: 0, left: 0, right: 0 }}>
                          {new Date(e.date).toLocaleDateString()}
                       </div>
                    </div>
                  ))
                ) : (
                  <div className="glass-panel p-10 text-center" style={{ gridColumn: '1 / -1', borderStyle: 'dotted' }}>
                    <p style={{ color: 'var(--text-muted)' }}>No progress photos uploaded yet. Archive your transformation.</p>
                  </div>
                )}
             </div>
          </div>
        </div>
        <div>
          <div className="glass-panel p-6 sticky" style={{ top: '2rem' }}>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <TrendingDown size={18} className="text-gradient" /> Log Entry
            </h3>
            <ProgressLogForm />
          </div>

          <div className="glass-panel p-6 mt-8">
             <h3 style={{ fontSize: '1rem', marginBottom: '1.25rem' }}>Measurement History</h3>
             <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
                   <span style={{ color: 'var(--text-muted)' }}>Chest</span>
                   <span>{latestEntry?.chest || "--"} cm</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
                   <span style={{ color: 'var(--text-muted)' }}>Waist</span>
                   <span>{latestEntry?.waist || "--"} cm</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
                   <span style={{ color: 'var(--text-muted)' }}>Hips</span>
                   <span>{latestEntry?.hips || "--"} cm</span>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
