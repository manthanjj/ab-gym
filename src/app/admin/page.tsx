import { db } from "@/lib/db";
import { 
  Users, 
  CreditCard, 
  MapPin, 
  Dumbbell, 
  TrendingUp,
  Activity,
  ArrowUpRight,
  IndianRupee
} from "lucide-react";

export default async function AdminPage() {
  // Fetch aggregate data
  const [
    memberCount,
    activeMemberships,
    locationCount,
    workoutCount,
    recentPayments,
    totalRevenue
  ] = await Promise.all([
    db.user.count({ where: { role: "MEMBER" } }),
    db.membership.count({ where: { status: "ACTIVE" } }),
    db.gymLocation.count(),
    db.workoutLog.count(),
    db.payment.findMany({
      take: 5,
      orderBy: { createdAt: 'desc' },
      include: { user: true }
    }),
    db.payment.aggregate({
      where: { status: "SUCCESS" },
      _sum: { amount: true }
    })
  ]);

  const stats = [
    { label: "Total Members", value: memberCount, icon: Users, color: "var(--primary)" },
    { label: "Active Subs", value: activeMemberships, icon: CreditCard, color: "var(--accent)" },
    { label: "HQ Locations", value: locationCount, icon: MapPin, color: "white" },
    { label: "Workouts Logged", value: workoutCount, icon: Activity, color: "var(--primary)" },
  ];

  return (
    <div>
      <div style={{ marginBottom: '2.5rem' }}>
        <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>HQ <span className="text-gradient">Intelligence</span></h1>
        <p style={{ color: 'var(--text-muted)' }}>Global overview of AB Gym operations and member performance.</p>
      </div>

      <div className="stats-grid">
        {stats.map((stat, i) => (
          <div key={i} className="stat-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <span className="stat-label">{stat.label}</span>
              <stat.icon size={18} style={{ color: stat.color }} />
            </div>
            <span className="stat-value">{stat.value}</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.75rem', color: '#10B981', marginTop: '0.5rem' }}>
              <ArrowUpRight size={12} /> <span>12% from last month</span>
            </div>
          </div>
        ))}
        
        {/* Revenue Card */}
        <div className="stat-card" style={{ background: 'linear-gradient(135deg, rgba(6, 182, 212, 0.1), transparent)', borderColor: 'var(--accent)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <span className="stat-label">Total Revenue</span>
            <IndianRupee size={18} color="var(--accent)" />
          </div>
          <span className="stat-value" style={{ color: 'var(--accent)' }}>
            ₹{totalRevenue._sum.amount?.toLocaleString() || "0"}
          </span>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>Gross membership earnings</p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2.5rem' }}>
        {/* Recent Activity */}
        <section>
          <h2 style={{ fontSize: '1.25rem', marginBottom: '1.5rem' }}>Recent Revenue Streams</h2>
          <div className="glass-panel" style={{ overflow: 'hidden' }}>
             <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
               <thead>
                 <tr style={{ background: 'rgba(255,255,255,0.02)', borderBottom: '1px solid var(--card-border)' }}>
                   <th style={{ padding: '1rem', fontSize: '0.8rem', fontWeight: 'bold', color: 'var(--text-muted)' }}>MEMBER</th>
                   <th style={{ padding: '1rem', fontSize: '0.8rem', fontWeight: 'bold', color: 'var(--text-muted)' }}>AMOUNT</th>
                   <th style={{ padding: '1rem', fontSize: '0.8rem', fontWeight: 'bold', color: 'var(--text-muted)' }}>STATUS</th>
                   <th style={{ padding: '1rem', fontSize: '0.8rem', fontWeight: 'bold', color: 'var(--text-muted)' }}>DATE</th>
                 </tr>
               </thead>
               <tbody>
                  {recentPayments.map((p) => (
                    <tr key={p.id} style={{ borderBottom: '1px solid var(--card-border)' }}>
                      <td style={{ padding: '1rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                          <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem' }}>
                            {p.user.name?.charAt(0)}
                          </div>
                          <span style={{ fontSize: '0.9rem' }}>{p.user.name}</span>
                        </div>
                      </td>
                      <td style={{ padding: '1rem', fontWeight: 'bold' }}>₹{p.amount}</td>
                      <td style={{ padding: '1rem' }}>
                        <span style={{ background: 'rgba(16, 185, 129, 0.1)', color: '#10B981', padding: '0.2rem 0.6rem', borderRadius: '1rem', fontSize: '0.75rem' }}>
                          {p.status}
                        </span>
                      </td>
                      <td style={{ padding: '1rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                        {new Date(p.createdAt).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
               </tbody>
             </table>
          </div>
        </section>

        {/* Global Stats */}
        <section>
          <h2 style={{ fontSize: '1.25rem', marginBottom: '1.5rem' }}>Network Performance</h2>
          <div className="glass-panel p-6">
             <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div>
                   <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.85rem' }}>
                      <span style={{ color: 'var(--text-muted)' }}>Capacity Utilization</span>
                      <span>68%</span>
                   </div>
                   <div style={{ width: '100%', height: '6px', background: 'rgba(255,255,255,0.05)', borderRadius: '10px' }}>
                      <div style={{ width: '68%', height: '100%', background: 'var(--primary)', borderRadius: '10px' }}></div>
                   </div>
                </div>
                <div>
                   <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.85rem' }}>
                      <span style={{ color: 'var(--text-muted)' }}>Retention Rate</span>
                      <span>92%</span>
                   </div>
                   <div style={{ width: '100%', height: '6px', background: 'rgba(255,255,255,0.05)', borderRadius: '10px' }}>
                      <div style={{ width: '92%', height: '100%', background: 'var(--accent)', borderRadius: '10px' }}></div>
                   </div>
                </div>
                
                <div style={{ marginTop: '1.5rem', padding: '1rem', background: 'rgba(255,255,255,0.02)', borderRadius: '0.5rem' }}>
                   <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Top Center</p>
                   <p style={{ fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <MapPin size={16} className="text-gradient" /> Mumbai - Elite Core
                   </p>
                </div>
             </div>
          </div>
        </section>
      </div>
    </div>
  );
}
