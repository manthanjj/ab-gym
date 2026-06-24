import { db } from "@/lib/db";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { 
  Calendar, 
  Clock, 
  Flame, 
  Dumbbell, 
  ChevronLeft,
  Search,
  Filter
} from "lucide-react";
import Link from "next/link";

export default async function WorkoutHistoryPage() {
  const session = await getServerSession(authOptions);
  if (!session) return null;

  const logs = await db.workoutLog.findMany({
    where: { userId: session.user.id },
    orderBy: { date: 'desc' },
    include: {
      workoutPlan: true
    }
  });

  return (
    <div>
      <div style={{ marginBottom: '2.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <Link href="/dashboard/workouts" className="btn btn-glass" style={{ padding: '0.5rem' }}>
           <ChevronLeft size={20} />
        </Link>
        <div>
          <h1 style={{ fontSize: '2rem', marginBottom: '0.25rem' }}>Execution History</h1>
          <p style={{ color: 'var(--text-muted)' }}>A permanent record of every repetition and protocol executed.</p>
        </div>
      </div>

      <div className="glass-panel p-6 mb-8" style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
         <div className="form-input-container" style={{ flexGrow: 1 }}>
            <Search size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input type="text" placeholder="Search protocol..." className="auth-input" style={{ paddingLeft: '3rem' }} />
         </div>
         <button className="btn btn-glass"><Filter size={18} /> Filters</button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        {logs.length > 0 ? (
          logs.map((log) => (
            <div key={log.id} className="glass-panel p-6" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
               <div style={{ display: 'flex', gap: '1.5rem' }}>
                 <div style={{ width: '60px', height: '60px', borderRadius: '16px', background: 'rgba(139, 92, 246, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Dumbbell size={28} className="text-gradient" />
                 </div>
                 <div>
                    <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>{log.workoutPlan?.name || "Custom Performance Entry"}</h3>
                    <div style={{ display: 'flex', gap: '1.5rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                       <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}><Calendar size={14} /> {new Date(log.date).toLocaleDateString()}</span>
                       <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}><Clock size={14} /> {log.duration} mins</span>
                       {log.calories && <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}><Flame size={14} /> {log.calories} kcal</span>}
                    </div>
                    {log.notes && (
                      <p style={{ marginTop: '1rem', padding: '0.75rem', background: 'rgba(255,255,255,0.02)', borderRadius: '8px', fontSize: '0.85rem', color: 'var(--text-muted)', fontStyle: 'italic' }}>
                        "{log.notes}"
                      </p>
                    )}
                 </div>
               </div>
               <div style={{ textAlign: 'right' }}>
                 <span style={{ fontSize: '0.7rem', fontWeight: 'bold', color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '1px' }}>STATUS</span>
                 <p style={{ fontWeight: 'bold', color: '#10B981' }}>VERIFIED</p>
               </div>
            </div>
          ))
        ) : (
          <div className="glass-panel p-20 text-center">
             <Dumbbell size={48} className="text-gradient" style={{ marginBottom: '1.5rem', opacity: 0.5 }} />
             <h2 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>No Execution Data</h2>
             <p style={{ color: 'var(--text-muted)' }}>Complete your first protocol to see your history here.</p>
          </div>
        )}
      </div>
    </div>
  );
}
