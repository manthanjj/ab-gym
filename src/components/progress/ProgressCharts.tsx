"use client";

import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Legend, PieChart, Pie, Cell
} from 'recharts';

interface ProgressChartsProps {
  entries: any[];
  workoutLogs: any[];
  goals: any[];
}

export default function ProgressCharts({ entries, workoutLogs, goals }: ProgressChartsProps) {
  // 1. Weight Over Time Data
  const weightData = entries.map(entry => ({
    date: new Date(entry.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
    weight: entry.weight
  }));

  // 2. Workout Consistency Data (Workouts per week/month)
  // Simple grouping by date for demonstration
  const consistencyData = workoutLogs.reduce((acc: any[], log) => {
    const date = new Date(log.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
    const existing = acc.find(item => item.date === date);
    if (existing) existing.count += 1;
    else acc.push({ date, count: 1 });
    return acc;
  }, []).slice(-7); // Last 7 unique days

  // 3. Goal Completion Data
  const completedGoals = goals.filter(g => g.completed).length;
  const inProgressGoals = goals.length - completedGoals;
  const goalData = [
    { name: 'Completed', value: completedGoals },
    { name: 'In Progress', value: inProgressGoals === 0 && completedGoals === 0 ? 1 : inProgressGoals }
  ];

  const COLORS = ['var(--accent)', 'rgba(255, 255, 255, 0.05)'];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
      {/* Weight Chart */}
      <div className="glass-panel p-6">
        <h3 style={{ fontSize: '1.25rem', marginBottom: '2rem' }}>Weight Evolution</h3>
        <div style={{ width: '100%', height: 300 }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={weightData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="date" stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} domain={['auto', 'auto']} />
              <Tooltip 
                contentStyle={{ background: '#171717', border: '1px solid var(--card-border)', borderRadius: '8px' }}
                itemStyle={{ color: 'var(--primary)' }}
              />
              <Line 
                type="monotone" 
                dataKey="weight" 
                stroke="var(--primary)" 
                strokeWidth={3} 
                dot={{ fill: 'var(--primary)', strokeWidth: 2 }} 
                activeDot={{ r: 8, stroke: 'var(--background)', strokeWidth: 2 }} 
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
        {/* Consistency Chart */}
        <div className="glass-panel p-6">
          <h3 style={{ fontSize: '1.25rem', marginBottom: '2rem' }}>Training Intensity</h3>
          <div style={{ width: '100%', height: 250 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={consistencyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="date" stroke="var(--text-muted)" fontSize={10} tickLine={false} />
                <Tooltip 
                  cursor={{ fill: 'rgba(255,255,255,0.02)' }}
                  contentStyle={{ background: '#171717', border: '1px solid var(--card-border)', borderRadius: '8px' }}
                />
                <Bar dataKey="count" fill="var(--accent)" radius={[4, 4, 0, 0]} barSize={20} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Goal Pie Chart */}
        <div className="glass-panel p-6">
          <h3 style={{ fontSize: '1.25rem', marginBottom: '2rem' }}>Mission Status</h3>
          <div style={{ width: '100%', height: 250, position: 'relative' }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={goalData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {goalData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', textAlign: 'center' }}>
               <p style={{ fontSize: '1.5rem', fontWeight: '800' }}>{completedGoals}</p>
               <p style={{ fontSize: '0.6rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Completed</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
